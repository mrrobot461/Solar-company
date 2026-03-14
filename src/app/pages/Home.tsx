import { Link } from "react-router";
import { motion } from "motion/react";
import {
  Sun,
  Battery,
  Zap,
  Settings,
  ArrowRight,
  Shield,
  Award,
  Clock,
  Users,
  CheckCircle,
  Phone,
  ChevronRight,
} from "lucide-react";

const heroImg = "https://images.unsplash.com/photo-1635424709961-f3a150459ad4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVscyUyMGluc3RhbGxhdGlvbiUyMHJvb2Z0b3B8ZW58MXx8fHwxNzcyOTUwNzgxfDA&ixlib=rb-4.1.0&q=80&w=1080";
const africanSolarImg = "https://images.unsplash.com/photo-1719256383688-305c0c00d179?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMGVuZXJneSUyMGZhcm0lMjBhZnJpY2F8ZW58MXx8fHwxNzcyOTUwNzgxfDA&ixlib=rb-4.1.0&q=80&w=1080";
const communityImg = "https://images.unsplash.com/photo-1763076574663-d1053246daaf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBvd2VyJTIwYWZyaWNhJTIwcnVyYWwlMjB2aWxsYWdlJTIwY29tbXVuaXR5fGVufDF8fHx8MTc3Mjk1MDc4NXww&ixlib=rb-4.1.0&q=80&w=1080";
const commercialImg = "https://images.unsplash.com/photo-1769697264314-28f093151bbd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwYnVzaW5lc3MlMjBzb2xhciUyMHBhbmVscyUyMG9mZmljZSUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3Mjk1MDc4OXww&ixlib=rb-4.1.0&q=80&w=1080";

const stats = [
  { value: "500+", label: "Systems Installed" },
  { value: "8+", label: "Years Experience" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "24/7", label: "Support Available" },
];

const services = [
  {
    icon: Sun,
    title: "Solar Panel Supply",
    desc: "Premium monocrystalline & polycrystalline panels from top global brands, imported directly for the best price.",
    color: "#f59e0b",
  },
  {
    icon: Battery,
    title: "Battery Storage",
    desc: "Lithium LiFePO4 and AGM batteries for reliable energy storage — keeping your power on day and night.",
    color: "#10b981",
  },
  {
    icon: Zap,
    title: "Inverters & UPS",
    desc: "Pure sine wave inverters and hybrid systems that convert solar energy into clean, stable AC power.",
    color: "#6366f1",
  },
  {
    icon: Settings,
    title: "Charge Controllers",
    desc: "MPPT and PWM charge controllers to maximize panel efficiency and protect your battery bank.",
    color: "#f97316",
  },
];

const clients = [
  { icon: "🏠", label: "Homes", desc: "Uninterrupted power for your family" },
  { icon: "🏢", label: "Businesses", desc: "Cut electricity costs, boost productivity" },
  { icon: "🌾", label: "Farms", desc: "Solar water pumps & rural electrification" },
  { icon: "🤝", label: "NGOs", desc: "Powering humanitarian projects" },
  { icon: "🏛️", label: "Government", desc: "Large-scale infrastructure projects" },
];

const whyUs = [
  { icon: Award, title: "Premium Products", desc: "We import only certified, high-quality solar equipment from trusted global manufacturers." },
  { icon: Shield, title: "Warranty & After-Sales", desc: "All products come with manufacturer warranties and our dedicated after-sales support." },
  { icon: Clock, title: "Fast Installation", desc: "Our professional team delivers and installs your system quickly with minimal disruption." },
  { icon: Users, title: "Expert Consultation", desc: "Free site assessment and custom system design tailored to your exact energy needs." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  show: { transition: { staggerChildren: 0.12 } },
};

export function Home() {
  return (
    <div>
      {/* Hero */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ paddingTop: "80px" }}
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <img src={heroImg} alt="Solar panels" className="w-full h-full object-cover" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(10,14,26,0.92) 0%, rgba(10,14,26,0.7) 60%, rgba(10,14,26,0.4) 100%)",
            }}
          />
          {/* Animated glowing orb */}
          <div
            className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl"
            style={{
              background: "radial-gradient(circle, rgba(245,158,11,0.15) 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
            style={{
              background: "rgba(245,158,11,0.15)",
              border: "1px solid rgba(245,158,11,0.3)",
              color: "#f59e0b",
              fontSize: "0.8rem",
              fontWeight: 600,
              letterSpacing: "0.05em",
            }}
          >
            <Sun className="w-3.5 h-3.5" />
            ADDIS ABABA'S TRUSTED SOLAR COMPANY
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-6 max-w-4xl mx-auto"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              color: "#fff",
            }}
          >
            Clean Solar Power for{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #f59e0b, #f97316)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Homes, Farms &amp; Business
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto mb-10"
            style={{ color: "#94a3b8", fontSize: "1.1rem", lineHeight: 1.7 }}
          >
            Complete off-grid and backup power systems — panels, batteries, inverters, and charge controllers.
            Reliable, affordable, and fully installed by our expert team right here in Addis Ababa.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl transition-all duration-200 hover:scale-105 hover:shadow-lg"
              style={{
                background: "linear-gradient(135deg, #f59e0b, #f97316)",
                color: "#fff",
                fontWeight: 700,
                fontSize: "1rem",
                boxShadow: "0 0 30px rgba(245,158,11,0.3)",
              }}
            >
              <Zap className="w-5 h-5" />
              Get Free Quote
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl transition-all duration-200 hover:scale-105"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "#fff",
                fontWeight: 600,
                fontSize: "1rem",
              }}
            >
              Explore Products
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-3xl mx-auto"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  style={{
                    fontSize: "2rem",
                    fontWeight: 800,
                    color: "#f59e0b",
                    lineHeight: 1.1,
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ color: "#64748b", fontSize: "0.8rem", marginTop: "4px" }}>{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div
            className="w-6 h-10 rounded-full border-2 flex items-start justify-center p-1"
            style={{ borderColor: "rgba(245,158,11,0.4)" }}
          >
            <motion.div
              animate={{ y: [0, 14, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-3 rounded-full"
              style={{ background: "#f59e0b" }}
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6" style={{ background: "#0d1220" }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="text-center mb-16"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4"
              style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)", color: "#f59e0b", fontSize: "0.78rem", fontWeight: 600 }}
            >
              WHAT WE OFFER
            </motion.div>
            <motion.h2 variants={fadeUp} style={{ color: "#fff", fontSize: "2.5rem", fontWeight: 800 }}>
              Complete Solar Solutions
            </motion.h2>
            <motion.p variants={fadeUp} style={{ color: "#64748b", fontSize: "1rem", maxWidth: "540px", margin: "0.75rem auto 0" }}>
              From individual components to fully installed off-grid systems — we have everything you need.
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {services.map((svc) => (
              <motion.div
                key={svc.title}
                variants={fadeUp}
                className="p-6 rounded-2xl group cursor-pointer transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: `${svc.color}20`, border: `1px solid ${svc.color}30` }}
                >
                  <svc.icon className="w-6 h-6" style={{ color: svc.color }} />
                </div>
                <h3 style={{ color: "#fff", fontWeight: 700, marginBottom: "0.5rem", fontSize: "1.05rem" }}>
                  {svc.title}
                </h3>
                <p style={{ color: "#64748b", fontSize: "0.875rem", lineHeight: 1.7 }}>{svc.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-200 hover:scale-105"
              style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)", color: "#f59e0b", fontWeight: 600 }}
            >
              View All Services <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* About / Who We Serve */}
      <section className="py-24 px-6" style={{ background: "#0a0e1a" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Image grid */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="grid grid-cols-2 gap-4"
            >
              <img src={africanSolarImg} alt="Solar farm" className="rounded-2xl w-full h-56 object-cover col-span-2" />
              <img src={communityImg} alt="Community solar" className="rounded-2xl w-full h-44 object-cover" />
              <img src={commercialImg} alt="Commercial solar" className="rounded-2xl w-full h-44 object-cover" />
            </motion.div>

            {/* Right: Content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
                style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)", color: "#f59e0b", fontSize: "0.78rem", fontWeight: 600 }}
              >
                WHO WE SERVE
              </div>
              <h2 style={{ color: "#fff", fontSize: "2.2rem", fontWeight: 800, lineHeight: 1.2, marginBottom: "1rem" }}>
                Solar Power for Every Need in Ethiopia
              </h2>
              <p style={{ color: "#64748b", fontSize: "0.95rem", lineHeight: 1.8, marginBottom: "2rem" }}>
                Whether you're a homeowner tired of power cuts, a business owner paying high electricity bills, a farmer needing reliable pump power, or an NGO running a humanitarian project — we design and deliver the right solar solution for you.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {clients.map((c) => (
                  <div
                    key={c.label}
                    className="flex items-center gap-3 p-3 rounded-xl"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
                  >
                    <span style={{ fontSize: "1.5rem" }}>{c.icon}</span>
                    <div>
                      <div style={{ color: "#fff", fontWeight: 600, fontSize: "0.9rem" }}>{c.label}</div>
                      <div style={{ color: "#64748b", fontSize: "0.78rem" }}>{c.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6" style={{ background: "#0d1220" }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="text-center mb-16"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4"
              style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)", color: "#f59e0b", fontSize: "0.78rem", fontWeight: 600 }}
            >
              WHY ETHIOSOLAR
            </motion.div>
            <motion.h2 variants={fadeUp} style={{ color: "#fff", fontSize: "2.5rem", fontWeight: 800 }}>
              Why Customers Trust Us
            </motion.h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {whyUs.map((item, i) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="p-6 rounded-2xl text-center"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
                  style={{ background: "linear-gradient(135deg, rgba(245,158,11,0.2), rgba(249,115,22,0.1))", border: "1px solid rgba(245,158,11,0.2)" }}
                >
                  <item.icon className="w-7 h-7" style={{ color: "#f59e0b" }} />
                </div>
                <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "1rem", marginBottom: "0.5rem" }}>{item.title}</h3>
                <p style={{ color: "#64748b", fontSize: "0.85rem", lineHeight: 1.7 }}>{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 px-6" style={{ background: "#0a0e1a" }}>
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl p-12 text-center relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #1a1205 0%, #1c0f02 50%, #0f1a1c 100%)",
              border: "1px solid rgba(245,158,11,0.2)",
            }}
          >
            {/* Glow */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full blur-3xl"
              style={{ background: "radial-gradient(circle, rgba(245,158,11,0.2) 0%, transparent 70%)" }}
            />
            <div className="relative">
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
                style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.3)", color: "#f59e0b", fontSize: "0.78rem", fontWeight: 600 }}
              >
                <Sun className="w-3.5 h-3.5" />
                FREE CONSULTATION
              </div>
              <h2 style={{ color: "#fff", fontSize: "2.2rem", fontWeight: 800, marginBottom: "1rem", lineHeight: 1.2 }}>
                Ready to Switch to Solar?
              </h2>
              <p style={{ color: "#94a3b8", fontSize: "1rem", marginBottom: "2rem", maxWidth: "480px", margin: "0 auto 2rem" }}>
                Get a free site assessment and custom system quote. Our team is ready to design the perfect power solution for you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl transition-all duration-200 hover:scale-105"
                  style={{
                    background: "linear-gradient(135deg, #f59e0b, #f97316)",
                    color: "#fff",
                    fontWeight: 700,
                    boxShadow: "0 0 30px rgba(245,158,11,0.3)",
                  }}
                >
                  <Zap className="w-5 h-5" /> Get Free Quote
                </Link>
                <a
                  href="tel:+251911123456"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl transition-all duration-200 hover:scale-105"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "#fff",
                    fontWeight: 600,
                  }}
                >
                  <Phone className="w-5 h-5" /> Call Now
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
