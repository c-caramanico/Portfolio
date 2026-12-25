import { FEATURES, SOFTWARE } from '../data';
import { project, shadow } from '../lib/solids';
import { robots } from '../lib/machines';
import { INK } from '../lib/colours';
import { modelImage } from '../lib/models';
import Faces from './Faces';
import Section from './Section';

const robotParts = robots('#1c1d20');
const robotView = project(robotParts, 24, 34);
const robotShadow = shadow(robotParts, robotView.flat);

const ART = {
  robots: (
    <svg
      viewBox="-180 -150 380 285"
      role="img"
      aria-label="Illustration of the collector robot and the sorter robot with loose erasers"
      className="block h-auto w-full"
    >
      <path d={robotShadow} fill={INK} fillOpacity="0.34" />
      <Faces faces={robotView.polys} />
    </svg>
  ),
  arm: (
    <div className="p-[4%]">
      <img
        src={modelImage('v1-still')}
        alt="Fusion 360 model of the servo arm"
        width="1280"
        height="1024"
        loading="lazy"
        className="block h-auto w-full"
      />
    </div>
  ),
};

function Feature({ item, flip }) {
  return (
    <article className={`flex flex-col items-center gap-x-14 gap-y-7 lg:flex-row ${flip ? 'lg:flex-row-reverse' : ''}`}>
      <div className={`w-full min-w-0 flex-1 overflow-hidden rounded-[10px] ${flip ? 'bg-charcoal' : 'bg-lime'}`}>
        {ART[item.id]}
      </div>
      <div className="flex w-full min-w-0 flex-1 flex-col gap-5">
        <h3 className="wide-lg text-[clamp(26px,2.8vw,38px)] font-bold leading-[1.08] tracking-[-0.015em]">
          {item.title}
        </h3>
        <p className="max-w-[56ch] text-[17px] leading-[1.55] text-[#33353a]">{item.text}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-[18px] border-t-[6px] border-lime pb-1.5 pt-5">
          {item.facts.map(([number, label]) => (
            <li key={label} className="flex flex-[1_1_90px] flex-col gap-1">
              <strong className="wide-lg whitespace-nowrap text-[clamp(28px,2.7vw,38px)] font-bold leading-none">{number}</strong>
              <span className="text-[15px] leading-[1.35] text-[#4a4c52]">{label}</span>
            </li>
          ))}
        </ul>
        <p className="text-[15px] text-[#4a4c52]">{item.tools}</p>
        <div className="flex flex-wrap gap-3">
          {item.links.map(([label, url]) => (
            <a
              key={url}
              href={url}
              className="flex min-h-[46px] items-center rounded-md bg-ink px-5 font-semibold text-lime hover:bg-lime hover:text-ink"
            >
              {label}
              <span className="sr-only">: {item.title}</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

function Card({ title, text, tools, url }) {
  const Tag = url ? 'a' : 'div';
  return (
    <Tag
      href={url}
      className={`flex h-full flex-col gap-3 rounded-[10px] border-2 border-charcoal bg-charcoal p-6 text-white ${
        url ? 'hover:border-lime' : ''
      }`}
    >
      <h4 className="wide-md text-[21px] font-bold leading-[1.2] text-lime">{title}</h4>
      <p className="text-[#e2e3e5]">{text}</p>
      <p className="mt-auto text-[15px] leading-[1.45] text-[#b9bbc0]">{tools}</p>
      {url && <p className="text-[15px] font-semibold underline underline-offset-4">View on GitHub</p>}
    </Tag>
  );
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects" className="bg-white text-ink" block>
      {FEATURES.map((item, i) => (
        <Feature key={item.id} item={item} flip={i % 2 === 1} />
      ))}
      <div className="flex flex-col gap-5">
        <h3 className="wide-md text-[26px] font-bold leading-[1.15]">Software and machine learning</h3>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-4">
          {SOFTWARE.map((item) => (
            <li key={item.title}>
              <Card {...item} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
