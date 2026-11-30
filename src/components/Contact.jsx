import { LuGithub, LuLinkedin, LuMail, LuPhone, LuMapPin, LuArrowUpRight } from 'react-icons/lu';
import { personal } from '../data/resumeData';
import Section from './SectionTitle';

const CONTACT_LINKS = [
  { Icon: LuMail,     label: 'Email',    value: personal.email,     href: `mailto:${personal.email}` },
  { Icon: LuPhone,    label: 'Phone',    value: personal.phone,     href: `tel:${personal.phone.replace(/\s/g, '')}` },
  { Icon: LuGithub,   label: 'GitHub',   value: '@Kashyap3003',     href: personal.github, external: true },
  { Icon: LuLinkedin, label: 'LinkedIn', value: 'kashyapajudiya',   href: personal.linkedin, external: true },
  { Icon: LuMapPin,   label: 'Location', value: personal.location,  href: null },
];

const Contact = () => (
  <Section id="contact" title="Contact">
    <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_320px] xl:gap-16">
      <div className="flex min-w-0 flex-col gap-6" style={{ containerType: 'inline-size' }}>
        <p className="max-w-md text-lg leading-8 text-soft">
          Whether you have a role, a question or just want to talk shop, email is the best way
          to reach me.
        </p>

        <a
          href={`mailto:${personal.email}`}
          className="group inline-flex w-fit items-center gap-3 text-ink"
        >
          <span
            className="display underline decoration-hairline decoration-1 underline-offset-8 transition-colors duration-150 group-hover:decoration-current"
            style={{ fontSize: 'min(2.5rem, calc((100cqi - 40px) / 14.5))', whiteSpace: 'nowrap', lineHeight: 1.15 }}
          >
            {personal.email}
          </span>
          <LuArrowUpRight size={20} className="shrink-0 text-muted" />
        </a>

        <p className="flex items-center gap-2 text-sm text-soft">
          <span className="now-dot" />
          Happy to talk about engineering roles, I reply within 24 hours
        </p>
      </div>

      <ul className="panel flex min-w-0 flex-col p-2">
        {CONTACT_LINKS.map(({ Icon, label, value, href, external }) => {
          const body = (
            <>
              <Icon size={16} className="shrink-0 text-muted" />
              <span className="w-20 shrink-0 text-[13px] text-muted">{label}</span>
              <span className="min-w-0 flex-1 truncate text-sm text-ink">{value}</span>
              {href && (
                <LuArrowUpRight
                  size={16}
                  className="shrink-0 text-muted opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                />
              )}
            </>
          );
          const row = 'group flex h-11 items-center gap-3 rounded-lg px-3';
          return (
            <li key={label}>
              {href ? (
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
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

export default Contact;
