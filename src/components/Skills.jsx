import { skillGroups } from '../data/resumeData';
import Section from './SectionTitle';

const Skills = () => (
  <Section id="skills" title="Skills" subtitle="What I use day to day, grouped by layer">
    <dl className="border-t border-hairline">
      {skillGroups.map(({ category, items }) => (
        <div
          key={category}
          className="grid gap-3 border-b border-hairline py-5 md:grid-cols-[240px_1fr] md:gap-12"
        >
          <dt className="flex items-baseline justify-between text-[15px] font-medium text-ink md:justify-start md:gap-3">
            {category}
            <span className="font-mono text-xs font-normal tabular-nums text-muted">{items.length}</span>
          </dt>
          <dd className="flex flex-wrap gap-2">
            {items.map((skill) => (
              <span
                key={skill}
                className="inline-flex h-7 items-center rounded-md border border-hairline bg-surface px-2 text-[13px] text-soft"
              >
                {skill}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  </Section>
);

export default Skills;
