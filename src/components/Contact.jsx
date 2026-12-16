import { useState } from "react";
import { motion } from "framer-motion";
import { FiCheck, FiCopy, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { CONTACT } from "../constants";

const ease = [0.22, 1, 0.36, 1];

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(CONTACT.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" className="py-20 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease }}
        className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-8 sm:p-10"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono-code text-xs uppercase tracking-widest text-violet-400">
              05 / Contact
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Let&apos;s build something solid.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-400">
              Open to full-time software engineering roles, backend/full-stack
              opportunities, and select product builds.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-5">
            <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/70 px-4 py-3">
              <a
                href={`mailto:${CONTACT.email}?subject=Opportunity%20for%20Fareed`}
                className="flex items-center gap-3 text-sm text-zinc-200 transition hover:text-white"
              >
                <FiMail className="text-violet-400" />
                <span className="truncate">{CONTACT.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-300 transition hover:border-zinc-700 hover:text-white"
              >
                {copied ? (
                  <>
                    <FiCheck className="text-emerald-400" /> Copied
                  </>
                ) : (
                  <>
                    <FiCopy /> Copy
                  </>
                )}
              </button>
            </div>

            <a
              href={`https://wa.me/${CONTACT.phoneNo.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/70 px-4 py-3 text-sm text-zinc-200 transition hover:border-zinc-700 hover:text-white"
            >
              <FiPhone className="text-cyan-400" />
              <span>{CONTACT.phoneNo}</span>
            </a>

            <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/70 px-4 py-3 text-sm text-zinc-400">
              <FiMapPin className="text-zinc-500" />
              <span>{CONTACT.address}</span>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="mt-10 flex flex-col items-center justify-between gap-2 text-xs text-zinc-500 sm:flex-row">
        <p>© {new Date().getFullYear()} Fareed Tijani. Built with React & Tailwind CSS.</p>
        <p className="font-mono-code">Lagos · Remote Worldwide</p>
      </div>
    </footer>
  );
};

export default Contact;
