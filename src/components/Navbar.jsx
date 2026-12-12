import { useState } from "react";
import { Link } from "react-router-dom";
import { Sun, Moon, Palette, Menu, X, Check } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Tech Stack", path: "/tech-stack" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const { mode, accent, themes, toggleMode, setAccent } = useTheme();

  const [themeOpen, setThemeOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-xl"
      style={{
        background: "var(--bg)",
        borderColor: "var(--surface)",
      }}
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link to="/" className="text-2xl font-extrabold tracking-tight">
          Web Developer<span style={{ color: "var(--accent)" }}></span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-sm font-medium transition hover:opacity-70"
              style={{ color: "var(--text)" }}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Theme Customizer */}
          <div className="relative">
            <button
              onClick={() => setThemeOpen(!themeOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border transition"
              style={{
                borderColor: "var(--surface)",
                color: "var(--accent)",
              }}
              aria-label="Open theme customizer"
            >
              <Palette size={19} />
            </button>

            {themeOpen && (
              <div
                className="absolute right-0 top-14 w-64 rounded-2xl border p-5 shadow-2xl"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--accent)",
                }}
              >
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-bold">Customize Theme</h3>
                  <button onClick={() => setThemeOpen(false)}>
                    <X size={17} />
                  </button>
                </div>

                <p className="mb-3 text-sm" style={{ color: "var(--muted)" }}>
                  Accent Color
                </p>

                <div className="mb-5 flex items-center gap-3">
                  {Object.entries(themes).map(([name, color]) => (
                    <button
                      key={name}
                      onClick={() => setAccent(name)}
                      className="flex h-8 w-8 items-center justify-center rounded-full"
                      style={{ background: color }}
                      aria-label={`Select ${name} theme`}
                    >
                      {accent === name && <Check size={16} color="white" />}
                    </button>
                  ))}
                </div>

                <div
                  className="mb-4 border-t"
                  style={{ borderColor: "var(--muted)" }}
                />

                <p className="mb-3 text-sm" style={{ color: "var(--muted)" }}>
                  Appearance
                </p>

                <button
                  onClick={toggleMode}
                  className="flex w-full items-center justify-between rounded-xl p-3 text-sm font-semibold"
                  style={{
                    background: "var(--bg)",
                    color: "var(--text)",
                  }}
                >
                  <span className="flex items-center gap-2">
                    {mode === "dark" ? <Moon size={17} /> : <Sun size={17} />}
                    {mode === "dark" ? "Dark Mode" : "Light Mode"}
                  </span>

                  <span style={{ color: "var(--accent)" }}>Change</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl md:hidden"
            style={{ color: "var(--text)" }}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div
          className="flex flex-col gap-4 border-t px-6 py-5 md:hidden"
          style={{
            background: "var(--bg)",
            borderColor: "var(--surface)",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              className="font-medium"
              style={{ color: "var(--text)" }}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;
