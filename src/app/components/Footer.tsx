import { NavLink } from "react-router";
import { Sun, MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin, Zap } from "lucide-react";

export function Footer() {
  return (
    <footer style={{ background: "#060912", borderTop: "1px solid rgba(251,191,36,0.1)" }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}
              >
                <Sun className="w-5 h-5 text-white" />
              </div>
              <div>
                <div style={{ fontWeight: 700, color: "#f59e0b", fontSize: "1.1rem" }}>EthioSolar</div>
                <div style={{ fontSize: "0.6rem", color: "#64748b", letterSpacing: "0.1em" }}>POWER SOLUTIONS</div>
              </div>
            </div>
            <p style={{ color: "#64748b", fontSize: "0.875rem", lineHeight: "1.7" }} className="mb-6">
              Addis Ababa's trusted solar importer and installer. Delivering reliable, affordable off-grid and backup power systems since 2018.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{ background: "rgba(251,191,36,0.1)", color: "#f59e0b" }}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: "#fff", fontWeight: 600, marginBottom: "1rem" }}>Quick Links</h4>
            <ul className="flex flex-col gap-3">
              {[
                { to: "/", label: "Home" },
                { to: "/services", label: "Services" },
                { to: "/products", label: "Products" },
                { to: "/projects", label: "Projects" },
                { to: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    style={{ color: "#64748b", fontSize: "0.875rem" }}
                    className="hover:text-amber-400 transition-colors duration-200"
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ color: "#fff", fontWeight: 600, marginBottom: "1rem" }}>Our Products</h4>
            <ul className="flex flex-col gap-3">
              {[
                "Solar Panels",
                "Lithium Batteries",
                "Inverters",
                "Charge Controllers",
                "Complete Systems",
                "Accessories",
              ].map((item) => (
                <li key={item} style={{ color: "#64748b", fontSize: "0.875rem" }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: "#fff", fontWeight: 600, marginBottom: "1rem" }}>Contact Us</h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "#f59e0b" }} />
                <span style={{ color: "#64748b", fontSize: "0.875rem" }}>
                  Bole Road, Friendship Building<br />Addis Ababa, Ethiopia
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 shrink-0" style={{ color: "#f59e0b" }} />
                <span style={{ color: "#64748b", fontSize: "0.875rem" }}>+251 911 123 456</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 shrink-0" style={{ color: "#f59e0b" }} />
                <span style={{ color: "#64748b", fontSize: "0.875rem" }}>info@ethiosolar.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <p style={{ color: "#334155", fontSize: "0.8rem" }}>
            © 2026 EthioSolar Power Solutions. All rights reserved.
          </p>
          <div className="flex items-center gap-2" style={{ color: "#334155", fontSize: "0.8rem" }}>
            <Zap className="w-3 h-3" style={{ color: "#f59e0b" }} />
            Powering Ethiopia with clean solar energy
          </div>
        </div>
      </div>
    </footer>
  );
}
