import { useEffect, useRef } from 'react';
import { RAD, project, shadow } from '../lib/solids';
import { arm, disc, ticks } from '../lib/machines';
import { clamp, onLink, reach } from '../lib/reach';
import { INK, LIME } from '../lib/colours';
import Faces from './Faces';

const PITCH = 24;
const BASE_TURN = 1.2; // degrees per drawing unit
const VIEW_TURN = 0.6;
const FINGER = 12; // pixels a fingertip may miss the arm by

export default function ServoArm({ pose, yaw, onPose, onYaw }) {
  const svg = useRef(null);
  const drag = useRef(null);

  const parts = arm(LIME, pose);
  const { sorted, polys, flat, lift } = project(parts, yaw, PITCH);
  const x = Math.cos(pose.base * RAD);
  const y = Math.sin(pose.base * RAD);
  const floor = disc(flat, 168);

  // From page pixels to drawing units.
  const toDrawing = (px, py) => {
    const p = new DOMPoint(px, py).matrixTransform(svg.current.getScreenCTM().inverse());
    return [p.x, p.y];
  };

  // Turning the drawing by touch leaves up and down free, so the page still scrolls.
  // Touching the arm itself holds the page still.
  useEffect(() => {
    const el = svg.current;
    const hold = (e) => {
      const { clientX, clientY } = e.touches[0];
      if (e.touches.length === 1 && findFace(clientX, clientY, FINGER)) e.preventDefault();
    };
    el.addEventListener('touchstart', hold, { passive: false });
    return () => el.removeEventListener('touchstart', hold);
  }, []);

  const grab = (e) => {
    if (drag.current || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const from = toDrawing(e.clientX, e.clientY);
    const hit = findFace(e.clientX, e.clientY, e.pointerType === 'touch' ? FINGER : 0);
    drag.current = { id: e.pointerId, from, x: e.clientX, pose, yaw, link: 'view' };
    if (!hit) return;

    const face = sorted[hit.index];
    const touched = toDrawing(hit.x, hit.y);
    Object.assign(drag.current, {
      link: face.link,
      spot: onLink(pose, face.link, lift(face, touched)),
      offset: [touched[0] - from[0], touched[1] - from[1]],
    });
  };

  const pull = (e) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const [px, py] = toDrawing(e.clientX, e.clientY);
    if (d.link === 'view') onYaw(d.yaw - (e.clientX - d.x) * VIEW_TURN);
    else if (d.link === 'base') onPose({ ...pose, base: clamp('base', d.pose.base + (px - d.from[0]) * BASE_TURN) });
    else onPose(reach(pose, d.link, d.spot, [px + d.offset[0], py + d.offset[1]], flat));
  };

  const drop = (e) => {
    if (drag.current?.id === e.pointerId) drag.current = null;
  };

  return (
    <svg
      ref={svg}
      viewBox="-190 -284 380 362"
      role="img"
      aria-label="Drawing of the servo arm. Drag it, or use the sliders below to pose it"
      data-testid="arm"
      onPointerDown={grab}
      onPointerMove={pull}
      onPointerUp={drop}
      onPointerCancel={drop}
      className="block h-auto w-full cursor-grab touch-pan-y select-none overflow-visible active:cursor-grabbing"
    >
      <clipPath id="floor">
        <path d={floor} />
      </clipPath>
      <path d={floor} fill={LIME} />
      <path d={ticks(flat, 160, 10)} stroke={INK} strokeWidth="1.4" fill="none" />
      <path d={shadow(parts, flat)} fill={INK} fillOpacity="0.42" clipPath="url(#floor)" />
      <path
        d={`M${flat([x * 128, y * 128, 0])}L${flat([x * 160, y * 160, 0])}`}
        stroke={INK}
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      <Faces faces={polys} />
    </svg>
  );
}

// The drawn face under a page position, or the closest one within `slack` pixels.
function findFace(px, py, slack) {
  const nearby = [[0, 0]];
  if (slack) {
    [slack / 2, slack].forEach((r) => {
      for (let a = 0; a < 360; a += 45) nearby.push([r * Math.cos(a * RAD), r * Math.sin(a * RAD)]);
    });
  }
  for (const [dx, dy] of nearby) {
    const index = document.elementFromPoint(px + dx, py + dy)?.dataset.face;
    if (index !== undefined) return { index: Number(index), x: px + dx, y: py + dy };
  }
  return null;
}
