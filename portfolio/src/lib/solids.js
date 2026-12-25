// Small 3D helper: every part is a convex solid, shaded flat and drawn as SVG polygons.
// Faces are cut where they cross and drawn far to near, so nothing shows through at any angle.
export const RAD = Math.PI / 180;
const mul = (a, b) => {
  const r = [];
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 4; j++) {
      r.push(a[i * 4] * b[j] + a[i * 4 + 1] * b[4 + j] + a[i * 4 + 2] * b[8 + j] + (j === 3 ? a[i * 4 + 3] : 0));
    }
  }
  return r;
};
export const move = (x, y, z) => [1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z];
export const turnZ = (d) => { const c = Math.cos(d * RAD), s = Math.sin(d * RAD); return [c, -s, 0, 0, s, c, 0, 0, 0, 0, 1, 0]; };
export const turnY = (d) => { const c = Math.cos(d * RAD), s = Math.sin(d * RAD); return [c, 0, s, 0, 0, 1, 0, 0, -s, 0, c, 0]; };
export const chain = (...ms) => ms.reduce(mul);
export const at = (m, p) => [0, 4, 8].map((i) => m[i] * p[0] + m[i + 1] * p[1] + m[i + 2] * p[2] + m[i + 3]);

// Extrude a convex outline. axis 'y': outline in x-z. axis 'z': outline in x-y.
export const extrude = (m, outline, from, to, axis, tone) => {
  const lift = (p, d) => (axis === 'y' ? [p[0], d, p[1]] : [p[0], p[1], d]);
  const a = outline.map((p) => at(m, lift(p, from)));
  const b = outline.map((p) => at(m, lift(p, to)));
  const n = outline.length;
  const faces = [a, b];
  for (let i = 0; i < n; i++) faces.push([a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]]);
  const all = a.concat(b);
  const mid = [0, 1, 2].map((k) => all.reduce((s, p) => s + p[k], 0) / all.length);
  return { faces, mid, tone, all };
};
export const ring = (r, n, x, y) => Array.from({ length: n }, (_, i) => [(x || 0) + r * Math.cos((i / n) * 2 * Math.PI), (y || 0) + r * Math.sin((i / n) * 2 * Math.PI)]);
export const link = (len, r0, r1) => {
  const pts = [];
  for (let i = 0; i <= 10; i++) { const t = Math.PI - (i / 10) * Math.PI; pts.push([r1 * Math.cos(t), len + r1 * Math.sin(t)]); }
  for (let i = 0; i <= 10; i++) { const t = -(i / 10) * Math.PI; pts.push([r0 * Math.cos(t), r0 * Math.sin(t)]); }
  return pts;
};
const rect = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
export const box = (m, x0, x1, y0, y1, z0, z1, tone) => extrude(m, rect(x0, x1, y0, y1), z0, z1, 'z', tone);

const LIGHT = [-0.42, -0.5, 0.757];
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const shade = (tone, k) => {
  const c = hex(tone);
  return 'rgb(' + c.map((v) => Math.round(Math.min(255, v * k))).join(',') + ')';
};

const EPS = 0.01;
// All faces point at the viewer, so whatever lies behind a face's plane is drawn before it.
const farToNear = (faces) => {
  if (faces.length < 2) return faces;
  const side = (f, p) => f.n[0] * p[0] + f.n[1] * p[1] + f.n[2] * p[2] - f.w;
  let cutter = faces[0], best = Infinity;
  const step = Math.max(1, Math.floor(faces.length / 8));
  for (let i = 0; i < faces.length; i += step) {
    let cuts = 0, front = 0, back = 0;
    faces.forEach((f) => {
      let a = false, b = false;
      f.pts.forEach((p) => { const s = side(faces[i], p); if (s > EPS) a = true; else if (s < -EPS) b = true; });
      if (a && b) cuts++; else if (a) front++; else if (b) back++;
    });
    const cost = cuts * 6 + Math.abs(front - back);
    if (cost < best) { best = cost; cutter = faces[i]; }
  }
  const behind = [], level = [], ahead = [];
  faces.forEach((f) => {
    const s = f.pts.map((p) => side(cutter, p));
    const a = s.some((v) => v > EPS), b = s.some((v) => v < -EPS);
    if (f === cutter || (!a && !b)) { level.push(f); return; }
    if (!b) { ahead.push(f); return; }
    if (!a) { behind.push(f); return; }
    const near = [], far = [];
    f.pts.forEach((p, i) => {
      const j = (i + 1) % f.pts.length, q = f.pts[j];
      if (s[i] >= -EPS) near.push(p);
      if (s[i] <= EPS) far.push(p);
      if ((s[i] > EPS && s[j] < -EPS) || (s[i] < -EPS && s[j] > EPS)) {
        const t = s[i] / (s[i] - s[j]), x = p.map((v, k) => v + (q[k] - v) * t);
        near.push(x); far.push(x);
      }
    });
    if (near.length > 2) ahead.push({ ...f, pts: near });
    if (far.length > 2) behind.push({ ...f, pts: far });
  });
  return farToNear(behind).concat(level, farToNear(ahead));
};

export const project = (parts, yaw, pitch) => {
  const cy = Math.cos(yaw * RAD), sy = Math.sin(yaw * RAD), cp = Math.cos(pitch * RAD), sp = Math.sin(pitch * RAD);
  const eye = [sy * cp, -cy * cp, sp];
  const flat = (p) => [p[0] * cy + p[1] * sy, -(p[2] * cp + (-p[0] * sy + p[1] * cy) * sp)];
  // The point on a face that is drawn at x, y. The reverse of flat().
  const lift = (face, [x, y]) => {
    const p = [cy * x + sy * sp * y, sy * x - cy * sp * y, -cp * y];
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const t = (face.w - dot(face.n, p)) / dot(face.n, eye);
    return p.map((v, k) => v + eye[k] * t);
  };
  const seen = [];
  parts.forEach((part) => {
    part.faces.forEach((f) => {
      const u = [0, 1, 2].map((k) => f[1][k] - f[0][k]);
      const w = [0, 1, 2].map((k) => f[2][k] - f[1][k]);
      let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
      const len = Math.hypot(...n) || 1;
      n = n.map((v) => v / len);
      const c = [0, 1, 2].map((k) => f.reduce((s, p) => s + p[k], 0) / f.length - part.mid[k]);
      if (n[0] * c[0] + n[1] * c[1] + n[2] * c[2] < 0) n = n.map((v) => -v);
      if (n[0] * eye[0] + n[1] * eye[1] + n[2] * eye[2] <= 0.001) return;
      const lit = Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
      seen.push({ link: part.link, pts: f, n, w: n[0] * f[0][0] + n[1] * f[0][1] + n[2] * f[0][2], fill: shade(part.tone, 0.42 + 0.68 * lit) });
    });
  });
  const sorted = farToNear(seen);
  return { polys: sorted.map((f) => ({ d: f.pts.map((p) => flat(p).map((v) => v.toFixed(2)).join(',')).join(' '), fill: f.fill })), flat, sorted, eye, lift };
};

// Flat shadow on the floor: each part's outline dropped along the light.
export const shadow = (parts, flat) => parts.map((part) => {
  const pts = part.all.map((p) => flat([p[0] - (LIGHT[0] / LIGHT[2]) * p[2], p[1] - (LIGHT[1] / LIGHT[2]) * p[2], 0])).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list) => {
    const h = [];
    list.forEach((p) => {
      while (h.length > 1) {
        const [a, b] = [h[h.length - 2], h[h.length - 1]];
        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
        h.pop();
      }
      h.push(p);
    });
    h.pop();
    return h;
  };
  return 'M' + half(pts).concat(half(pts.slice().reverse())).map((p) => p.map((v) => v.toFixed(1)).join(',')).join('L') + 'Z';
}).join('');
