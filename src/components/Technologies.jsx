import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  RiReactjsLine,
  RiFlutterFill,
  RiJavaFill,
} from "react-icons/ri";
import { FaNodeJs, FaGitAlt, FaGithub } from "react-icons/fa";
import { GrMysql } from "react-icons/gr";
import { IoLogoPython } from "react-icons/io5";
import { BiLogoSpringBoot } from "react-icons/bi";
import {
  SiTypescript,
  SiDjango,
  SiPostgresql,
  SiRedis,
  SiSupabase,
  SiNextdotjs,
  SiTailwindcss,
  SiFastapi,
  SiDocker,
  SiMongodb,
  SiFirebase,
  SiFlask,
  SiVite,
  SiTensorflow,
  SiFlydotio,
  SiVercel,
  SiCloudflare,
  SiPytest,
  SiJest,
  SiPostman,
  SiSwagger,
  SiSpringsecurity,
  SiHibernate,
  SiJunit5,
  SiJsonwebtokens,
} from "react-icons/si";
import { TbBroadcast } from "react-icons/tb";

const STACK_ITEMS = [
  // Frontend & Mobile
  { name: "React", category: "Frontend & Mobile", icon: RiReactjsLine, color: "text-cyan-400" },
  { name: "Next.js", category: "Frontend & Mobile", icon: SiNextdotjs, color: "text-white" },
  { name: "TypeScript", category: "Frontend & Mobile", icon: SiTypescript, color: "text-sky-400" },
  { name: "Tailwind CSS", category: "Frontend & Mobile", icon: SiTailwindcss, color: "text-cyan-300" },
  { name: "Flutter", category: "Frontend & Mobile", icon: RiFlutterFill, color: "text-sky-400" },
  { name: "Vite", category: "Frontend & Mobile", icon: SiVite, color: "text-violet-400" },

  // Backend & APIs
  { name: "Java 21", category: "Backend & APIs", icon: RiJavaFill, color: "text-orange-400" },
  { name: "Spring Boot", category: "Backend & APIs", icon: BiLogoSpringBoot, color: "text-lime-400" },
  { name: "Python", category: "Backend & APIs", icon: IoLogoPython, color: "text-yellow-300" },
  { name: "FastAPI", category: "Backend & APIs", icon: SiFastapi, color: "text-teal-400" },
  { name: "Django", category: "Backend & APIs", icon: SiDjango, color: "text-emerald-400" },
  { name: "Node.js", category: "Backend & APIs", icon: FaNodeJs, color: "text-green-400" },
  { name: "Flask", category: "Backend & APIs", icon: SiFlask, color: "text-zinc-200" },

  // Data & Storage
  { name: "PostgreSQL", category: "Data & Storage", icon: SiPostgresql, color: "text-sky-400" },
  { name: "Hibernate / JPA", category: "Data & Storage", icon: SiHibernate, color: "text-amber-400" },
  { name: "Redis", category: "Data & Storage", icon: SiRedis, color: "text-red-400" },
  { name: "MySQL", category: "Data & Storage", icon: GrMysql, color: "text-cyan-400" },
  { name: "MongoDB", category: "Data & Storage", icon: SiMongodb, color: "text-green-400" },
  { name: "Supabase", category: "Data & Storage", icon: SiSupabase, color: "text-emerald-400" },
  { name: "Firebase", category: "Data & Storage", icon: SiFirebase, color: "text-amber-400" },

  // Security & Real-Time
  { name: "Spring Security", category: "Security & Real-Time", icon: SiSpringsecurity, color: "text-green-400" },
  { name: "JWT", category: "Security & Real-Time", icon: SiJsonwebtokens, color: "text-pink-400" },
  { name: "SSE Streams", category: "Security & Real-Time", icon: TbBroadcast, color: "text-cyan-400" },
  { name: "OpenAPI / Swagger", category: "Security & Real-Time", icon: SiSwagger, color: "text-emerald-400" },
  { name: "TensorFlow", category: "Security & Real-Time", icon: SiTensorflow, color: "text-orange-400" },

  // Cloud & Testing
  { name: "Docker", category: "Cloud & Testing", icon: SiDocker, color: "text-sky-400" },
  { name: "Fly.io", category: "Cloud & Testing", icon: SiFlydotio, color: "text-violet-400" },
  { name: "Vercel", category: "Cloud & Testing", icon: SiVercel, color: "text-white" },
  { name: "Cloudflare", category: "Cloud & Testing", icon: SiCloudflare, color: "text-orange-400" },
  { name: "JUnit 5", category: "Cloud & Testing", icon: SiJunit5, color: "text-emerald-400" },
  { name: "Pytest", category: "Cloud & Testing", icon: SiPytest, color: "text-sky-400" },
  { name: "Jest", category: "Cloud & Testing", icon: SiJest, color: "text-rose-400" },
  { name: "Postman", category: "Cloud & Testing", icon: SiPostman, color: "text-orange-400" },
  { name: "Git", category: "Cloud & Testing", icon: FaGitAlt, color: "text-orange-500" },
  { name: "GitHub", category: "Cloud & Testing", icon: FaGithub, color: "text-white" },
];

const CATEGORIES = [
  "All",
  "Frontend & Mobile",
  "Backend & APIs",
  "Data & Storage",
  "Security & Real-Time",
  "Cloud & Testing",
];

const ease = [0.22, 1, 0.36, 1];

const Technologies = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? STACK_ITEMS
      : STACK_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="stack" className="border-b border-zinc-800/70 py-20 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease }}
        className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
      >
        <div>
          <p className="font-mono-code text-xs uppercase tracking-widest text-violet-400">
            02 / Tech Stack
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Tools & Technologies
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="stackTab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-zinc-700 bg-zinc-800/90"
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        layout
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.name}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25, ease }}
                className="group flex items-center gap-3 rounded-xl border border-zinc-800/80 bg-zinc-900/40 px-4 py-3 transition-colors hover:border-zinc-700 hover:bg-zinc-900/80"
              >
                <Icon
                  className={`text-2xl shrink-0 transition-transform duration-200 group-hover:scale-110 ${item.color}`}
                />
                <span className="truncate text-sm font-medium text-zinc-200">
                  {item.name}
                </span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default Technologies;
