import type { Pen } from "../bridge/toon";
export const drawBanknote = (p: Pen) => { p.poly([[10, 14], [250, 10], [252, 116], [12, 120]], "#9fd08a", 9); p.ell(130, 65, 32, 34, "#d9efc6", 7); p.ell(46, 65, 11, 14, "#6fae62", 0); p.ell(214, 65, 11, 14, "#6fae62", 0); };
