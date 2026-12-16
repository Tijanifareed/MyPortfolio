import { motion } from "framer-motion";
import aboutImg from "../assets/about.jpg";
import { ABOUT_HIGHLIGHTS, ABOUT_PARAGRAPHS } from "../constants";

const ease = [0.22, 1, 0.36, 1];

const About = () => {
  return (
    <section id="about" className="border-b border-zinc-800/70 py-20 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease }}
        className="mb-14"
      >
        <p className="font-mono-code text-xs uppercase tracking-widest text-violet-400">
          01 / Background
        </p>
        <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          About Me
        </h2>
      </motion.div>

      <div className="grid items-center gap-12 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease }}
          className="lg:col-span-5"
        >
          <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60 p-2">
            <img
              src={aboutImg}
              alt="Fareed Tijani"
              className="h-[380px] w-full rounded-xl object-cover sm:h-[420px]"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1, ease }}
          className="lg:col-span-7"
        >
          <div className="space-y-4 text-base leading-relaxed text-zinc-300">
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 grid gap-4 border-t border-zinc-800/80 pt-8 sm:grid-cols-3">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-4"
              >
                <p className="font-display text-2xl font-bold text-white">
                  {item.value}
                </p>
                <p className="mt-1 text-xs leading-snug text-zinc-400">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
