import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FiDownload } from "react-icons/fi";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const NavBar = () => {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 border-b border-zinc-800/60 bg-zinc-950/75 backdrop-blur-md"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
        <a
          href="#"
          className="font-display text-xl font-bold tracking-tight text-white transition hover:text-violet-400"
        >
          FT<span className="text-violet-400">.</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-zinc-400 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-3 text-lg text-zinc-400 sm:flex">
            <a
              href="https://www.linkedin.com/in/fareed-tijani-b693492b9/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="transition hover:text-white"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/Tijanifareed"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="transition hover:text-white"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.instagram.com/agent_freddie/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="transition hover:text-white"
            >
              <FaInstagram />
            </a>
            <a
              href="https://x.com/Agent_freddie4"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="transition hover:text-white"
            >
              <FaSquareXTwitter />
            </a>
          </div>

          <a
            href="/fareedcv.pdf"
            download="Fareed_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700/80 bg-zinc-900/90 px-3.5 py-1.5 text-xs font-medium text-zinc-100 transition hover:border-violet-500/60 hover:bg-zinc-800"
          >
            <FiDownload className="text-xs text-violet-400" />
            Resume
          </a>
        </div>
      </nav>
    </motion.header>
  );
};

export default NavBar;
