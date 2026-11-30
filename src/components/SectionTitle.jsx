import Reveal from './Reveal';

// Section shell: title in a narrow left column, content on the right.
const Section = ({ id, title, subtitle, children }) => (
  <section id={id} className="border-t border-hairline py-20 sm:py-24">
    <div className="container-page grid gap-8 lg:grid-cols-[208px_1fr] lg:gap-16">
      <header className="lg:pt-1">
        <h2 className="display text-[36px] leading-[1.1] text-ink sm:text-[40px]">{title}</h2>
        {subtitle && <p className="mt-3 max-w-sm text-sm leading-5 text-muted">{subtitle}</p>}
      </header>
      <Reveal className="min-w-0">{children}</Reveal>
    </div>
  </section>
);

export default Section;
