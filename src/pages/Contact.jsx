

import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Send,
  MessageCircle,
} from "lucide-react";


// EmailJS 
// npm install @emailjs/browser
// id=service_zl05i3o
// Public Key=B7_uwr-bK665Jedwg

function Contact() {
  return (
    <section
      className="min-h-screen px-6 py-16 md:py-20"
      style={{
        background: "var(--bg)",
        color: "var(--text)",
      }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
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
            <MessageCircle size={27} />
          </div>

          <p
            className="mb-3 text-sm font-semibold uppercase tracking-[0.25em]"
            style={{ color: "var(--accent)" }}
          >
            Get In Touch
          </p>

          <h1 className="text-4xl font-extrabold md:text-6xl">
            Let's Work <span style={{ color: "var(--accent)" }}>Together.</span>
          </h1>

          <p
            className="mx-auto mt-5 max-w-2xl text-sm leading-7 md:text-base"
            style={{ color: "var(--muted)" }}
          >
            Have a project idea, collaboration opportunity or just want to say
            hello? I'd love to hear from you.
          </p>
        </motion.div>

        {/* Contact Content */}
        <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr]">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border p-7 md:p-9"
            style={{
              background: "var(--surface)",
              borderColor: "var(--surface)",
            }}
          >
            <h2 className="text-2xl font-bold">Contact Information</h2>

            <p
              className="mt-3 text-sm leading-7"
              style={{ color: "var(--muted)" }}
            >
              Feel free to reach out. I'm always open to discussing new projects
              and opportunities.
            </p>

            <div className="mt-10 space-y-7">
              <a
                href="mailto:up24419@gmail.com"
                className="flex items-center gap-4"
              >
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    background: "var(--bg)",
                    color: "var(--accent)",
                  }}
                >
                  <Mail size={21} />
                </div>

                <div>
                  <p className="text-xs" style={{ color: "var(--muted)" }}>
                    Email
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    up24419@gmail.com
                  </p>
                </div>
              </a>

              <a href="tel:9408209662" className="flex items-center gap-4">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    background: "var(--bg)",
                    color: "var(--accent)",
                  }}
                >
                  <Phone size={21} />
                </div>

                <div>
                  <p className="text-xs" style={{ color: "var(--muted)" }}>
                    Phone
                  </p>
                  <p className="mt-1 text-sm font-semibold">+91 94082 09662</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    background: "var(--bg)",
                    color: "var(--accent)",
                  }}
                >
                  <MapPin size={21} />
                </div>

                <div>
                  <p className="text-xs" style={{ color: "var(--muted)" }}>
                    Location
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    Ahmedabad, Gujarat, India
                  </p>
                </div>
              </div>
            </div>

            <div
              className="mt-10 rounded-2xl p-5"
              style={{ background: "var(--bg)" }}
            >
              <p className="text-sm font-semibold">
                Let's build something amazing!
              </p>

              <p
                className="mt-2 text-xs leading-6"
                style={{ color: "var(--muted)" }}
              >
                I'm interested in Full Stack Development opportunities,
                collaborations and innovative ideas.
              </p>
            </div>
          </motion.div>

          {/* Contact Form UI */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border p-7 md:p-9"
            style={{
              background: "var(--surface)",
              borderColor: "var(--surface)",
            }}
          >
            <h2 className="text-2xl font-bold">Send Me a Message</h2>

            <p className="mt-3 text-sm" style={{ color: "var(--muted)" }}>
              Fill out the form below and let's connect.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-8 space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
                    style={{
                      background: "var(--bg)",
                      borderColor: "var(--bg)",
                      color: "var(--text)",
                    }}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Your Email
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    required
                    className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
                    style={{
                      background: "var(--bg)",
                      borderColor: "var(--bg)",
                      color: "var(--text)",
                    }}
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Enter message subject"
                  required
                  className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
                  style={{
                    background: "var(--bg)",
                    borderColor: "var(--bg)",
                    color: "var(--text)",
                  }}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Message
                </label>
                <textarea
                  rows="5"
                  placeholder="Write your message here..."
                  required
                  className="w-full resize-none rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
                  style={{
                    background: "var(--bg)",
                    borderColor: "var(--bg)",
                    color: "var(--text)",
                  }}
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition hover:scale-[1.02]"
                style={{
                  background: "var(--accent)",
                  color: "#ffffff",
                }}
              >
                Send Message
                <Send size={17} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
