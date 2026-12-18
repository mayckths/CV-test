// The hero's loader: a line drawing of the two pyramids, exactly where the 3D ones will stand, drawn in edge by edge as
// the scene builds (hero-grow.js sets --load, 0 to 1, on the panel). It has to be there before the 3D library has
// arrived, so this small script does the camera's sums itself; the numbers below mirror hero-grow.js (the pyramids'
// height and places, the resting turn, the lens, and how the group is scaled and set for the panel's shape).
(() => {
  const panel = document.querySelector(".hero.grow"), box = panel && panel.querySelector(".grow-load");
  if (!box) return;
  const svg = box.querySelector("svg"), HGT = 2.35, CX = [-0.975, 0.975], RX = 0.13, RY = 0.36, T = Math.tan(Math.PI / 12);   // a 30 degree lens, 10 units away
  // corners: apex, then the base (front left, front right, back right, back left); edges with the faces either side
  const FACES = [[0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1], [1, 2, 3]];
  const EDGES = [[1, 2, 0, 4], [4, 1, 3, 4], [2, 3, 1, 4], [3, 4, 2, 4], [0, 1, 0, 3], [0, 2, 0, 1], [0, 3, 1, 2], [0, 4, 2, 3]];   // the base first, then up to the apex
  function draw() {
    if (panel.classList.contains("live") || panel.classList.contains("no3d")) return;
    const W = panel.clientWidth, H = panel.clientHeight, asp = W / H, visH = 20 * T;
    // A page can place the pyramids itself (--py-w, --py-x, --py-y on the panel; see fit() in hero-grow.js).
    const cs = getComputedStyle(panel), num = (n) => parseFloat(cs.getPropertyValue(n)), pw = num("--py-w"), own = pw > 0, ox = own ? (num("--py-x") || 0) * W : 0, oy = own ? (num("--py-y") || 0) * H : 0;
    const sc = own ? Math.min((visH * asp * pw) / 4.5, (visH * 0.62) / 2.9) : Math.min(0.74, (visH * asp * 0.86) / 4.5), y0 = own ? 0 : (asp < 0.9 ? -visH * 0.09 : -0.78) * (1 - (+panel.dataset.centre || 0));
    const cy = Math.cos(RY), sy = Math.sin(RY), cx = Math.cos(RX), sx = Math.sin(RX);
    const place = ([x, y, z]) => { x *= sc; y *= sc; z *= sc; const x1 = x * cy + z * sy, z1 = -x * sy + z * cy; return [x1, y * cx - z1 * sx + y0, y * sx + z1 * cx]; };   // scaled, turned, tilted, set down
    const shot = ([x, y, z]) => { const d = 10 - z; return [((x / d / (T * asp) + 1) / 2) * W + ox, ((1 - y / d / T) / 2) * H + oy]; };
    const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    let out = "", hi = H, x0 = W, x1 = 0;
    for (const c of CX) {
      const w = [[c, HGT / 2, 0], [c - 1, -HGT / 2, 1], [c + 1, -HGT / 2, 1], [c + 1, -HGT / 2, -1], [c - 1, -HGT / 2, -1]].map(place), p = w.map(shot);
      const mid = w.reduce((s, v) => [s[0] + v[0] / 5, s[1] + v[1] / 5, s[2] + v[2] / 5], [0, 0, 0]);
      const vis = FACES.map(([a, b, d]) => { let n = cross(sub(w[b], w[a]), sub(w[d], w[a])); const f = [0, 1, 2].map((k) => (w[a][k] + w[b][k] + w[d][k]) / 3); if (dot(n, sub(f, mid)) < 0) n = n.map((v) => -v); return dot(n, sub([0, 0, 10], f)) > 0; });
      EDGES.forEach(([a, b, fa, fb], i) => { out += `<path pathLength="1" ${vis[fa] || vis[fb] ? "" : 'class="back" '}style="--i:${i}" d="M${p[a][0].toFixed(1)} ${p[a][1].toFixed(1)}L${p[b][0].toFixed(1)} ${p[b][1].toFixed(1)}"/>`; });   // both pyramids draw together, edge for edge
      for (const q of p) { hi = Math.min(hi, q[1]); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); }
    }
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.style.setProperty("--n", EDGES.length); svg.innerHTML = out;
    box.style.setProperty("--lx", ((x0 + x1) / 2).toFixed(1) + "px"); box.style.setProperty("--ly", (hi - 34).toFixed(1) + "px");   // the label sits just above the peaks
  }
  draw(); window.addEventListener("resize", draw);
})();
