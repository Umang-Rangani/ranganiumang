import { motion } from "framer-motion";
import { ArrowLeft, Home, Search } from "lucide-react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section
      className="relative flex min-h-[calc(100vh-80px)] items-center justify-center overflow-hidden px-5 py-16"
      style={{
        background: "var(--bg)",
        color: "var(--text)",
      }}
    >
      {/* Background Glow */}
      <motion.div
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px]"
        style={{ background: "var(--accent)" }}
      />

      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
        {/* Animated 404 */}
        <div className="relative mb-6 flex items-center justify-center">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="select-none text-[120px] font-black leading-none tracking-tighter sm:text-[180px] md:text-[230px]"
            style={{
              color: "var(--accent)",
              textShadow:
                "0 0 70px color-mix(in srgb, var(--accent) 35%, transparent)",
            }}
          >
            404
          </motion.h1>

          <motion.div
            animate={{ y: [0, -18, 0], rotate: [0, 8, -8, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-[15%] top-0 hidden rounded-2xl border p-4 sm:block"
            style={{
              background: "var(--surface)",
              borderColor: "var(--accent)",
              color: "var(--accent)",
            }}
          >
            <Search size={30} />
          </motion.div>
        </div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
        >
          <p
            className="mb-3 text-sm font-bold uppercase tracking-[0.35em]"
            style={{ color: "var(--accent)" }}
          >
            Page Not Found
          </p>

          <h2 className="mb-4 text-3xl font-bold sm:text-4xl md:text-5xl">
            Oops! Lost in Space?
          </h2>

          <p
            className="mx-auto max-w-lg text-base leading-7 sm:text-lg"
            style={{ color: "var(--muted)" }}
          >
            The page you're looking for doesn't exist or may have been moved.
            Let's get you back on the right path.
          </p>
        </motion.div>

        {/* Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            to="/"
            className="group inline-flex items-center gap-2 rounded-xl px-6 py-3.5 font-semibold transition duration-300 hover:-translate-y-1"
            style={{
              background: "var(--accent)",
              color: "#ffffff",
              boxShadow:
                "0 8px 30px color-mix(in srgb, var(--accent) 30%, transparent)",
            }}
          >
            <Home size={19} />
            Back to Home
            <ArrowLeft
              size={18}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-12 text-sm"
          style={{ color: "var(--muted)" }}
        >
          © {new Date().getFullYear()} Umang Rangani
        </motion.p>
      </div>
    </section>
  );
}

export default NotFound;
