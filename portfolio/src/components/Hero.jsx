import { useState } from 'react';
import { GITHUB, INTRO } from '../data';
import { RAD, project, shadow } from '../lib/solids';
import { HOME, arm, disc, ticks } from '../lib/machines';
import { INK, LIME } from '../lib/colours';
import Faces from './Faces';
import Slider from './Slider';

const JOINTS = [
  ['base', 'Base', -90, 90],
  ['shoulder', 'Shoulder', -50, 45],
  ['elbow', 'Elbow', 0, 105],
  ['grip', 'Gripper', 0, 100, '% open'],
];

function ServoArm({ pose }) {
  const parts = arm(LIME, pose);
  const { polys, flat } = project(parts, 24, 24);
  const x = Math.cos(pose.base * RAD);
  const y = Math.sin(pose.base * RAD);
  const floor = disc(flat, 168);

  return (
    <svg
      viewBox="-190 -284 380 362"
      role="img"
      aria-label="Drawing of the servo arm, posed by the sliders below"
      className="block h-auto w-full overflow-visible"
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

export default function Hero() {
  const [pose, setPose] = useState(HOME);

  return (
    <section id="top" className="gutter bg-ink pb-[clamp(48px,5vw,72px)] pt-[clamp(16px,2vw,28px)] text-white">
      <div className="page grid grid-cols-[repeat(auto-fit,minmax(min(480px,100%),1fr))] items-center gap-x-12 gap-y-7">
        <div className="flex min-w-0 flex-col gap-[26px]">
          <h1 className="wide-xl text-[clamp(42px,5.8vw,84px)] font-[750] leading-[0.96] tracking-[-0.03em]">
            Christian
            <br />
            Caramanico
          </h1>
          <p className="max-w-[40ch] text-[clamp(18px,1.6vw,21px)] leading-[1.45] text-[#d4d5d8]">{INTRO}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="flex min-h-[52px] items-center rounded-md bg-lime px-[26px] text-[17px] font-[650] text-ink hover:bg-white"
            >
              See projects
            </a>
            <a
              href={GITHUB}
              className="flex min-h-[52px] items-center rounded-md border border-[#6c6f76] px-[26px] text-[17px] font-semibold hover:border-lime hover:text-lime"
            >
              GitHub
            </a>
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-3.5">
          <ServoArm pose={pose} />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-x-5 gap-y-1">
            {JOINTS.map(([joint, label, min, max, unit]) => (
              <Slider
                key={joint}
                id={joint}
                label={label}
                min={min}
                max={max}
                unit={unit}
                value={pose[joint]}
                onChange={(value) => setPose((p) => ({ ...p, [joint]: value }))}
              />
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1">
            <p className="text-[15px] text-[#b9bbc0]">
              Move the sliders to pose the arm, like the web page that runs the real one.
            </p>
            <button
              type="button"
              onClick={() => setPose(HOME)}
              className="min-h-[44px] text-[15px] underline underline-offset-4 hover:text-lime"
            >
              Reset pose
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
