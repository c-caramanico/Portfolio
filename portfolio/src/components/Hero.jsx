import { useState } from 'react';
import { GITHUB, INTRO } from '../data';
import { HOME } from '../lib/machines';
import { LIMITS } from '../lib/reach';
import ServoArm from './ServoArm';
import Slider from './Slider';

const HOME_YAW = 24;
const JOINTS = [
  ['base', 'Base'],
  ['shoulder', 'Shoulder'],
  ['elbow', 'Elbow'],
  ['grip', 'Gripper', '% open'],
];

export default function Hero() {
  const [pose, setPose] = useState(HOME);
  const [yaw, setYaw] = useState(HOME_YAW);

  const reset = () => {
    setPose(HOME);
    setYaw(HOME_YAW);
  };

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
          <ServoArm pose={pose} yaw={yaw} onPose={setPose} onYaw={setYaw} />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-x-5 gap-y-1">
            {JOINTS.map(([joint, label, unit]) => (
              <Slider
                key={joint}
                id={joint}
                label={label}
                min={LIMITS[joint][0]}
                max={LIMITS[joint][1]}
                unit={unit}
                value={Math.round(pose[joint])}
                onChange={(value) => setPose((p) => ({ ...p, [joint]: value }))}
              />
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1">
            <p className="text-[15px] text-[#b9bbc0]">
              Grab the arm and drag it, or use the sliders. Drag beside it to turn the view.
            </p>
            <button
              type="button"
              onClick={reset}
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
