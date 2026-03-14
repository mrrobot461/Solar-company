import { Link } from "react-router";
import { motion } from "motion/react";
import {
  Sun,
  Battery,
  Zap,
  Settings,
  Wrench,
  MonitorCheck,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const homeImg = "https://images.unsplash.com/photo-1761494666841-dec7dc336e83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVsJTIwaG9tZSUyMHJlc2lkZW50aWFsJTIwaG91c2V8ZW58MXx8fHwxNzcyOTUwNzg0fDA&ixlib=rb-4.1.0&q=80&w=1080";

const services = [
  {
    icon: Sun,
    color: "#f59e0b",
    title: "Solar Panel Supply & Import",
    desc: "We import premium solar panels directly from leading manufacturers in China, Germany, and the US. Our range includes monocrystalline, polycrystalline, and flexible panels in various wattages to suit any project size.",
    features: [
      "Monocrystalline panels (up to 600W per panel)",
      "Polycrystalline panels for budget installations",
      "Flexible panels for custom applications",
      "Certified & tested for Ethiopian climate",
      "Competitive pricing with bulk discounts",
    ],
  },
  {
    icon: Battery,
    color: "#10b981",
    title: "Battery Storage Solutions",
    desc: "Reliable energy storage is the backbone of any off-grid or backup system. We supply lithium LiFePO4 and AGM deep cycle batteries in capacities from 100Ah to 1000Ah+ for residential and commercial needs.",
    features: [
      "LiFePO4 lithium batteries (10+ year lifespan)",
      "AGM sealed lead-acid batteries",
      "48V, 24V, and 12V system configurations",
      "Battery bank design and assembly",
      "BMS (Battery Management System) included",
    ],
  },
  {
    icon: Zap,
    color: "#6366f1",
    title: "Inverters & Hybrid Systems",
    desc: "Convert solar energy into clean, stable 220V AC power for all your appliances. We stock pure sine wave inverters, hybrid inverters with grid-tie capability, and UPS inverters for critical loads.",
    features: [
      "Pure sine wave inverters (1kVA – 20kVA)",
      "Hybrid solar/grid/battery inverters",
      "3-phase inverters for commercial use",
      "UPS inverters for sensitive equipment",
      "Remote monitoring via app",
    ],
  },
  {
    icon: Settings,
    color: "#f97316",
    title: "Charge Controllers",
    desc: "Maximize your solar output and protect your batteries with our MPPT and PWM charge controllers. Suitable for both small home systems and large commercial arrays.",
    features: [
      "MPPT controllers (20A – 150A)",
      "PWM controllers for smaller systems",
      "Dual battery charging support",
      "LCD display and data logging",
      "Temperature compensation",
    ],
  },
  {
    icon: Wrench,
    color: "#ec4899",
    title: "Professional Installation",
    desc: "Our certified installation team handles everything from site survey and system design to mounting, wiring, and commissioning. We ensure your system is safe, efficient, and code-compliant.",
    features: [
      "Free site assessment & system design",
      "Structural roof/ground mounting",
      "Full electrical wiring & cabling",
      "System commissioning & testing",
      "User training & documentation",
    ],
  },
  {
    icon: MonitorCheck,
    color: "#14b8a6",
    title: "Maintenance & Monitoring",
    desc: "Protect your investment with our ongoing maintenance plans. We offer remote monitoring, periodic inspections, cleaning, and rapid response repair services across Addis Ababa and surrounding regions.",
    features: [
      "Remote performance monitoring",
      "Annual preventive maintenance plans",
      "Panel cleaning & efficiency checks",
      "Battery health assessments",
      "Emergency repair response",
    ],
  },
];

const processSteps = [
  { num: "01", title: "Free Consultation", desc: "Contact us and tell us about your energy needs and budget." },
  { num: "02", title: "Site Assessment", desc: "Our engineer visits your site to evaluate solar potential and load requirements." },
  { num: "03", title: "Custom Design", desc: "We design a tailored system with the right components for your specific needs." },
  { num: "04", title: "Installation", desc: "Our certified team installs your system quickly, safely, and cleanly." },
  { num: "05", title: "Commissioning", desc: "We test every component and hand over a fully functioning system." },
  { num: "06", title: "Support", desc: "Ongoing monitoring, maintenance, and 24/7 customer support." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};
const stagger = {
  show: { transition: { staggerChildren: 0.1 } },
};

export function Services() {
  return (
    <div style={{ paddingTop: "80px" }}>
      {/* Header */}
      <section
        className="py-20 px-6 text-center relative overflow-hidden"
        style={{ background: "linear-gradient(180deg, #0d1220 0%, #0a0e1a 100%)" }}
      >
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-48 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(245,158,11,0.12) 0%, transparent 70%)" }}
        />
        <div className="relative max-w-3xl mx-auto">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
            style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)", color: "#f59e0b", fontSize: "0.78rem", fontWeight: 600 }}
          >
            OUR SERVICES
          </div>
          <h1 style={{ color: "#fff", fontSize: "3rem", fontWeight: 800, lineHeight: 1.1, marginBottom: "1rem" }}>
            Everything You Need for Solar
          </h1>
          <p style={{ color: "#64748b", fontSize: "1.05rem", lineHeight: 1.8 }}>
            From importing quality components to professional installation and ongoing maintenance — we're your one-stop solar partner in Ethiopia.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-6" style={{ background: "#0a0e1a" }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((svc) => (
              <motion.div
                key={svc.title}
                variants={fadeUp}
                className="p-7 rounded-2xl flex flex-col"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: `${svc.color}18`, border: `1px solid ${svc.color}28` }}
                >
                  <svc.icon className="w-6 h-6" style={{ color: svc.color }} />
                </div>
                <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.75rem" }}>
                  {svc.title}
                </h3>
                <p style={{ color: "#64748b", fontSize: "0.875rem", lineHeight: 1.75, marginBottom: "1.25rem" }}>
                  {svc.desc}
                </p>
                <ul className="flex flex-col gap-2 mt-auto">
                  {svc.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: svc.color }} />
                      <span style={{ color: "#94a3b8", fontSize: "0.82rem" }}>{f}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-6" style={{ background: "#0d1220" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4"
              style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)", color: "#f59e0b", fontSize: "0.78rem", fontWeight: 600 }}
            >
              HOW IT WORKS
            </div>
            <h2 style={{ color: "#fff", fontSize: "2.5rem", fontWeight: 800 }}>Our Simple Process</h2>
            <p style={{ color: "#64748b", fontSize: "0.95rem", marginTop: "0.75rem" }}>
              From your first call to a running system — here's what to expect.
            </p>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {processSteps.map((step) => (
              <motion.div
                key={step.num}
                variants={fadeUp}
                className="p-6 rounded-2xl relative"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <div
                  style={{
                    fontSize: "3rem",
                    fontWeight: 900,
                    color: "rgba(245,158,11,0.15)",
                    lineHeight: 1,
                    marginBottom: "0.75rem",
                  }}
                >
                  {step.num}
                </div>
                <h4 style={{ color: "#fff", fontWeight: 700, fontSize: "1rem", marginBottom: "0.5rem" }}>{step.title}</h4>
                <p style={{ color: "#64748b", fontSize: "0.875rem", lineHeight: 1.7 }}>{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Image + CTA */}
      <section className="py-20 px-6" style={{ background: "#0a0e1a" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img src={homeImg} alt="Solar home" className="rounded-2xl w-full h-80 object-cover" />
            </div>
            <div>
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
                style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)", color: "#f59e0b", fontSize: "0.78rem", fontWeight: 600 }}
              >
                GET STARTED TODAY
              </div>
              <h2 style={{ color: "#fff", fontSize: "2.2rem", fontWeight: 800, lineHeight: 1.2, marginBottom: "1rem" }}>
                Let's Build Your Solar System Together
              </h2>
              <p style={{ color: "#64748b", fontSize: "0.95rem", lineHeight: 1.8, marginBottom: "2rem" }}>
                Whether you need a small 1kW home backup system or a large 100kW commercial installation, our team is ready to design, supply, and install it. Contact us for a free, no-obligation consultation.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl transition-all duration-200 hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #f59e0b, #f97316)",
                  color: "#fff",
                  fontWeight: 700,
                }}
              >
                Get Free Quote <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
