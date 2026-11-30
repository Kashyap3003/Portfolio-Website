import { LuMapPin, LuDownload } from 'react-icons/lu';
import { aboutParagraphs, personal } from '../data/resumeData';
import Section from './SectionTitle';

const EXPERTISE = [
  {
    title: 'Full stack engineering',
    description:
      'End-to-end web applications with .NET Core, Angular and REST APIs, from workflow UIs to production APIs, SQL Server and Dockerized deployments.',
    tags: ['.NET Core', 'Angular', 'REST APIs', 'SQL Server', 'Docker'],
  },
  {
    title: 'Workflow systems',
    description:
      'Schema-driven forms, multi-tenant case management and rule-based work queues that adapt UI and process behavior to workflow state.',
    tags: ['Workflow engine', 'Multi-tenant', 'Dynamic forms', 'Work queues'],
  },
  {
    title: 'Cloud and integrations',
    description:
      'Event-driven Azure systems with Service Bus and Functions, plus config-driven ETL pipelines deployed across dozens of live locations.',
    tags: ['Microsoft Azure', 'Azure Service Bus', 'Azure Functions', 'ETL'],
  },
];

const About = () => (
  <Section id="about" title="About">
    <div className="grid gap-8 md:grid-cols-[1fr_240px] md:gap-12">
      <div className="flex flex-col gap-4">
        {aboutParagraphs.map((text, i) => (
          <p key={i} className={i === 0 ? 'text-lg leading-8 text-ink' : 'text-[15px] leading-7 text-soft'}>
            {text}
          </p>
        ))}
      </div>

      <div className="panel flex flex-col gap-4 self-start p-5">
        <img
          src={personal.avatar}
          alt={`Portrait of ${personal.name}, ${personal.role}`}
          width="64"
          height="64"
          loading="lazy"
          decoding="async"
          className="h-16 w-16 rounded-xl object-cover"
        />
        <div>
          <p className="text-base font-medium text-ink">{personal.name}</p>
          <p className="mt-1 text-sm text-soft">{personal.role}</p>
          <p className="mt-2 flex items-center gap-2 text-[13px] text-muted">
            <LuMapPin size={16} />
            {personal.location}
          </p>
        </div>
        <a href={personal.resumeFile} download className="link inline-flex items-center gap-2 text-sm">
          <LuDownload size={16} />
          Download CV
        </a>
      </div>
    </div>

    <dl className="mt-12 border-t border-hairline">
      {EXPERTISE.map(({ title, description, tags }) => (
        <div
          key={title}
          className="grid gap-2 border-b border-hairline py-6 md:grid-cols-[240px_1fr] md:gap-12"
        >
          <dt className="text-base font-medium text-ink">{title}</dt>
          <dd>
            <p className="text-[15px] leading-6 text-soft">{description}</p>
            <p className="mt-3 font-mono text-xs leading-5 text-muted">{tags.join('  ·  ')}</p>
          </dd>
        </div>
      ))}
    </dl>
  </Section>
);

export default About;
