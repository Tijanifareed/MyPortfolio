import { motion } from "framer-motion";
import { FiArrowUpRight, FiDownload } from "react-icons/fi";
import profilePic from "../assets/FareedTijani.jpg";
import { HERO_CONTENT } from "../constants";

const ease = [0.22, 1, 0.36, 1];

const reveal = (delay = 0) => ({
  hidden: { y: 24, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, delay, ease },
  },
});

const Hero = () => {
  return (
    <section className="border-b border-zinc-800/70 py-16 sm:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.div
            variants={reveal(0)}
            initial="hidden"
            animate="visible"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3.5 py-1 text-xs text-zinc-300"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Lagos, Nigeria · Open to remote & relocation
          </motion.div>

          <motion.h1
            variants={reveal(0.08)}
            initial="hidden"
            animate="visible"
            className="font-display text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Fareed Tijani
          </motion.h1>

          <motion.p
            variants={reveal(0.16)}
            initial="hidden"
            animate="visible"
            className="mt-4 bg-gradient-to-r from-violet-400 via-fuchsia-300 to-cyan-300 bg-clip-text text-xl font-medium tracking-tight text-transparent sm:text-2xl"
          >
            Software Engineer · Full-Stack, Backend & Applied AI
          </motion.p>

          <motion.p
            variants={reveal(0.24)}
            initial="hidden"
            animate="visible"
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {HERO_CONTENT}
          </motion.p>

          <motion.div
            variants={reveal(0.32)}
            initial="hidden"
            animate="visible"
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              View Projects <FiArrowUpRight className="text-base" />
            </a>
            <a
              href="/fareedcv.pdf"
              download="Fareed_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-900"
            >
              <FiDownload className="text-sm text-violet-400" />
              Download Resume
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-sm">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-violet-600/25 via-transparent to-cyan-500/20 blur-xl" />
            <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/80 p-2">
              <img
                src={profilePic}
                alt="Fareed Tijani"
                className="h-[400px] w-full rounded-xl object-cover sm:h-[440px]"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
