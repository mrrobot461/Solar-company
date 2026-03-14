import { motion } from "motion/react";
import { MapPin, Zap, Calendar, CheckCircle } from "lucide-react";

const heroImg = "https://images.unsplash.com/photo-1719256383688-305c0c00d179?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMGVuZXJneSUyMGZhcm0lMjBhZnJpY2F8ZW58MXx8fHwxNzcyOTUwNzgxfDA&ixlib=rb-4.1.0&q=80&w=1080";
const communityImg = "https://images.unsplash.com/photo-1763076574663-d1053246daaf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBvd2VyJTIwYWZyaWNhJTIwcnVyYWwlMjB2aWxsYWdlJTIwY29tbXVuaXR5fGVufDF8fHx8MTc3Mjk1MDc4NXww&ixlib=rb-4.1.0&q=80&w=1080";
const commercialImg = "https://images.unsplash.com/photo-1769697264314-28f093151bbd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwYnVzaW5lc3MlMjBzb2xhciUyMHBhbmVscyUyMG9mZmljZSUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3Mjk1MDc4OXww&ixlib=rb-4.1.0&q=80&w=1080";
const homeImg = "https://images.unsplash.com/photo-1761494666841-dec7dc336e83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVsJTIwaG9tZSUyMHJlc2lkZW50aWFsJTIwaG91c2V8ZW58MXx8fHwxNzcyOTUwNzg0fDA&ixlib=rb-4.1.0&q=80&w=1080";

const projects = [
  {
    id: 1,
    title: "Bole Residence — 10kW Off-Grid Home",
    type: "Residential",
    typeColor: "#6366f1",
    location: "Bole, Addis Ababa",
    date: "January 2026",
    size: "10kW",
    img: homeImg,
    desc: "Complete off-grid system for a 5-bedroom family home. 18 × 550W panels, 20kWh LiFePO4 battery bank, 10kVA hybrid inverter. Eliminates 100% grid dependency.",
    results: ["Zero electricity bills", "24/7 power supply", "10-year battery warranty"],
  },
  {
    id: 2,
    title: "Jimma Health Center — 30kW Backup System",
    type: "NGO / Healthcare",
    typeColor: "#10b981",
    location: "Jimma, Oromia",
    date: "October 2025",
    size: "30kW",
    img: communityImg,
    desc: "Critical power backup for a rural health center. Ensures medical equipment, refrigeration, and lighting remain operational 24/7 regardless of grid outages.",
    results: ["Zero power outages", "Vaccine refrigeration secured", "35 kgCO₂ saved daily"],
  },
  {
    id: 3,
    title: "Saris Business Park — 50kW Commercial Solar",
    type: "Commercial",
    typeColor: "#f59e0b",
    location: "Saris, Addis Ababa",
    date: "August 2025",
    size: "50kW",
    img: commercialImg,
    desc: "Grid-tied solar system for a multi-tenant office complex. Reduces common-area electricity costs by 70% and provides backup during grid outages.",
    results: ["70% cost reduction", "ROI in 4.5 years", "Tenants prefer the building"],
  },
  {
    id: 4,
    title: "Hawassa Farm — Solar Water Pumping",
    type: "Agriculture",
    typeColor: "#f97316",
    location: "Hawassa, SNNPR",
    date: "June 2025",
    size: "15kW",
    img: heroImg,
    desc: "Solar-powered irrigation pump system for a 50-hectare farm. Replaces diesel pumps, cutting fuel costs and enabling year-round irrigation.",
    results: ["Diesel cost eliminated", "Year-round irrigation", "Crop yield up 40%"],
  },
  {
    id: 5,
    title: "Government School — 20kW Grid Backup",
    type: "Government",
    typeColor: "#14b8a6",
    location: "Bahir Dar, Amhara",
    date: "March 2025",
    size: "20kW",
    img: communityImg,
    desc: "Solar backup system for a 1,200-student government school. Powers computer labs, smart boards, and administration offices without interruption.",
    results: ["Zero load-shedding impact", "Digital learning enabled", "500+ students benefited"],
  },
  {
    id: 6,
    title: "Yeka Apartments — 25kW Common Area Solar",
    type: "Residential",
    typeColor: "#6366f1",
    location: "Yeka, Addis Ababa",
    date: "January 2025",
    size: "25kW",
    img: homeImg,
    desc: "Solar installation for a 40-unit residential apartment complex. Powers elevators, corridors, parking, and water pumps entirely from solar energy.",
    results: ["Tenants pay lower maintenance", "Elevator runs 24/7", "25-year panel warranty"],
  },
];

const stats = [
  { value: "500+", label: "Projects Completed" },
  { value: "2.5MW", label: "Total Capacity Installed" },
  { value: "12", label: "Regions Covered" },
  { value: "1,200T", label: "CO₂ Saved Annually" },
];

const testimonials = [
  {
    name: "Ato Biruk Tadesse",
    role: "Homeowner, Bole",
    quote: "EthioSolar transformed our home. We haven't had a single power cut in 8 months. The team was professional and fast. Best investment we ever made.",
    avatar: "BT",
  },
  {
    name: "Dr. Ayana Kebede",
    role: "Director, Jimma Health Center",
    quote: "Power outages used to threaten patient safety daily. Since EthioSolar installed our backup system, we've had zero interruptions. Life-saving work!",
    avatar: "AK",
  },
  {
    name: "Ato Samuel Girma",
    role: "Business Owner, Saris",
    quote: "Our electricity bill dropped from 45,000 ETB to under 10,000 ETB per month. EthioSolar's commercial system has an incredible ROI.",
    avatar: "SG",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};
const stagger = {
  show: { transition: { staggerChildren: 0.1 } },
};

export function Projects() {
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
            OUR PROJECTS
          </div>
          <h1 style={{ color: "#fff", fontSize: "3rem", fontWeight: 800, lineHeight: 1.1, marginBottom: "1rem" }}>
            Proven Track Record
          </h1>
          <p style={{ color: "#64748b", fontSize: "1.05rem", lineHeight: 1.8 }}>
            From family homes to government infrastructure — explore some of our completed solar installations across Ethiopia.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 px-6" style={{ background: "#0d1220", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div style={{ fontSize: "2.2rem", fontWeight: 800, color: "#f59e0b", lineHeight: 1.1 }}>{stat.value}</div>
              <div style={{ color: "#64748b", fontSize: "0.85rem", marginTop: "0.3rem" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-6" style={{ background: "#0a0e1a" }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={fadeUp}
                className="rounded-2xl overflow-hidden group"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 40%, rgba(10,14,26,0.9) 100%)" }} />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span
                      className="px-2.5 py-1 rounded-lg"
                      style={{ background: project.typeColor, color: "#fff", fontSize: "0.7rem", fontWeight: 700 }}
                    >
                      {project.type}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3 flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5" style={{ color: "#f59e0b" }} />
                      <span style={{ color: "#f59e0b", fontSize: "0.78rem", fontWeight: 700 }}>{project.size}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" style={{ color: "#94a3b8" }} />
                      <span style={{ color: "#94a3b8", fontSize: "0.72rem" }}>{project.location}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Calendar className="w-3.5 h-3.5" style={{ color: "#64748b" }} />
                    <span style={{ color: "#64748b", fontSize: "0.75rem" }}>{project.date}</span>
                  </div>
                  <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "0.95rem", marginBottom: "0.5rem", lineHeight: 1.4 }}>
                    {project.title}
                  </h3>
                  <p style={{ color: "#64748b", fontSize: "0.82rem", lineHeight: 1.7, marginBottom: "1rem" }}>
                    {project.desc}
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {project.results.map((r) => (
                      <div key={r} className="flex items-center gap-2">
                        <CheckCircle className="w-3.5 h-3.5 shrink-0" style={{ color: "#10b981" }} />
                        <span style={{ color: "#94a3b8", fontSize: "0.78rem" }}>{r}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6" style={{ background: "#0d1220" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4"
              style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)", color: "#f59e0b", fontSize: "0.78rem", fontWeight: 600 }}
            >
              TESTIMONIALS
            </div>
            <h2 style={{ color: "#fff", fontSize: "2.5rem", fontWeight: 800 }}>What Our Clients Say</h2>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                className="p-6 rounded-2xl"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} style={{ color: "#f59e0b", fontSize: "1rem" }}>★</span>
                  ))}
                </div>
                <p style={{ color: "#94a3b8", fontSize: "0.875rem", lineHeight: 1.75, marginBottom: "1.25rem", fontStyle: "italic" }}>
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)", color: "#fff", fontWeight: 700, fontSize: "0.85rem" }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{ color: "#fff", fontWeight: 600, fontSize: "0.9rem" }}>{t.name}</div>
                    <div style={{ color: "#64748b", fontSize: "0.78rem" }}>{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
