import { motion } from "framer-motion";
import { EXPERIENCES } from "../constants";

const ease = [0.22, 1, 0.36, 1];

const Experience = () => {
  return (
    <section id="experience" className="border-b border-zinc-800/70 py-20 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease }}
        className="mb-14"
      >
        <p className="font-mono-code text-xs uppercase tracking-widest text-violet-400">
          03 / Career
        </p>
        <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Experience
        </h2>
      </motion.div>

      <div className="relative space-y-10 before:absolute before:bottom-2 before:left-2.5 before:top-2 before:w-px before:bg-zinc-800 md:before:left-[220px]">
        {EXPERIENCES.map((experience, index) => (
          <motion.div
            key={`${experience.company}-${index}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.05, ease }}
            className="relative grid gap-4 pl-9 md:grid-cols-[200px_1fr] md:gap-10 md:pl-0"
          >
            {/* Timeline dot */}
            <span className="absolute left-1 top-1.5 h-3 w-3 rounded-full border-2 border-violet-400 bg-zinc-950 md:left-[214.5px]" />

            <div className="md:pr-6 md:text-right">
              <span className="font-mono-code inline-block rounded-md border border-zinc-800 bg-zinc-900/70 px-2.5 py-1 text-xs text-zinc-400">
                {experience.year}
              </span>
            </div>

            <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/30 p-6 transition-colors hover:border-zinc-700/90 hover:bg-zinc-900/50">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-white">
                  {experience.role}
                </h3>
                <span className="text-sm font-medium text-violet-300">
                  {experience.company}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {experience.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {experience.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="rounded-md border border-zinc-800 bg-zinc-950/80 px-2.5 py-0.5 text-xs font-medium text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
