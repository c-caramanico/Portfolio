import { useRef, useState } from 'react';
import { MODELS } from '../data';
import { modelImage } from '../lib/models';
import Section from './Section';
import Slider from './Slider';

const FRAMES = 36;
const COLUMNS = 6;
const DEGREES_PER_PIXEL = 0.6;

// Keep an angle between -180 and 179.
const wrap = (angle) => ((((angle + 180) % 360) + 360) % 360) - 180;

// One file holds every angle of a model. Slide it so only the wanted angle is in view.
function Turntable({ file, alt, spin }) {
  const [ready, setReady] = useState(false);
  const frame = (Math.round((spin / 360) * FRAMES) + FRAMES) % FRAMES;
  const x = (-(frame % COLUMNS) * 100) / COLUMNS;
  const y = (-Math.floor(frame / COLUMNS) * 100) / COLUMNS;

  return (
    <>
      {!ready && <img src={modelImage(`${file}-thumb`)} alt="" draggable="false" className="absolute inset-0 h-full w-full" />}
      <img
        src={modelImage(`${file}-36`)}
        alt={alt}
        width="3840"
        height="3072"
        loading="lazy"
        draggable="false"
        onLoad={() => setReady(true)}
        style={{ transform: `translate(${x}%, ${y}%)` }}
        className="pointer-events-none absolute left-0 top-0 h-auto w-[600%] max-w-none select-none"
      />
    </>
  );
}

export default function Showcase() {
  const [model, setModel] = useState(MODELS[0]);
  const [spin, setSpin] = useState(0);
  const [apart, setApart] = useState(false);
  const drag = useRef(null);

  const file = apart ? model.apart : model.id;

  const pick = (next) => {
    setModel(next);
    setSpin(0);
    setApart(false);
  };
  const grab = (e) => {
    drag.current = { x: e.clientX, spin };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const turn = (e) => {
    if (drag.current) setSpin(wrap(Math.round(drag.current.spin + (e.clientX - drag.current.x) * DEGREES_PER_PIXEL)));
  };
  const drop = () => {
    drag.current = null;
  };

  return (
    <Section
      id="models"
      title="Model showcase"
      note="Designed in Fusion 360. Pick a model, then drag to turn it."
      className="bg-charcoal text-white"
    >
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] gap-5">
        <div className="flex min-w-0 flex-col overflow-hidden rounded-[10px] border-2 border-lime bg-ink">
          <div aria-live="polite" className="flex flex-col gap-1 bg-lime px-5 pb-4 pt-3.5 text-ink">
            <h3 className="wide-md text-[26px] font-bold leading-[1.15]">{model.name}</h3>
            <p className="leading-[1.4]">{model.caption}</p>
          </div>
          <div
            data-testid="stage"
            onPointerDown={grab}
            onPointerMove={turn}
            onPointerUp={drop}
            onPointerCancel={drop}
            className="relative aspect-[5/4] w-full cursor-grab touch-pan-y overflow-hidden active:cursor-grabbing"
          >
            <Turntable key={file} file={file} alt={`${model.name}${apart ? ', taken apart' : ''}, 3D model`} spin={spin} />
          </div>
          <div className="flex flex-wrap items-end gap-x-5 gap-y-2 px-5 pb-4 pt-1">
            <div className="flex-[1_1_200px]">
              <Slider id="spin" label="Rotate" min={-180} max={180} value={spin} onChange={setSpin} />
            </div>
            {model.apart && (
              <button
                type="button"
                onClick={() => setApart(!apart)}
                className="min-h-[44px] rounded-md bg-lime px-[18px] font-semibold text-ink hover:bg-white"
              >
                {apart ? 'Put it together' : 'Take it apart'}
              </button>
            )}
          </div>
        </div>
        <div role="group" aria-label="Choose a model" className="grid grid-cols-2 gap-3.5">
          {MODELS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item === model}
              onClick={() => pick(item)}
              className={`flex min-w-0 flex-col justify-between gap-2.5 rounded-[10px] border-2 bg-ink p-3.5 text-left ${
                item === model ? 'border-lime' : 'border-[#3a3c41] hover:border-[#85888f]'
              }`}
            >
              <img
                src={modelImage(`${item.id}-thumb`)}
                alt=""
                width="360"
                height="288"
                loading="lazy"
                className="my-auto block h-auto w-full"
              />
              <span className="text-[17px] font-[650] leading-[1.25]">{item.name}</span>
            </button>
          ))}
        </div>
      </div>
    </Section>
  );
}
