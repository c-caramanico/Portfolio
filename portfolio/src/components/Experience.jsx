import { BACKGROUND, JOBS } from '../data';
import Section from './Section';

export default function Experience() {
  return (
    <Section id="experience" title="Experience" className="bg-ink text-white">
      <div className="flex flex-col">
        {JOBS.map((job) => (
          <article
            key={job.org}
            className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-10 gap-y-2.5 border-t border-[#45474d] py-7"
          >
            <div className="flex flex-col gap-2">
              <h3 className="wide-md text-[23px] font-bold leading-[1.2]">{job.role}</h3>
              <p className="text-[17px] text-[#d4d5d8]">{job.org}</p>
            </div>
            <p className="text-[17px] font-semibold text-lime">{job.when}</p>
            <p className="text-[17px] leading-[1.55] text-[#d4d5d8]">{job.text}</p>
          </article>
        ))}
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-x-10 gap-y-8 rounded-[10px] bg-charcoal p-[clamp(22px,3vw,36px)]">
        {BACKGROUND.map((item) => (
          <div key={item.title} className="flex flex-col gap-2">
            <h3 className="text-[19px] font-bold">{item.title}</h3>
            <p className="text-[15px] text-[#b9bbc0]">{item.when}</p>
            <p className="text-[#d4d5d8]">{item.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
