import { motion } from 'framer-motion';
import { LuArrowDown, LuDownload } from 'react-icons/lu';
import { personal, stats, experience } from '../data/resumeData';
import SystemDiagram from './SystemDiagram';

const EASE = [0.22, 1, 0.36, 1];
const group = { hidden: {}, visible: { transition: { staggerChildren: 0.05 } } };
const rise = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

const Hero = () => {
  const current = experience[0];

  return (
    <section id="hero" className="flex min-h-[100svh] flex-col pt-16">
      <motion.div
        variants={group}
        initial="hidden"
        animate="visible"
        className="container-page flex w-full flex-1 flex-col justify-center gap-16 py-12 lg:py-16"
      >
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <motion.p variants={rise} className="flex items-center gap-2 text-sm text-soft">
              <span className="now-dot" />
              Open to conversations
            </motion.p>

            <motion.h1
              variants={rise}
              className="display mt-6 leading-[1] text-ink"
              style={{ fontSize: 'clamp(3.25rem, 6.5vw, 5.75rem)' }}
            >
              {personal.name}
            </motion.h1>

            <motion.p variants={rise} className="mt-5 max-w-[34rem] text-lg leading-7 text-soft">
              I build workflow engines, multi-tenant case management and event-driven
              Azure systems with .NET Core and Angular
            </motion.p>

            <motion.p variants={rise} className="mt-4 font-mono text-[13px] text-muted">
              {current.title} at {current.company.replace(' Pvt. Ltd.', '')},{' '}
              {personal.location.split(',')[0]}
            </motion.p>

            <motion.div variants={rise} className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn btn-primary">
                View projects <LuArrowDown size={16} />
              </a>
              <a href={personal.resumeFile} download className="btn btn-secondary">
                Download resume <LuDownload size={16} />
              </a>
            </motion.div>
          </div>

          <motion.div variants={rise}>
            <SystemDiagram />
          </motion.div>
        </div>

        <motion.dl
          variants={rise}
          className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-hairline pt-8 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end gap-2">
              <dt className="text-[13px] leading-5 text-muted">{s.label}</dt>
              <dd className="display text-[40px] leading-none tabular-nums text-ink">{s.value}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  );
};

export default Hero;
