import { motion } from "framer-motion";
import {
  UserRound,
  Code2,
  Lightbulb,
  Rocket,
  GraduationCap,
  Target,
  CalendarDays,
  BookOpen,
} from "lucide-react";

const education = [
  {
    period: "March 2019",
    degree: "S.S.C.",
    institute: "SARVODAY VIDHYAMANDIR, AHMEDABAD",
    type: "School Education",
  },
  {
    period: "May 2021",
    degree: "H.S.C.",
    institute: "GAYTRI VIDHYALAY, AHMEDABAD",
    type: "Higher Secondary Education",
  },
  {
    period: "August 2022 – June 2025",
    degree: "B.Tech – Computer Engineering",
    institute: "SILVER OAK UNIVERSITY, AHMEDABAD",
    type: "Bachelor's Degree",
  },
];

const highlights = [
  {
    icon: Code2,
    title: "Full Stack Development",
    description:
      "Building modern and responsive web applications using frontend and backend technologies.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "Enjoy solving real-world problems and turning ideas into practical digital solutions.",
  },
  {
    icon: Rocket,
    title: "Continuous Learning",
    description:
      "Always exploring new technologies and improving development skills.",
  },
];

function About() {
  return (
    <section
      className="min-h-screen px-6 py-20"
      style={{ background: "var(--bg)", color: "var(--text)" }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Page Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <div
            className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl"
            style={{
              background: "var(--surface)",
              color: "var(--accent)",
            }}
          >
            <UserRound size={28} />
          </div>

          <p
            className="mb-3 text-sm font-semibold uppercase tracking-[0.25em]"
            style={{ color: "var(--accent)" }}
          >
            Get To Know Me
          </p>

          <h1 className="text-4xl font-extrabold md:text-6xl">
            About <span style={{ color: "var(--accent)" }}>Me.</span>
          </h1>

          <p
            className="mx-auto mt-5 max-w-2xl leading-8"
            style={{ color: "var(--muted)" }}
          >
            A little introduction about who I am, my academic background and
            what drives me as a developer.
          </p>
        </motion.div>

        {/* Introduction */}
        <div className="grid items-center gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p
              className="mb-3 text-sm font-semibold uppercase tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              Who I Am
            </p>

            <h2 className="mb-6 text-3xl font-bold md:text-4xl">
              I'm Umang Rangani
            </h2>

            <h3
              className="mb-5 text-xl font-semibold"
              style={{ color: "var(--accent)" }}
            >
              Full Stack Developer
            </h3>

            <p className="mb-5 leading-8" style={{ color: "var(--muted)" }}>
              I'm a passionate developer who enjoys creating modern web
              applications and exploring new technologies. I love transforming
              ideas into functional, user-friendly digital experiences.
            </p>

            <p className="leading-8" style={{ color: "var(--muted)" }}>
              My development journey is focused on learning, building real-world
              projects, improving problem-solving abilities and understanding
              how complete applications work from frontend to backend.
            </p>

            <div className="mt-9 grid grid-cols-2 gap-4">
              <div
                className="rounded-2xl border p-5"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--surface)",
                }}
              >
                <GraduationCap size={26} style={{ color: "var(--accent)" }} />
                <h4 className="mt-3 font-bold">Education</h4>
                <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
                  B.Tech Computer Engineering
                </p>
              </div>

              <div
                className="rounded-2xl border p-5"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--surface)",
                }}
              >
                <Target size={26} style={{ color: "var(--accent)" }} />
                <h4 className="mt-3 font-bold">Focus</h4>
                <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
                  Building Digital Solutions
                </p>
              </div>
            </div>
          </motion.div>

          {/* Developer Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-5"
          >
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.15,
                  }}
                  className="flex gap-5 rounded-2xl border p-6 transition duration-300 hover:-translate-y-1"
                  style={{
                    background: "var(--surface)",
                    borderColor: "var(--surface)",
                  }}
                >
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      background: "var(--bg)",
                      color: "var(--accent)",
                    }}
                  >
                    <Icon size={23} />
                  </div>

                  <div>
                    <h3 className="mb-2 text-lg font-bold">{item.title}</h3>

                    <p
                      className="text-sm leading-7"
                      style={{ color: "var(--muted)" }}
                    >
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Education Section */}
        <div className="mt-28">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14 text-center"
          >
            <div
              className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl"
              style={{
                background: "var(--surface)",
                color: "var(--accent)",
              }}
            >
              <GraduationCap size={28} />
            </div>

            <p
              className="mb-3 text-sm font-semibold uppercase tracking-[0.25em]"
              style={{ color: "var(--accent)" }}
            >
              Academic Background
            </p>

            <h2 className="text-3xl font-extrabold md:text-5xl">
              My <span style={{ color: "var(--accent)" }}>Education.</span>
            </h2>

            <p
              className="mx-auto mt-5 max-w-xl leading-8"
              style={{ color: "var(--muted)" }}
            >
              My academic journey and the institutions that have contributed to
              my learning and growth.
            </p>
          </motion.div>

          <div className="relative mx-auto max-w-3xl">
            {/* Timeline Line */}
            <div
              className="absolute bottom-10 left-[19px] top-8 w-px md:left-[23px]"
              style={{ background: "var(--accent)", opacity: 0.4 }}
            />

            <div className="space-y-8">
              {education.map((item, index) => (
                <motion.div
                  key={item.degree}
                  initial={{ opacity: 0, x: -25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                  className="relative flex gap-5 md:gap-8"
                >
                  {/* Timeline Icon */}
                  <div
                    className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 md:h-12 md:w-12"
                    style={{
                      background: "var(--bg)",
                      borderColor: "var(--accent)",
                      color: "var(--accent)",
                    }}
                  >
                    <BookOpen size={19} />
                  </div>

                  {/* Education Card */}
                  <div
                    className="mb-2 w-full rounded-2xl border p-6 transition duration-300 hover:-translate-y-1"
                    style={{
                      background: "var(--surface)",
                      borderColor: "var(--surface)",
                    }}
                  >
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <span
                        className="inline-flex items-center gap-2 text-sm font-semibold"
                        style={{ color: "var(--accent)" }}
                      >
                        <CalendarDays size={16} />
                        {item.period}
                      </span>

                      <span
                        className="rounded-full px-3 py-1 text-xs font-medium"
                        style={{
                          background: "var(--bg)",
                          color: "var(--muted)",
                        }}
                      >
                        {item.type}
                      </span>
                    </div>

                    <h3 className="mb-2 text-xl font-bold md:text-2xl">
                      {item.degree}
                    </h3>

                    <p
                      className="text-sm font-medium leading-7"
                      style={{ color: "var(--muted)" }}
                    >
                      {item.institute}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
