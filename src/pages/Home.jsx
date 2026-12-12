import { motion } from "framer-motion";
import { ArrowUpRight, Download, Code2 } from "lucide-react";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import profileImage from "../assets/profile.png";

function Home() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-73px)] items-center overflow-hidden px-6 py-16"
    >
      {/* Background Glow */}
      <div
        className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full opacity-20 blur-[120px]"
        style={{ background: "var(--accent)" }}
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 md:grid-cols-2">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div
            className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm"
            style={{
              borderColor: "var(--accent)",
              color: "var(--accent)",
            }}
          >
            <Code2 size={16} />
            Available for Opportunities
          </div>

          <p
            className="mb-3 text-lg font-medium"
            style={{ color: "var(--muted)" }}
          >
            Hello, I'm
          </p>

          <h1 className="text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">
            Umang
            <br />
            <span style={{ color: "var(--accent)" }}>Rangani.</span>
          </h1>

          <h2 className="mt-6 text-xl font-semibold md:text-2xl">
            Full Stack Developer
          </h2>

          <p
            className="mt-5 max-w-lg text-base leading-8"
            style={{ color: "var(--muted)" }}
          >
            I build modern web applications, scalable systems and meaningful
            digital experiences using modern technologies.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-white transition hover:scale-105"
              style={{ background: "var(--accent)" }}
            >
              View Projects
              <ArrowUpRight size={18} />
            </Link>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 font-semibold transition"
              style={{ color: "var(--text)" }}
            >
              Download Resume
              <Download size={18} />
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-9 flex items-center gap-5">
            <Link
              to="http://github.com/Umang-Rangani"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="transition"
              style={{ color: "var(--text)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--accent)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text)")
              }
            >
              <FaGithub size={23} />
            </Link>

            <Link
              to="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="transition"
              style={{ color: "var(--text)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--accent)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text)")
              }
            >
              <FaLinkedin size={23} />
            </Link>
          </div>
        </motion.div>

        {/* Right Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div
            className="absolute -inset-4 rounded-[40px] opacity-20 blur-2xl"
            style={{ background: "var(--accent)" }}
          />

          <div
            className="relative overflow-hidden rounded-4xl border"
            style={{ borderColor: "var(--accent)" }}
          >
            <img
              src={profileImage}
              alt="Umang Rangani - Full Stack Developer"
              className="h-120 w-full object-cover object-top md:h-140"
            />
          </div>

          {/* Floating Card */}
          <div
            className="absolute -bottom-5 -left-5 rounded-2xl border border-white/10 px-5 py-4 shadow-xl"
            style={{ background: "var(--surface)" }}
          >
            <p className="text-sm font-semibold">
              Building Digital Experiences
            </p>

            <p className="mt-1 text-xs" style={{ color: "var(--muted)" }}>
              Code • Create • Innovate
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Home;
