// The servo arm and the two eraser robots, built from the solids in solids.js.
import { RAD, move, turnZ, turnY, chain, ring, link, extrude, box } from './solids';

const PLASTIC = '#d9dade';
const MID = '#85888f';
const DARK = '#4a4c52';

// Shoulder pivot is 72 above the floor, the elbow 98 along the upper link.
const basePart = (m, accent) => [
  extrude(m, ring(50, 40), 0, 12, 'z', DARK),
  extrude(m, ring(36, 36), 12, 18, 'z', accent),
  extrude(m, ring(34, 36), 18, 34, 'z', PLASTIC),
];
const cheek = [[24, 34], [-24, 34]].concat(Array.from({ length: 13 }, (_, i) => { const t = Math.PI - (i / 12) * Math.PI; return [16 * Math.cos(t), 72 + 16 * Math.sin(t)]; }));
const shoulderPart = (m, accent) => [
  extrude(m, cheek, -25, -19, 'y', PLASTIC),
  extrude(m, cheek, 19, 25, 'y', PLASTIC),
  extrude(chain(m, move(0, 0, 72)), ring(8, 20), -29, -25, 'y', accent),
  extrude(chain(m, move(0, 0, 72)), ring(8, 20), 25, 29, 'y', accent),
];
const upperPart = (m, accent) => [
  extrude(m, link(98, 14, 13), -19, -13, 'y', PLASTIC),
  extrude(m, link(98, 14, 13), 13, 19, 'y', PLASTIC),
  extrude(m, ring(11, 24), -13, 13, 'y', DARK),
  box(m, -9, 9, -13, 13, 26, 62, DARK),
  extrude(chain(m, move(0, 0, 98)), ring(8, 20), -23, -19, 'y', accent),
  extrude(chain(m, move(0, 0, 98)), ring(8, 20), 19, 23, 'y', accent),
];
const forePart = (m) => [extrude(m, link(78, 13, 10), -13, 13, 'y', MID)];
const gripPart = (m, accent, open) => {
  const parts = [box(m, -13, 13, -11, 11, 84, 100, DARK), box(m, -31, 31, -9, 9, 100, 108, PLASTIC)];
  [-1, 1].forEach((s) => {
    const g = 4 + open * 0.15;
    const o = [[s * (g + 2), 108], [s * (g + 10), 108], [s * (g + 12), 126], [s * (g + 4), 126]];
    const t = [[s * (g + 4), 126], [s * (g + 12), 126], [s * (g + 2), 150], [s * (g - 3), 150]];
    parts.push(extrude(m, o, -6, 6, 'y', PLASTIC), extrude(m, t, -6, 6, 'y', accent));
  });
  return parts;
};
// Where each moving link sits for a given pose.
export const armFrames = (pose) => {
  const base = turnZ(pose.base);
  const upper = chain(base, move(0, 0, 72), turnY(pose.shoulder));
  const fore = chain(upper, move(0, 0, 98), turnY(pose.elbow));
  return { base, upper, fore };
};
// Every solid remembers its link, so a drawn face can be traced back to what was grabbed.
export const arm = (accent, pose) => {
  const { base, upper, fore } = armFrames(pose);
  const on = (link, parts) => parts.map((part) => ({ ...part, link }));
  return [
    ...on('base', [...basePart(base, accent), ...shoulderPart(base, accent)]),
    ...on('upper', upperPart(upper, accent)),
    ...on('fore', [...forePart(fore), ...gripPart(fore, accent, pose.grip)]),
  ];
};

const wheels = (m) => [[-32, -36], [32, -36], [-32, 28], [32, 28]].map(([x, y]) => extrude(chain(m, move(x, 0, 15)), ring(15, 24), y, y + 8, 'y', DARK));
const collector = (m, accent) => wheels(m).concat([
  box(m, -48, 44, -27, 27, 12, 34, PLASTIC),
  box(m, 44, 72, -27, -22, 3, 24, accent),
  box(m, 44, 72, 22, 27, 3, 24, accent),
  box(m, -34, 0, -15, 15, 34, 40, DARK),
  box(m, 14, 34, -20, 20, 34, 46, MID),
  extrude(chain(m, move(34, 0, 40)), ring(4, 16), -15, -5, 'y', '#ffffff'),
]);
const sorter = (m, accent) => wheels(m).concat([
  box(m, -48, 48, -27, 27, 12, 30, PLASTIC),
  box(m, -44, -16, -24, 24, 30, 50, MID),
  box(m, -12, 16, -24, 24, 30, 50, accent),
  box(m, 24, 31, -26, -19, 30, 92, DARK),
  box(m, 24, 31, 19, 26, 30, 92, DARK),
  box(m, 18, 37, -28, 28, 92, 101, PLASTIC),
  box(m, 20, 34, -8, 8, 84, 92, accent),
]);
const eraser = (x, y, r, tone) => box(chain(move(x, y, 0), turnZ(r)), -10, 10, -6, 6, 0, 8, tone);
export const robots = (accent) => [].concat(
  sorter(chain(move(78, 62, 0), turnZ(200)), accent),
  collector(chain(move(-72, -40, 0), turnZ(18)), accent),
  [eraser(42, -46, 30, accent), eraser(78, -78, -20, '#ffffff'), eraser(112, -40, 60, MID), eraser(24, -92, 80, '#ffffff')]
);

export const HOME = { base: -28, shoulder: -24, elbow: 88, grip: 60 };
// Tick marks around the turntable, longer every 30 degrees.
export const ticks = (flat, r, step) => {
  let d = '';
  for (let a = 0; a < 360; a += step) {
    const c = Math.cos(a * RAD), s = Math.sin(a * RAD), inner = a % 30 === 0 ? r - 16 : r - 8;
    d += 'M' + flat([c * inner, s * inner, 0]).map((v) => v.toFixed(1)).join(',') + 'L' + flat([c * r, s * r, 0]).map((v) => v.toFixed(1)).join(',');
  }
  return d;
};
export const disc = (flat, r) => 'M' + ring(r, 72).map((p) => flat([p[0], p[1], 0]).map((v) => v.toFixed(1)).join(',')).join('L') + 'Z';
