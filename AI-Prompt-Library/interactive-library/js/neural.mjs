// Hero animation: the parts of a prompt travel through a network and meet in one checked answer.
export function neural(canvas, labels, output) {
  const g = canvas.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W, H, nodes, links, pulses, raf = 0, visible = true, mx = 0, my = 0, last = 0;
  const css = () => { const s = getComputedStyle(document.documentElement); return { gold: s.getPropertyValue('--gold').trim(), blue: s.getPropertyValue('--blue').trim(), ink: s.getPropertyValue('--ink').trim(), soft: s.getPropertyValue('--soft').trim(), bg: s.getPropertyValue('--panel').trim() }; };
  function build() {
    const r = canvas.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height; canvas.width = W * d; canvas.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    const small = W < 460, x0 = small ? 86 : 118, x1 = W - (small ? 52 : 74), cols = [labels.length, 8, 6, 1];
    nodes = cols.map((n, c) => Array.from({ length: n }, (_, i) => ({ c, i, x: x0 + (x1 - x0) * [0, .36, .69, 1][c], y: H / 2 + (i - (n - 1) / 2) * Math.min(H / (n + .6), [74, 54, 58, 0][c]), z: .4 + ((i * 7 + c * 3) % 5) / 5, glow: 0 })));
    links = [];
    for (let c = 0; c < 3; c++) for (const a of nodes[c]) for (const b of nodes[c + 1]) links.push({ a, b, w: ((a.i * 13 + b.i * 7 + c * 5) % 10) / 10 });
    pulses = [];
  }
  const pos = (n) => [n.x + mx * 10 * n.z, n.y + my * 8 * n.z];
  function spawn(from) { const o = links.filter((l) => l.a === from && l.w > .45); if (o.length) pulses.push({ l: o[Math.floor(Math.random() * o.length)], t: 0, v: .55 + Math.random() * .4 }); }
  function draw(dt) {
    const k = css(); g.clearRect(0, 0, W, H);
    for (const l of links) { const [x, y] = pos(l.a), [u, v] = pos(l.b); g.globalAlpha = .06 + l.w * .16; g.strokeStyle = k.blue; g.lineWidth = .5 + l.w; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo((x + u) / 2, y, (x + u) / 2, v, u, v); g.stroke(); }
    for (const p of pulses) {
      p.t += dt * p.v; const [x, y] = pos(p.l.a), [u, v] = pos(p.l.b), m = (x + u) / 2;
      for (let i = 0; i < 12; i++) { const s = p.t - i * .018; if (s < 0 || s > 1) continue; const q = 1 - s, X = q * q * q * x + 3 * q * q * s * m + 3 * q * s * s * m + s * s * s * u, Y = q * q * q * y + 3 * q * q * s * y + 3 * q * s * s * v + s * s * s * v; g.globalAlpha = 1 - i / 12; g.fillStyle = k.gold; g.beginPath(); g.arc(X, Y, 2.6 - i * .16, 0, 7); g.fill(); }
      if (p.t >= 1) { p.l.b.glow = 1; if (p.l.b.c < 3) spawn(p.l.b); }
    }
    pulses = pulses.filter((p) => p.t < 1);
    for (const col of nodes) for (const n of col) {
      const [x, y] = pos(n), out = n.c === 3, r = out ? 17 : n.c === 0 ? 8 : 6; n.glow = Math.max(0, n.glow - dt * 1.4);
      g.globalAlpha = .1 + n.glow * .35; g.fillStyle = k.gold; g.beginPath(); g.arc(x, y, r + 8 + n.glow * 8, 0, 7); g.fill();
      g.globalAlpha = 1; g.fillStyle = k.bg; g.strokeStyle = n.c === 0 || out ? k.gold : k.blue; g.lineWidth = out ? 2.4 : 1.6; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke();
      if (out) { g.beginPath(); g.moveTo(x - 6, y + .5); g.lineTo(x - 1.5, y + 5); g.lineTo(x + 7, y - 5); g.stroke(); } else { g.fillStyle = g.strokeStyle; g.beginPath(); g.arc(x, y, 2, 0, 7); g.fill(); }
      g.fillStyle = k.ink; g.font = `500 ${W < 460 ? 11.5 : 13.5}px "Instrument Sans", sans-serif`; g.textBaseline = 'middle';
      if (n.c === 0) { g.textAlign = 'right'; g.fillText(labels[n.i], x - 17, y); }
      if (out) { g.textAlign = 'center'; g.fillStyle = k.soft; output.split('\n').forEach((s, i) => g.fillText(s, x, y + 38 + i * 16)); }
    }
  }
  let next = 0;
  function loop(now) { raf = 0; const dt = Math.min((now - last) / 1000, .05); last = now; next -= dt; if (next <= 0) { const n = nodes[0][Math.floor(Math.random() * nodes[0].length)]; n.glow = 1; spawn(n); next = .34; } draw(dt); run(); }
  const run = () => { if (!raf && visible && !still && canvas.isConnected) raf = requestAnimationFrame(loop); };
  build(); if (still) { nodes[3][0].glow = .5; draw(0); }
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = performance.now(); run(); }); io.observe(canvas);
  const ro = new ResizeObserver(() => { build(); draw(0); run(); }); ro.observe(canvas);
  const move = (e) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; };
  if (!still) addEventListener('pointermove', move, { passive: true });
  return () => { cancelAnimationFrame(raf); visible = false; io.disconnect(); ro.disconnect(); removeEventListener('pointermove', move); };
}
