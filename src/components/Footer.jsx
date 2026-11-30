import { LuGithub, LuLinkedin, LuMail, LuArrowUp } from 'react-icons/lu';
import { personal } from '../data/resumeData';

const LINKS = [
  { href: personal.github,            Icon: LuGithub,   label: 'GitHub',   external: true },
  { href: personal.linkedin,          Icon: LuLinkedin, label: 'LinkedIn', external: true },
  { href: `mailto:${personal.email}`, Icon: LuMail,     label: 'Email' },
];

const Footer = () => (
  <footer className="border-t border-hairline">
    <div className="container-page flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-[13px] leading-5 text-muted">
        <span className="font-mono text-xs">© {new Date().getFullYear()} {personal.name}</span>
        <span aria-hidden className="mx-2">·</span>
        If you scrolled this far, the work queue has assigned you to{' '}
        <a
          href={`mailto:${personal.email}`}
          className="text-soft underline decoration-hairline underline-offset-4 transition-colors duration-150 hover:text-ink hover:decoration-current"
        >
          email me
        </a>
      </p>

      <div className="flex items-center gap-1">
        {LINKS.map(({ href, Icon, label, external }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="icon-btn"
          >
            <Icon size={16} />
          </a>
        ))}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="icon-btn"
        >
          <LuArrowUp size={16} />
        </button>
      </div>
    </div>
  </footer>
);

export default Footer;
