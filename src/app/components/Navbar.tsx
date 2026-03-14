import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router";
import { Menu, X, Sun, Zap } from "lucide-react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/products", label: "Products" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "rgba(10,14,26,0.95)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(251,191,36,0.15)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}
          >
            <Sun className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col leading-none">
            <span
              className="tracking-wide"
              style={{ fontSize: "1.1rem", fontWeight: 700, color: "#f59e0b" }}
            >
              EthioSolar
            </span>
            <span style={{ fontSize: "0.6rem", color: "#94a3b8", letterSpacing: "0.1em" }}>
              POWER SOLUTIONS
            </span>
          </div>
        </NavLink>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `transition-colors duration-200 ${
                  isActive
                    ? "text-amber-400"
                    : "text-slate-300 hover:text-white"
                }`
              }
              style={{ fontSize: "0.9rem", fontWeight: 500 }}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* CTA Button */}
        <NavLink
          to="/contact"
          className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all duration-200 hover:scale-105"
          style={{
            background: "linear-gradient(135deg, #f59e0b, #f97316)",
            fontSize: "0.85rem",
            fontWeight: 600,
            color: "#fff",
          }}
        >
          <Zap className="w-4 h-4" />
          Get Free Quote
        </NavLink>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 rounded-lg"
          style={{ color: "#f59e0b" }}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden px-6 pb-6 flex flex-col gap-4"
          style={{ background: "rgba(10,14,26,0.98)", borderTop: "1px solid rgba(251,191,36,0.15)" }}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `py-2 transition-colors duration-200 ${
                  isActive ? "text-amber-400" : "text-slate-300"
                }`
              }
              style={{ fontWeight: 500 }}
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink
            to="/contact"
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg mt-2"
            style={{
              background: "linear-gradient(135deg, #f59e0b, #f97316)",
              fontWeight: 600,
              color: "#fff",
            }}
          >
            <Zap className="w-4 h-4" />
            Get Free Quote
          </NavLink>
        </div>
      )}
    </header>
  );
}
