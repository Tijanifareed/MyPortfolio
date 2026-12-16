import { motion, useScroll, useSpring } from "framer-motion";
import Navbar from "./components/NavBar";
import Hero from "./components/Hero";
import About from "./components/About";
import Technologies from "./components/Technologies";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { useVisitorTracking } from "./hooks/useVisitorTracking";
import VisitorDashboard from "./pages/VisitorDashboard";

const App = () => {
  useVisitorTracking();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (window.location.pathname === "/dashboard") {
    return <VisitorDashboard />;
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-zinc-950 text-zinc-200 antialiased selection:bg-violet-500/30 selection:text-violet-100">
      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-violet-500 via-fuchsia-400 to-cyan-400"
      />

      {/* Ambient architectural background with visible purple aura */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 [background:radial-gradient(125%_125%_at_50%_10%,#09090b_42%,rgba(102,51,238,0.32)_100%)]" />
        <div className="absolute inset-0 bg-grid-pattern opacity-45" />
        <div className="absolute -top-40 left-1/2 h-[540px] w-[900px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[520px] rounded-full bg-purple-600/15 blur-[120px]" />
      </div>

      <Navbar />

      <main className="mx-auto max-w-6xl px-6 sm:px-8">
        <Hero />
        <About />
        <Technologies />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </div>
  );
};

export default App;
