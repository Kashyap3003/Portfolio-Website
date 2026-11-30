import { LuGithub, LuExternalLink, LuLock } from 'react-icons/lu';
import { projects } from '../data/resumeData';
import Section from './SectionTitle';

const SPECS = [
  { key: 'problem', label: 'Problem' },
  { key: 'solution', label: 'Solution' },
  { key: 'impact', label: 'Impact' },
];

const ProjectCard = ({ project }) => {
  const hasSource = project.github && project.github !== '#';

  return (
    <article className="panel grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
      <div className="flex flex-col gap-6">
        <div>
          <h3 className="display text-[28px] leading-tight text-ink">{project.title}</h3>
          <p className="mt-1 text-[15px] text-soft">{project.subtitle}</p>
          {project.context && <p className="mt-2 text-[13px] text-muted">{project.context}</p>}
        </div>

        {project.figure && (
          <div>
            <p className="display text-[64px] leading-none tabular-nums text-accent">
              {project.figure.value}
            </p>
            <p className="mt-2 text-[13px] text-muted">{project.figure.label}</p>
          </div>
        )}

        <p className="font-mono text-xs leading-5 text-muted">{project.tech.join('  ·  ')}</p>

        <div className="flex items-center gap-6">
          {hasSource ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex items-center gap-2 text-sm"
            >
              <LuGithub size={16} />
              Source on GitHub
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 text-sm text-muted">
              <LuLock size={16} />
              Company code, not public
            </span>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex items-center gap-2 text-sm"
            >
              <LuExternalLink size={16} />
              Live demo
            </a>
          )}
        </div>
      </div>

      <dl className="flex flex-col gap-6">
        {SPECS.map(({ key, label }) => (
          <div key={key}>
            <dt className="text-[13px] text-muted">{label}</dt>
            <dd className="mt-1 text-[15px] leading-6 text-soft">{project[key]}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
};

const Projects = () => (
  <Section
    id="projects"
    title="Projects"
    subtitle="The problem, what I built and what it changed"
  >
    <div className="flex flex-col gap-6">
      {projects.map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
    </div>
  </Section>
);

export default Projects;
