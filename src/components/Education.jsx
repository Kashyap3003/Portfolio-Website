import { LuAward, LuTrophy, LuCode, LuArrowUpRight } from 'react-icons/lu';
import { education, achievements } from '../data/resumeData';
import Section from './SectionTitle';

const ICONS = { award: LuAward, trophy: LuTrophy, code: LuCode };

const Education = () => (
  <Section id="education" title="Education and achievements">
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="panel flex flex-col p-6">
        <h3 className="display text-[24px] leading-tight text-ink">{education.degree}</h3>
        <p className="mt-1 text-[15px] text-soft">{education.school}</p>
        <p className="mb-6 mt-1 text-[13px] text-muted">{education.location}</p>

        <dl className="mt-auto grid grid-cols-2 gap-4 border-t border-hairline pt-4">
          <div>
            <dt className="text-[13px] text-muted">Graduated</dt>
            <dd className="mt-1 font-mono text-sm tabular-nums text-ink">{education.graduation}</dd>
          </div>
          <div>
            <dt className="text-[13px] text-muted">CPI</dt>
            <dd className="mt-1 font-mono text-sm tabular-nums text-ink">{education.cpi}</dd>
          </div>
        </dl>
      </div>

      <ul className="panel flex flex-col p-2">
        {achievements.map(({ icon, title, detail, link }) => {
          const Icon = ICONS[icon] || LuAward;
          const body = (
            <>
              <Icon size={16} className="mt-[2px] shrink-0 text-muted" />
              <div className="min-w-0 flex-1">
                <p className="text-[15px] text-ink">{title}</p>
                <p className="mt-1 text-[13px] text-muted">{detail}</p>
              </div>
              {link && <LuArrowUpRight size={16} className="shrink-0 text-muted" />}
            </>
          );
          const row = 'flex items-start gap-3 rounded-lg p-4';
          return (
            <li key={title}>
              {link ? (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${row} transition-colors duration-150 hover:bg-raised`}
                >
                  {body}
                </a>
              ) : (
                <div className={row}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  </Section>
);

export default Education;
