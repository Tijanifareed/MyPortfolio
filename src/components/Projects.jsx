import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiExternalLink, FiFileText, FiGithub, FiX } from "react-icons/fi";
import { PROJECTS } from "../constants";

const ease = [0.22, 1, 0.36, 1];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const [featuredProject, ...otherProjects] = PROJECTS;

  return (
    <section id="projects" className="border-b border-zinc-800/70 py-20 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease }}
        className="mb-14"
      >
        <p className="font-mono-code text-xs uppercase tracking-widest text-violet-400">
          04 / Selected Work
        </p>
        <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Key Projects
        </h2>
      </motion.div>

      {/* Featured Project Spotlight */}
      {featuredProject && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease }}
          className="mb-12 overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900/90 via-zinc-900/60 to-violet-950/25 p-6 sm:p-8"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Visual App Preview Frame */}
            <div className="lg:col-span-5">
              {featuredProject.image ? (
                <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
                  <img
                    src={featuredProject.image}
                    alt={featuredProject.title}
                    className="h-64 w-full object-cover"
                  />
                </div>
              ) : (
                <div className="overflow-hidden rounded-xl border border-violet-500/25 bg-zinc-950 shadow-xl shadow-violet-950/20">
                  {/* Browser chrome */}
                  <div className="flex items-center justify-between border-b border-zinc-800/90 bg-zinc-900/80 px-3.5 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                    </div>
                    <span className="font-mono-code rounded bg-zinc-950 px-2.5 py-0.5 text-[10px] text-zinc-400 border border-zinc-800">
                      lpg-frontend.fly.dev
                    </span>
                    <span className="h-2 w-2 rounded-full bg-emerald-400" title="Live" />
                  </div>

                  {/* Mini Operations UI Mockup */}
                  <div className="space-y-3 p-4">
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="rounded-lg border border-zinc-800/90 bg-zinc-900/50 p-3">
                        <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                          Plant Stock
                        </p>
                        <p className="font-display mt-1 text-lg font-bold text-white">
                          18,450 <span className="text-xs font-normal text-cyan-300">kg</span>
                        </p>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                          <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
                        </div>
                      </div>
                      <div className="rounded-lg border border-zinc-800/90 bg-zinc-900/50 p-3">
                        <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                          Daily Revenue
                        </p>
                        <p className="font-display mt-1 text-lg font-bold text-white">
                          ₦4.28M
                        </p>
                        <p className="mt-1.5 text-[10px] text-emerald-400">
                          ● SSE Synced Live
                        </p>
                      </div>
                    </div>

                    <div className="rounded-lg border border-zinc-800/90 bg-zinc-900/40 p-3">
                      <div className="mb-2 flex items-center justify-between text-[10px] text-zinc-400">
                        <span className="font-medium text-zinc-300">Keke Fleet Dispatch</span>
                        <span>3 Active Trips</span>
                      </div>
                      <div className="space-y-1.5 text-[11px]">
                        <div className="flex items-center justify-between rounded bg-zinc-950/80 px-2.5 py-1.5">
                          <span className="text-zinc-300">Keke #04 · Ikeja Outlet</span>
                          <span className="font-mono-code text-[10px] text-amber-300">IN_TRANSIT</span>
                        </div>
                        <div className="flex items-center justify-between rounded bg-zinc-950/80 px-2.5 py-1.5">
                          <span className="text-zinc-300">Keke #02 · Yaba Retail</span>
                          <span className="font-mono-code text-[10px] text-emerald-400">DELIVERED</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <span className="font-mono-code inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 text-[11px] font-medium text-violet-300">
                Featured Project
              </span>

              <h3 className="font-display mt-3 text-2xl font-bold text-white">
                {featuredProject.title}
              </h3>

              {featuredProject.tagline && (
                <p className="mt-1 text-xs italic text-cyan-300/90">
                  &ldquo;{featuredProject.tagline}&rdquo;
                </p>
              )}

              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {featuredProject.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                {featuredProject.liveDemo && (
                  <a
                    href={featuredProject.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
                  >
                    Live Demo <FiExternalLink />
                  </a>
                )}
                {featuredProject.swaggerUrl && (
                  <a
                    href={featuredProject.swaggerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-300 transition hover:border-emerald-400/70 hover:bg-emerald-500/20"
                  >
                    Swagger API Docs <FiExternalLink />
                  </a>
                )}
                {featuredProject.caseStudy && (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(featuredProject)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-200 transition hover:border-violet-500/60 hover:text-white"
                  >
                    <FiFileText /> Read Case Study
                  </button>
                )}
              </div>

              {featuredProject.demoNote && (
                <p className="mt-3 text-xs text-zinc-400">
                  <span className="font-medium text-cyan-300">Demo Access:</span>{" "}
                  {featuredProject.demoNote}
                </p>
              )}

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-800/80 pt-4">
                {featuredProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-zinc-800 bg-zinc-950/80 px-2.5 py-0.5 text-xs text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Remaining Projects Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {otherProjects.map((project, index) => {
          const isLiveUrl =
            project.github && !project.github.includes("github.com");

          return (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (index % 2) * 0.08, ease }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/30 transition-colors hover:border-zinc-700 hover:bg-zinc-900/60"
            >
              {project.image && (
                <div className="h-48 overflow-hidden border-b border-zinc-800/80 bg-zinc-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {project.title}
                  </h3>
                  <div className="flex shrink-0 items-center gap-3 text-xs">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-violet-400 transition hover:text-violet-300"
                      >
                        {isLiveUrl ? (
                          <>
                            Live <FiExternalLink />
                          </>
                        ) : (
                          <>
                            Code <FiGithub />
                          </>
                        )}
                      </a>
                    )}
                    {project.postman && (
                      <a
                        href={project.postman}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-cyan-400 transition hover:text-cyan-300"
                      >
                        API <FiExternalLink />
                      </a>
                    )}
                  </div>
                </div>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="rounded-md border border-zinc-800 bg-zinc-950/80 px-2.5 py-0.5 text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && selectedProject.caseStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease }}
              className="relative max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-zinc-200 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-5 flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                  {selectedProject.tagline && (
                    <p className="mt-1 text-sm italic text-cyan-300">
                      &ldquo;{selectedProject.tagline}&rdquo;
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 transition hover:bg-zinc-900 hover:text-white"
                >
                  <FiX className="text-lg" />
                </button>
              </div>

              <div className="space-y-6 text-sm">
                <div>
                  <h4 className="mb-1.5 font-semibold text-violet-400">
                    Overview & Problem Solved
                  </h4>
                  <p className="leading-relaxed text-zinc-300">
                    {selectedProject.caseStudy.overview}
                  </p>
                </div>

                <div>
                  <h4 className="mb-2 font-semibold text-violet-400">
                    5 Role-Scoped Workspaces
                  </h4>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {selectedProject.caseStudy.roles.map((role) => (
                      <div
                        key={role.name}
                        className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-3.5"
                      >
                        <p className="font-medium text-white">{role.name}</p>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                          {role.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="mb-2 font-semibold text-violet-400">
                    Engineering Highlights
                  </h4>
                  <div className="space-y-2.5">
                    {selectedProject.caseStudy.highlights.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-3.5"
                      >
                        <p className="font-medium text-cyan-300">{item.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {selectedProject.groupedTechnologies && (
                  <div>
                    <h4 className="mb-2 font-semibold text-violet-400">
                      Full Tech Stack
                    </h4>
                    <div className="space-y-2 rounded-xl border border-zinc-800 bg-zinc-900/40 p-3.5">
                      {selectedProject.groupedTechnologies.map((group) => (
                        <div
                          key={group.category}
                          className="flex flex-wrap items-center gap-1.5"
                        >
                          <span className="font-mono-code mr-1 text-[11px] text-zinc-400">
                            {group.category}:
                          </span>
                          {group.items.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-zinc-800 bg-zinc-950 px-2 py-0.5 text-xs text-zinc-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedProject.caseStudy.demoAccounts && (
                  <div className="rounded-xl border border-violet-500/30 bg-violet-950/20 p-4">
                    <h4 className="mb-1 font-semibold text-white">
                      Public Demo Access (1-Click Login on Live Page)
                    </h4>
                    <p className="mb-3 text-xs text-zinc-400">
                      Shared password:{" "}
                      <code className="font-mono-code rounded bg-zinc-900 px-1.5 py-0.5 text-cyan-300">
                        {selectedProject.caseStudy.demoPassword}
                      </code>{" "}
                      (no sign-up needed)
                    </p>
                    <div className="grid gap-1.5 text-xs sm:grid-cols-2">
                      {selectedProject.caseStudy.demoAccounts.map((acc) => (
                        <div key={acc.email} className="text-zinc-300">
                          <span className="font-medium text-white">{acc.role}:</span>{" "}
                          <code className="font-mono-code text-violet-300">
                            {acc.email}
                          </code>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {(selectedProject.liveDemo || selectedProject.swaggerUrl) && (
                <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-zinc-800 pt-4">
                  {selectedProject.swaggerUrl && (
                    <a
                      href={selectedProject.swaggerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-300 transition hover:border-emerald-400/70 hover:bg-emerald-500/20"
                    >
                      Swagger API Docs <FiExternalLink />
                    </a>
                  )}
                  {selectedProject.liveDemo && (
                    <a
                      href={selectedProject.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
                    >
                      Open Live Demo <FiExternalLink />
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
