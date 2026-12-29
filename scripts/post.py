"""Schedule the finished shorts on TikTok and Instagram through Buffer, at the best upcoming hours.

  python scripts/post.py check                       is the key working, and which accounts are connected
  python scripts/post.py plan <name> [options]       show the caption and the times it would pick; sends nothing
  python scripts/post.py schedule <name> --yes [options]   upload and schedule; only after the owner approved this video
  python scripts/post.py queue                       what is waiting to go out
  python scripts/post.py cancel <name> --yes         take a scheduled video out of the queue
  python scripts/post.py results                     views per post, and which hours work best for us
  options: --on tiktok|instagram   --at 2027-01-05T18:00 (local time)   --now   --days 3

Captions come from posting/youtube.json, starting times from posting/times.json, the AI label from posting/settings.json.
The Buffer key lives in ~/.aishorts/buffer/key.txt, outside this project, and is never printed.
"""
import argparse, base64, datetime as dt, json, os, statistics, sys, urllib.error, urllib.parse, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HOME = Path(os.environ.get("AISHORTS_BUFFER_DIR") or Path.home() / ".aishorts" / "buffer")
API = os.environ.get("AISHORTS_BUFFER_API", "https://api.buffer.com")
UP = os.environ.get("AISHORTS_BUFFER_UP", "https://uploads.buffer.com")
KEY, LOG = HOME / "key.txt", HOME / "posts.json"
WHERE, PART = ("tiktok", "instagram"), 32 << 20
GAP = dt.timedelta(hours=4)   # smallest space between two posts on one account
PER_DAY = 2   # at most this many a day on each account; posting/settings.json can change it with "per_day"
EXTRA = [12, 18]   # ordinary hours, used when a day has no free peak hour
LEAD = dt.timedelta(hours=1)   # leave time to upload


def stop(msg): sys.exit("STOPPED: " + msg)
def load(p, default=None): return json.loads(p.read_text(encoding="utf-8")) if p.exists() else default
def save(p, x): p.parent.mkdir(parents=True, exist_ok=True); p.write_text(json.dumps(x, indent=1, ensure_ascii=False), encoding="utf-8")
def now(): return dt.datetime.now().astimezone()
def local(s): return dt.datetime.fromisoformat(s.replace("Z", "+00:00")).astimezone()
def nice(t): return t.strftime("%a %b %d, ") + t.strftime("%I:%M %p").lstrip("0")


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a): return None   # never carry the key to another address
WEB = urllib.request.build_opener(NoRedirect)


def key():
    k = KEY.read_text(encoding="utf-8-sig").strip() if KEY.exists() else ""
    if not k: stop(f"no Buffer key yet; paste it into {KEY}")
    if not k.isascii() or len(k.split()) != 1: stop("the key file should hold only the key, on one line")
    return k


def send(url, data, headers, method="POST"):
    r = urllib.request.Request(url, data=data, method=method, headers={"Authorization": "Bearer " + key(), "User-Agent": "shorts-scheduler/1.0", **headers})
    try:
        with WEB.open(r, timeout=300) as a: return a.status, dict((k.lower(), v) for k, v in a.headers.items()), a.read()
    except urllib.error.HTTPError as e:
        if e.code == 401: stop("Buffer did not accept the key")
        if e.code == 403: stop("the key is missing a permission; make a new one with all the permissions listed in the setup steps")
        if e.code == 429: stop(f"Buffer's request limit is reached; try again in {e.headers.get('Retry-After', 'a few hundred')} seconds")
        stop(f"Buffer answered {e.code}: {e.read()[:300].decode('utf-8', 'replace')}")
    except (urllib.error.URLError, TimeoutError, ConnectionError) as e: stop(f"could not reach Buffer ({e})")


def ask(q, **v):
    a = json.loads(send(API, json.dumps({"query": q, "variables": v}).encode(), {"Content-Type": "application/json"})[2])
    if a.get("errors"): stop("Buffer says: " + "; ".join(e.get("message", "?") for e in a["errors"]))
    return a["data"]


def accounts():
    """organization id and our two channels by service"""
    org = ask("query { account { organizations { id } } }")["account"]["organizations"]
    out = {}
    for o in org:
        for c in ask("query($o: OrganizationId!) { channels(input: {organizationId: $o}) { id name service type isDisconnected isLocked isQueuePaused } }", o=o["id"])["channels"]:
            if c["service"] in WHERE:
                if c["service"] in out: stop(f"two {c['service']} accounts are connected to Buffer; keep one")
                out[c["service"]] = {**c, "org": o["id"]}
    return out


def trouble(c):
    if c["isDisconnected"]: return "needs to be reconnected in Buffer"
    if c["isLocked"]: return "is locked in Buffer"
    if c["isQueuePaused"]: return "has its queue paused in Buffer"
    if c["service"] == "instagram" and c["type"] == "profile": return "is a personal account; switch it to Creator or Business, then reconnect it"


def posts(ch, status, extra=""):
    out, after = [], None
    while True:
        d = ask("query($o: OrganizationId!, $c: [ChannelId!], $s: [PostStatus!], $a: String) { posts(first: 50, after: $a, input: {organizationId: $o, filter: {status: $s, channelIds: $c}}) { edges { node { id text dueAt status " + extra + " } } pageInfo { hasNextPage endCursor } } }", o=ch["org"], c=[ch["id"]], s=status, a=after)["posts"]
        out += [e["node"] for e in d["edges"] or []]
        if not d["pageInfo"]["hasNextPage"]: return out
        after = d["pageInfo"]["endCursor"]


def video(name):
    allv = load(ROOT / "posting" / "youtube.json", {})
    if name not in allv: stop(f"no entry called '{name}'; choose from: {', '.join(allv)}")
    v = allv[name]; f = ROOT / v["file"]; text = f"{v['title']}\n\n{v['description']}"
    if not f.exists(): stop(f"video file is missing: {f}")
    if f.stat().st_size > 1 << 30: stop("the video is over Buffer's 1 GB limit")
    if len(text.encode("utf-16-le")) // 2 + text.count("\n") > 2200: stop("the caption is over 2200 characters")
    return f, text


# ---------------- best hours ----------------
def lessons(sent):
    """each older post's views next to our usual views: (weekend?, hour, ratio)"""
    rows = []; first = load(ROOT / "posting" / "settings.json", {}).get("learn_from", "2000-01-01")   # earlier posts were a different kind of video
    for p in sent:
        if (p["dueAt"] or "") < first: continue
        m = {x["type"]: x["value"] for x in p.get("metrics") or []}; n = m.get("views") or m.get("impressions") or m.get("reach")
        if n and p["dueAt"] and now() - local(p["dueAt"]) > dt.timedelta(days=3): rows.append((local(p["dueAt"]), n))
    if len(rows) < 5: return []   # too few to mean anything
    mid = statistics.median(n for _, n in rows)
    return [(t.weekday() > 4, t.hour + t.minute / 60, min(3, n / mid)) for t, n in rows]


def score(t, rank, learned):
    """published ranking counts as four posts of evidence, our own posts near that hour one each"""
    near = [r for w, h, r in learned if w == (t.weekday() > 4) and min(abs(h - t.hour), 24 - abs(h - t.hour)) <= 1.5]
    return (4 * (1.1 - .1 * rank) + sum(near)) / (4 + len(near))


def choose(service, taken, learned, days, start=None):
    base = load(ROOT / "posting" / "times.json")[service]; start = start or now(); most = load(ROOT / "posting" / "settings.json", {}).get("per_day", PER_DAY)
    for d in range(days + 1):
        day = start.date() + dt.timedelta(days=d); best = None
        if sum(x.date() == day for x in taken) >= most: continue
        for rank, h in enumerate(base[str(day.weekday())] + EXTRA):
            t = dt.datetime.combine(day, dt.time(h)).astimezone()
            if not start + LEAD < t <= start + dt.timedelta(days=days) or any(abs(t - x) < GAP for x in taken): continue
            s = score(t, rank, learned)
            if best is None or s > best[0] + 1e-9: best = (s, t)
        if best: return best[1]   # fill the earliest day first, at its best free hour
    return None


def plan(name, a):
    f, text = video(name); acc = accounts(); log = load(LOG, {}).get(name, {}); out = []
    print(f"--- {name} ---\nVideo: {f.relative_to(ROOT)} ({f.stat().st_size / 1e6:.0f} MB)\n\n{text}\n")
    for s in ([a.on] if a.on else WHERE):
        if s not in acc: stop(f"{s} is not connected to Buffer")
        c = acc[s]; bad = trouble(c)
        if bad: stop(f"the {s} account {bad}")
        if s in log: print(f"{s}: already scheduled earlier, for {nice(local(log[s]['due']))}"); continue
        wait = posts(c, ["scheduled", "sending"]); sent = posts(c, ["sent"], "metrics { type value }")
        if any((p["text"] or "").strip() == text.strip() for p in wait + sent): print(f"{s}: this caption is already in Buffer, so it is skipped"); continue
        if len(wait) >= 10: stop(f"{s} already has 10 videos waiting, the free plan's limit")
        learned = lessons(sent)
        if a.now: t = now()
        elif a.at:
            t = dt.datetime.fromisoformat(a.at).astimezone()
            if t < now() + dt.timedelta(minutes=15): stop("--at must be at least 15 minutes from now")
        else:
            t = choose(s, [local(p["dueAt"]) for p in wait + sent if p["dueAt"]], learned, a.days)
            if not t: stop(f"no free good hour for {s} in the next {a.days} days; try --days {a.days + 4}")
        print(f"{s} (@{c['name']}): {'right now' if a.now else nice(t)}" + ("" if a.at or a.now else "   [our own results]" if learned else "   [published best times]")); out.append((c, t))
    return f, text, out


# ---------------- sending ----------------
def upload(f, org):
    b = lambda s: base64.b64encode(s.encode()).decode(); size = f.stat().st_size; T = {"Tus-Resumable": "1.0.0"}
    code, h, _ = send(UP + "/uploads", b"", {**T, "Upload-Length": str(size), "Upload-Metadata": f"filename {b(f.name)},organizationId {b(org)}"})
    url = urllib.parse.urljoin(UP + "/uploads", h.get("location", "")); asset = None
    if code != 201 or urllib.parse.urlsplit(url)[:2] != urllib.parse.urlsplit(UP)[:2]: stop("Buffer gave an unexpected upload address")
    with open(f, "rb") as r:
        at = 0
        while at < size:
            part = r.read(PART); code, h, body = send(url, part, {**T, "Upload-Offset": str(at), "Content-Type": "application/offset+octet-stream"}, "PATCH")
            at += len(part); print(f"  uploaded {at / size:.0%}", flush=True)
            if at < size and h.get("upload-offset") != str(at): stop("the upload lost its place; nothing was scheduled, run it again")
            if at == size: asset = json.loads(body)
    if asset.get("status") != "ready": stop(f"Buffer could not read the video ({asset.get('status')})")
    return asset["id"]


def schedule(name, a):
    label = load(ROOT / "posting" / "settings.json", {}).get("ai_label")
    if a.yes and label not in (True, False): stop("the owner has not chosen whether to show the AI-generated label (posting/settings.json)")
    f, text, todo = plan(name, a)
    if not a.yes: stop("this posts to public accounts; add --yes only after the owner approved this video and these times")
    if not todo: return print("Nothing to do.")
    ids = {}
    for c, t in todo:
        if c["org"] not in ids: ids[c["org"]] = upload(f, c["org"])
        if not a.now and t < now() + dt.timedelta(minutes=2): stop(f"the {c['service']} time passed during the upload; run it again")
        meta = {"instagram": {"type": "reel", "shouldShareToFeed": True, "isAiGenerated": label}} if c["service"] == "instagram" else {"tiktok": {"isAiGenerated": label}}
        r = ask("mutation($i: CreatePostInput!) { createPost(input: $i) { __typename ... on PostActionSuccess { post { id dueAt status } } ... on MutationError { message } } }",
                i={"text": text, "channelId": c["id"], "schedulingType": "automatic", **({"mode": "shareNow"} if a.now else {"mode": "customScheduled", "dueAt": t.astimezone(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")}), "assets": [{"video": {"id": ids[c["org"]]}}], "metadata": meta})["createPost"]
        if not r.get("post"): stop(f"{c['service']} was not scheduled: {r.get('message', r['__typename'])}")
        log = load(LOG, {}); log.setdefault(name, {})[c["service"]] = {"id": r["post"]["id"], "due": r["post"]["dueAt"] or t.isoformat()}; save(LOG, log)
        print(f"Sent to {c['service']} for posting right now" if a.now else f"Scheduled on {c['service']}: {nice(local(r['post']['dueAt']))}")


def cancel(name, a):
    log = load(LOG, {}); mine = log.get(name, {})
    if not mine: stop(f"'{name}' was not scheduled with this tool")
    acc = accounts()
    for s in ([a.on] if a.on else list(mine)):
        if s not in mine: continue
        if s not in acc: stop(f"{s} is not connected to Buffer")
        if mine[s]["id"] not in [p["id"] for p in posts(acc[s], ["scheduled"])]: print(f"{s}: not waiting any more (it has gone out or was removed in Buffer)"); continue
        if not a.yes: print(f"{s}: would be taken out of the queue; add --yes"); continue
        r = ask("mutation($i: DeletePostInput!) { deletePost(input: $i) { __typename ... on MutationError { message } } }", i={"id": mine[s]["id"]})["deletePost"]
        if r["__typename"] != "DeletePostSuccess": stop(r.get("message", "Buffer did not remove it"))
        del log[name][s]; log[name] or log.pop(name); save(LOG, log); print(f"{s}: taken out of the queue")


def results():
    for s, c in accounts().items():
        sent = posts(c, ["sent"], "metrics { type value }"); print(f"\n{s} (@{c['name']}): {len(sent)} posts")
        for p in sorted(sent, key=lambda p: p["dueAt"] or ""):
            m = {x["type"]: x["value"] for x in p["metrics"] or []}
            print(f"  {nice(local(p['dueAt'])) if p['dueAt'] else '?':24} views {m.get('views', m.get('impressions', 0)):>8.0f}  likes {m.get('reactions', 0):>6.0f}  comments {m.get('comments', 0):>4.0f}  {(p['text'] or '').splitlines()[0] if p['text'] else ''}")
        for p in posts(c, ["error"]): print("  FAILED TO POST:", (p["text"] or "?").splitlines()[0])
        print("  Times now lean on our own results." if lessons(sent) else "  Still using published best times (needs 5 posts that are over 3 days old).")


def main():
    if hasattr(sys.stdout, "reconfigure"): sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); sub = ap.add_subparsers(dest="cmd", required=True)
    for c in ("check", "queue", "results"): sub.add_parser(c)
    for c in ("plan", "schedule", "cancel"):
        p = sub.add_parser(c); p.add_argument("name"); p.add_argument("--on", choices=WHERE); p.add_argument("--yes", action="store_true"); g = p.add_mutually_exclusive_group(); g.add_argument("--at"); g.add_argument("--now", action="store_true"); p.add_argument("--days", type=int, default=3)
    a = ap.parse_args()
    if a.cmd == "check":
        acc = accounts()
        for s in WHERE: print(f"{s}: " + (f"@{acc[s]['name']} " + (trouble(acc[s]) or "is ready") if s in acc else "not connected to Buffer"))
    elif a.cmd == "queue":
        for s, c in accounts().items():
            w = posts(c, ["scheduled", "sending"]); print(f"{s} (@{c['name']}): {len(w)} waiting")
            for p in sorted(w, key=lambda p: p["dueAt"] or ""): print("  ", nice(local(p["dueAt"])) if p["dueAt"] else "?", "|", (p["text"] or "?").splitlines()[0])
    elif a.cmd == "results": results()
    elif a.cmd == "plan": plan(a.name, a)
    elif a.cmd == "schedule": schedule(a.name, a)
    else: cancel(a.name, a)


if __name__ == "__main__": main()
