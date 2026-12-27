"""Upload the finished shorts to YouTube, always as private first.

  python scripts/youtube.py login              sign in with Google (opens the browser) and remember the channel
  python scripts/youtube.py preview <name>     show exactly what would be uploaded; needs no sign-in
  python scripts/youtube.py upload <name>      upload as PRIVATE
  python scripts/youtube.py status             list what was uploaded and how it is set now
  python scripts/youtube.py publish <name> --yes [--at 2027-01-05T17:00:00-05:00]   make public, now or at a set time

Titles, descriptions and settings come from posting/youtube.json. The Google key and sign-in live in
~/.aishorts/youtube, outside this project, and are never printed.
Needs: pip install google-api-python-client google-auth-oauthlib
"""
import argparse, datetime as dt, json, os, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HOME = Path(os.environ.get("AISHORTS_YT_DIR") or Path.home() / ".aishorts" / "youtube")
KEY, TOKEN, CHANNEL, LOG = HOME / "client_secret.json", HOME / "token.json", HOME / "channel.json", HOME / "uploads.json"
SCOPES = ["https://www.googleapis.com/auth/youtube"]  # upload, read back, and switch private -> public


def stop(msg): sys.exit("STOPPED: " + msg)
def load(p, default=None): return json.loads(p.read_text(encoding="utf-8")) if p.exists() else default
def save(p, x): p.parent.mkdir(parents=True, exist_ok=True); p.write_text(json.dumps(x, indent=1, ensure_ascii=False), encoding="utf-8")


def video(name):
    allv = load(ROOT / "posting" / "youtube.json", {})
    if name not in allv: stop(f"no entry called '{name}'; choose from: {', '.join(allv)}")
    v = allv[name]; f = ROOT / v["file"]
    if not f.exists(): stop(f"video file is missing: {f}")
    if not 0 < len(v["title"]) <= 100: stop("title must be 1-100 characters")
    if len(v["description"].encode()) > 5000: stop("description is over 5000 bytes")
    if any(c in v["title"] + v["description"] for c in "<>"): stop("YouTube does not allow < or > in the text")
    return v, f


def service(login=False):
    from google.auth.exceptions import RefreshError
    from google.auth.transport.requests import Request
    from google.oauth2.credentials import Credentials
    from google_auth_oauthlib.flow import InstalledAppFlow
    from googleapiclient.discovery import build
    c = Credentials.from_authorized_user_file(str(TOKEN), SCOPES) if TOKEN.exists() and not login else None
    if login:
        if not KEY.exists(): stop(f"put the Google key file here first: {KEY}")
        c = InstalledAppFlow.from_client_secrets_file(str(KEY), SCOPES).run_local_server(port=0)
    elif not c: stop("not signed in yet; run: login")
    elif not c.valid:
        try: c.refresh(Request())
        except RefreshError: stop("the Google sign-in has expired; run: login")
    TOKEN.parent.mkdir(parents=True, exist_ok=True); TOKEN.write_text(c.to_json(), encoding="utf-8")
    return build("youtube", "v3", credentials=c, cache_discovery=False)


def channel(yt):
    items = yt.channels().list(part="snippet", mine=True).execute().get("items", [])
    if not items: stop("this Google account has no YouTube channel yet")
    return {"id": items[0]["id"], "title": items[0]["snippet"]["title"]}


def right_channel(yt):
    """never post to a different channel than the one chosen at login"""
    want, got = load(CHANNEL), channel(yt)
    if not want or want["id"] != got["id"]: stop(f"signed in to '{got['title']}', which is not the channel chosen at login")
    return got


def show(name, v, f):
    print(f"--- {name} ---\nFile:        {f.relative_to(ROOT)} ({f.stat().st_size / 1e6:.0f} MB)\nTitle:       {v['title']}\nMade for kids: {'yes' if v['made_for_kids'] else 'no'}\nCategory:    {v['category']}\nTags:        {', '.join(v['tags'])}\nVisibility:  private\n\n{v['description']}\n")


def current(yt, vid):
    items = yt.videos().list(part="snippet,status", id=vid).execute().get("items", [])
    return items[0] if items else None


def upload(yt, name):
    from googleapiclient.http import MediaFileUpload
    v, f = video(name); log = load(LOG, {})
    if name in log: stop(f"'{name}' was already uploaded: https://youtu.be/{log[name]['id']}")
    ch = right_channel(yt); show(name, v, f); print("Uploading to:", ch["title"])
    body = {"snippet": {"title": v["title"], "description": v["description"], "tags": v["tags"], "categoryId": str(v["category"]), "defaultLanguage": "en", "defaultAudioLanguage": "en"},
            "status": {"privacyStatus": "private", "selfDeclaredMadeForKids": v["made_for_kids"]}}
    req = yt.videos().insert(part="snippet,status", body=body, notifySubscribers=False, media_body=MediaFileUpload(str(f), mimetype="video/mp4", chunksize=8 << 20, resumable=True)); r = None
    while r is None:
        p, r = req.next_chunk(num_retries=5)
        if p: print(f"  {p.progress():.0%}", flush=True)
    log[name] = {"id": r["id"], "uploaded": dt.datetime.now().isoformat(timespec="seconds")}; save(LOG, log)
    print(f"Uploaded as {r['status']['privacyStatus']}: https://youtu.be/{r['id']}")


def publish(yt, name, yes, at):
    log = load(LOG, {})
    if name not in log: stop(f"'{name}' has not been uploaded yet")
    if not yes: stop("publishing makes the video visible to everyone; add --yes only after the owner approved this video")
    when = None
    if at:
        when = dt.datetime.fromisoformat(at)
        if when.tzinfo is None or when <= dt.datetime.now(dt.timezone.utc): stop("--at must be in the future and include the time zone, like 2027-01-05T17:00:00-05:00")
    right_channel(yt); vid = log[name]["id"]; now = current(yt, vid)
    if not now: stop("that video is no longer on YouTube")
    keep = {k: now["status"][k] for k in ("selfDeclaredMadeForKids", "embeddable", "license", "publicStatsViewable", "containsSyntheticMedia") if k in now["status"]}
    st = {**keep, "privacyStatus": "private", "publishAt": when.astimezone(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")} if when else {**keep, "privacyStatus": "public"}
    yt.videos().update(part="status", body={"id": vid, "status": st}).execute(); s = current(yt, vid)["status"]
    if not when and s["privacyStatus"] != "public": stop(f"YouTube kept it {s['privacyStatus']}; switch it to public in the YouTube app")
    if when and "publishAt" not in s: stop("YouTube did not accept the scheduled time")
    print(f"{'Scheduled for ' + at if when else 'Now public'}: https://youtu.be/{vid}")


def main():
    if hasattr(sys.stdout, "reconfigure"): sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("login"); sub.add_parser("status")
    for c in ("preview", "upload", "publish"):
        p = sub.add_parser(c); p.add_argument("name")
        if c == "publish": p.add_argument("--yes", action="store_true"); p.add_argument("--at")
    a = ap.parse_args()
    if a.cmd == "preview": show(a.name, *video(a.name))
    elif a.cmd == "login":
        ch = channel(service(login=True)); save(CHANNEL, ch); print("Signed in. Videos will go to the channel:", ch["title"])
    elif a.cmd == "status":
        log = load(LOG, {}); yt = service() if log else None
        for n, x in log.items(): i = current(yt, x["id"]); print(n, "|", f"{i['status']['privacyStatus']} {i['status'].get('publishAt', '')}" if i else "not on YouTube any more", "|", f"https://youtu.be/{x['id']}")
        if not log: print("nothing uploaded yet")
    elif a.cmd == "upload": video(a.name); upload(service(), a.name)
    else: publish(service(), a.name, a.yes, a.at)


if __name__ == "__main__": main()
