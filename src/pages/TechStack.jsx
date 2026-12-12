import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Database,
  Wrench,
  Layers,
  Sparkles,
} from "lucide-react";

const techCategories = [
  {
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    icon: Code2,
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "Vite",
    ],
  },
  {
    title: "Backend Development",
    description: "Developing APIs and server-side application logic.",
    icon: Server,
    technologies: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
    description: "Managing and working with application data.",
    icon: Database,
    technologies: ["MongoDB", "Mongoose"],
  },
  {
    title: "Tools & Technologies",
    description: "Tools used for development and project management.",
    icon: Wrench,
    technologies: ["Git", "GitHub", "Docker", "npm"],
  },
];

function TechStack() {
  return (
    <section
      className="min-h-screen px-6 py-20"
      style={{
        background: "var(--bg)",
        color: "var(--text)",
      }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div
            className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl"
            style={{
              background: "var(--surface)",
              color: "var(--accent)",
            }}
          >
            <Layers size={28} />
          </div>

          <p
            className="mb-3 text-sm font-semibold uppercase tracking-[0.25em]"
            style={{ color: "var(--accent)" }}
          >
            My Technical Skills
          </p>

          <h1 className="text-4xl font-extrabold md:text-6xl">
            Tech <span style={{ color: "var(--accent)" }}>Stack.</span>
          </h1>

          <p
            className="mx-auto mt-5 max-w-2xl leading-8"
            style={{ color: "var(--muted)" }}
          >
            Technologies and tools I use to build modern web applications,
            develop scalable systems and turn ideas into reality.
          </p>
        </motion.div>

        {/* Technology Categories */}
        <div className="grid gap-6 md:grid-cols-2">
          {techCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                className="group rounded-3xl border p-7 transition duration-300 hover:-translate-y-2"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--surface)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = "var(--accent)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = "var(--surface)")
                }
              >
                {/* Card Header */}
                <div className="mb-7 flex items-center gap-4">
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl"
                    style={{
                      background: "var(--bg)",
                      color: "var(--accent)",
                    }}
                  >
                    <Icon size={27} />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold">{category.title}</h2>

                    <p
                      className="mt-1 text-sm"
                      style={{ color: "var(--muted)" }}
                    >
                      {category.technologies.length} Technologies
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p
                  className="mb-6 text-sm leading-7"
                  style={{ color: "var(--muted)" }}
                >
                  {category.description}
                </p>

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-3">
                  {category.technologies.map((technology, techIndex) => (
                    <motion.span
                      key={technology}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.3,
                        delay: techIndex * 0.05,
                      }}
                      className="rounded-xl border px-4 py-2 text-sm font-semibold transition duration-300"
                      style={{
                        background: "var(--bg)",
                        borderColor: "var(--surface)",
                        color: "var(--text)",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "var(--accent)";
                        e.currentTarget.style.color = "var(--accent)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "var(--surface)";
                        e.currentTarget.style.color = "var(--text)";
                      }}
                    >
                      {technology}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 rounded-3xl border p-8 text-center"
          style={{
            background: "var(--surface)",
            borderColor: "var(--surface)",
          }}
        >
          <Sparkles
            size={30}
            className="mx-auto mb-4"
            style={{ color: "var(--accent)" }}
          />

          <h2 className="text-xl font-bold md:text-2xl">
            Always Learning, Always Building.
          </h2>

          <p
            className="mx-auto mt-3 max-w-xl text-sm leading-7"
            style={{ color: "var(--muted)" }}
          >
            I believe in continuous learning and exploring new technologies to
            create better digital experiences.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default TechStack;
