import { SKILLS } from '../data';
import Section from './Section';

export default function Skills() {
  return (
    <Section id="skills" title="Skills" className="bg-white text-ink" block>
      <div className="flex flex-col">
        {SKILLS.map((group) => (
          <div
            key={group.title}
            className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-x-10 gap-y-2 border-t-[6px] border-lime pb-[30px] pt-6"
          >
            <h3 className="wide-md text-[23px] font-bold leading-[1.2]">{group.title}</h3>
            <p className="text-[19px]">
              {group.items.map((item, i) => (
                <span key={item}>
                  <span className={item.includes(' ') ? '' : 'whitespace-nowrap'}>
                    {item}
                    {i < group.items.length - 1 && ','}
                  </span>{' '}
                </span>
              ))}
            </p>
            <p className="text-[#4a4c52]">{group.seen}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
