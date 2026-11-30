import { experience } from '../data/resumeData';
import Section from './SectionTitle';

// Each role reads like a log entry: the period in a mono column on the left.
const Experience = () => (
  <Section id="experience" title="Experience">
    <ol className="border-t border-hairline">
      {experience.map((job, i) => {
        const isCurrent = i === 0;
        return (
          <li
            key={`${job.company}-${job.period}`}
            className="grid gap-3 border-b border-hairline py-8 md:grid-cols-[240px_1fr] md:gap-12"
          >
            <div className="flex items-center gap-2 font-mono text-xs leading-5 tabular-nums text-muted md:items-start md:pt-1">
              {isCurrent && <span className="now-dot md:mt-[7px]" />}
              <span>{job.period}</span>
            </div>

            <div>
              <h3 className="text-base font-medium text-ink">
                {job.title}
                <span className="font-normal text-soft">, {job.company}</span>
              </h3>
              <p className="mt-1 text-[13px] text-muted">
                {job.location} · {job.type}
              </p>

              <ul className="mt-4 flex flex-col gap-2">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="grid grid-cols-[16px_1fr] text-[15px] leading-6 text-soft">
                    <span aria-hidden className="text-muted">–</span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        );
      })}
    </ol>
  </Section>
);

export default Experience;
