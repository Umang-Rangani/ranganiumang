import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ShoppingBag,
  Building2,
  MessageCircle,
  Layers3,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    id: "minechat",
    number: "01",
    name: "MineChat",
    category: "Real-Time Chat Application",
    description:
      "A real-time chat application built to provide seamless communication between users with instant message delivery using Socket.IO.",
    features: [
      "Real-Time Messaging",
      "Socket.IO Integration",
      "User Authentication",
      "Live Communication",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Tailwind CSS",
    ],
    liveUrl: "https://minechat-rosy.vercel.app/",
    image: "/minechat.png",
    icon: MessageCircle,
  },
  {
    id: "minekart",
    number: "02",
    name: "MineKart",
    category: "AI-Powered E-Commerce",
    description:
      "A modern e-commerce platform featuring intelligent product recommendations, AI-powered shopping assistance, image-based product search and a complete shopping experience.",
    features: [
      "AI Shopping Assistant",
      "Image-Based Product Search",
      "Smart Recommendations",
      "Product & Order Management",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Gemini AI",
    ],
    liveUrl: "https://minekart.vercel.app/",
    image: "/minekart.png",
    icon: ShoppingBag,
  },
  {
    id: "mineerp",
    number: "03",
    name: "MineERP",
    category: "Enterprise ERP SaaS",
    description:
      "A standalone enterprise ERP SaaS platform designed to manage company operations, employees, inventory, warehouses, roles and permissions through a centralized system.",
    features: [
      "Multi-Role Access Control",
      "Employee Management",
      "Inventory & Warehouses",
      "Company Management",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Docker",
    ],
    liveUrl: "https://minenterprise.vercel.app/",
    image: "/mineerp.png",
    icon: Building2,
  },
];

function Projects() {
  return (
    <section
      className="min-h-screen px-5 py-12 md:px-8 md:py-14"
      style={{
        background: "var(--bg)",
        color: "var(--text)",
      }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <div
            className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl"
            style={{
              background: "var(--surface)",
              color: "var(--accent)",
            }}
          >
            <Layers3 size={24} />
          </div>

          <p
            className="mb-2 text-xs font-semibold uppercase tracking-[0.25em]"
            style={{ color: "var(--accent)" }}
          >
            My Recent Work
          </p>

          <h1 className="text-3xl font-extrabold md:text-5xl">
            Featured <span style={{ color: "var(--accent)" }}>Projects.</span>
          </h1>

          <p
            className="mx-auto mt-3 max-w-2xl text-sm leading-6"
            style={{ color: "var(--muted)" }}
          >
            A collection of real-world applications that demonstrate my
            development skills, technical knowledge and passion for building
            meaningful digital solutions.
          </p>
        </motion.div>

        {/* Projects */}
        <div className="space-y-6">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group relative overflow-hidden rounded-3xl border p-5 transition duration-300 hover:-translate-y-1 md:p-6"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--surface)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--accent)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--surface)";
                }}
              >
                {/* Background Glow */}
                <div
                  className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full opacity-[0.07] blur-[80px] transition-opacity duration-300 group-hover:opacity-20"
                  style={{ background: "var(--accent)" }}
                />

                <div className="relative grid items-center gap-6 md:grid-cols-[1.1fr_0.9fr] md:gap-8">
                  {/* Left Content */}
                  <div>
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <span
                        className="text-xs font-bold tracking-widest"
                        style={{ color: "var(--accent)" }}
                      >
                        PROJECT {project.number}
                      </span>

                      <span
                        className="rounded-full px-3 py-1.5 text-[11px] font-semibold"
                        style={{
                          background: "var(--bg)",
                          color: "var(--muted)",
                        }}
                      >
                        {project.category}
                      </span>
                    </div>

                    <div className="mb-3 flex items-center gap-3">
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                        style={{
                          background: "var(--bg)",
                          color: "var(--accent)",
                        }}
                      >
                        <Icon size={23} />
                      </div>

                      <h2 className="text-2xl font-extrabold md:text-3xl">
                        {project.name}
                        <span style={{ color: "var(--accent)" }}>.</span>
                      </h2>
                    </div>

                    <p
                      className="mb-4 max-w-xl text-sm leading-6"
                      style={{ color: "var(--muted)" }}
                    >
                      {project.description}
                    </p>

                    {/* Features */}
                    <h3 className="mb-3 text-xs font-bold uppercase tracking-wider">
                      Key Features
                    </h3>

                    <div className="mb-5 grid gap-2 sm:grid-cols-2">
                      {project.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center gap-2 text-xs"
                          style={{ color: "var(--muted)" }}
                        >
                          <Sparkles
                            size={14}
                            className="shrink-0"
                            style={{ color: "var(--accent)" }}
                          />
                          {feature}
                        </div>
                      ))}
                    </div>

                    {/* Live Demo */}
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold transition duration-300 hover:scale-105"
                      style={{
                        background: "var(--accent)",
                        color: "#ffffff",
                      }}
                    >
                      Live Demo
                      <ArrowUpRight size={16} />
                    </a>
                  </div>

                  {/* Project Screenshot */}
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/image relative block overflow-hidden rounded-2xl border"
                    style={{
                      background: "var(--bg)",
                      borderColor: "var(--bg)",
                    }}
                  >
                    <img
                      src={project.image}
                      alt={`${project.name} website preview`}
                      className="aspect-[16/10] w-full object-contain p-2 transition duration-500"
                      loading="lazy"
                    />

                    <div
                      className="absolute inset-0 flex items-end justify-end p-4 opacity-0 transition duration-300 group-hover/image:opacity-100"
                      style={{
                        background:
                          "linear-gradient(transparent, color-mix(in srgb, var(--bg) 85%, transparent))",
                      }}
                    >
                      <span
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold"
                        style={{
                          background: "var(--accent)",
                          color: "#ffffff",
                        }}
                      >
                        View Website
                        <ArrowUpRight size={16} />
                      </span>
                    </div>

                    <span
                      className="absolute bottom-3 left-3 rounded-lg px-3 py-1.5 text-[10px] font-bold"
                      style={{
                        background: "var(--bg)",
                        color: "var(--text)",
                      }}
                    >
                      {project.number} / 03
                    </span>
                  </a>
                </div>

                {/* Technologies */}
                <div
                  className="relative mt-5 border-t pt-4"
                  style={{ borderColor: "var(--bg)" }}
                >
                  <p
                    className="mb-3 text-[10px] font-bold uppercase tracking-widest"
                    style={{ color: "var(--muted)" }}
                  >
                    Technologies Used
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg border px-3 py-1.5 text-[10px] font-semibold transition duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        style={{
                          background: "var(--bg)",
                          borderColor: "var(--bg)",
                          color: "var(--text)",
                        }}
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 rounded-3xl border p-6 text-center md:p-9"
          style={{
            background: "var(--surface)",
            borderColor: "var(--surface)",
          }}
        >
          <h2 className="text-xl font-bold md:text-2xl">
            Have an idea in mind?
          </h2>

          <p
            className="mx-auto mt-2 max-w-xl text-sm leading-6"
            style={{ color: "var(--muted)" }}
          >
            I'm always interested in exploring new ideas and building impactful
            digital experiences.
          </p>

          <Link
            to="/contact"
            className="mt-5 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition hover:scale-105"
            style={{
              background: "var(--accent)",
              color: "#ffffff",
            }}
          >
            Let's Connect
            <ArrowUpRight size={17} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
