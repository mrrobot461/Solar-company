import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, Star, ShoppingCart, Filter } from "lucide-react";

const batteryImg = "https://images.unsplash.com/photo-1646747149414-e0bd32b1a121?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXRoaXVtJTIwYmF0dGVyeSUyMGVuZXJneSUyMHN0b3JhZ2UlMjB3YWxsJTIwbW91bnRlZHxlbnwxfHx8fDE3NzI5NTA3ODR8MA&ixlib=rb-4.1.0&q=80&w=1080";
const inverterImg = "https://images.unsplash.com/photo-1662601311311-c4422d17abf6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMGludmVydGVyJTIwcG93ZXIlMjBlbGVjdHJvbmljc3xlbnwxfHx8fDE3NzI5NDk5ODR8MA&ixlib=rb-4.1.0&q=80&w=1080";
const panelImg = "https://images.unsplash.com/photo-1635424709961-f3a150459ad4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVscyUyMGluc3RhbGxhdGlvbiUyMHJvb2Z0b3B8ZW58MXx8fHwxNzcyOTUwNzgxfDA&ixlib=rb-4.1.0&q=80&w=1080";
const farmSolarImg = "https://images.unsplash.com/photo-1719256383688-305c0c00d179?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMGVuZXJneSUyMGZhcm0lMjBhZnJpY2F8ZW58MXx8fHwxNzcyOTUwNzgxfDA&ixlib=rb-4.1.0&q=80&w=1080";

const categories = ["All", "Solar Panels", "Batteries", "Inverters", "Charge Controllers", "Complete Systems"];

const products = [
  {
    id: 1,
    name: "Mono 550W Solar Panel",
    category: "Solar Panels",
    price: "ETB 14,500",
    badge: "Best Seller",
    badgeColor: "#f59e0b",
    rating: 4.9,
    reviews: 128,
    img: panelImg,
    specs: ["550W Peak Power", "Monocrystalline PERC", "25-Year Warranty", "IP68 Rated"],
    desc: "High-efficiency monocrystalline PERC panel. Ideal for residential & commercial rooftop systems.",
  },
  {
    id: 2,
    name: "Mono 400W Solar Panel",
    category: "Solar Panels",
    price: "ETB 9,800",
    badge: "Popular",
    badgeColor: "#6366f1",
    rating: 4.8,
    reviews: 95,
    img: panelImg,
    specs: ["400W Peak Power", "Monocrystalline", "25-Year Warranty", "Low Light Performance"],
    desc: "Reliable 400W panel, perfect for home systems. Great performance in partial shade conditions.",
  },
  {
    id: 3,
    name: "LiFePO4 200Ah 48V Battery",
    category: "Batteries",
    price: "ETB 52,000",
    badge: "Premium",
    badgeColor: "#10b981",
    rating: 5.0,
    reviews: 67,
    img: batteryImg,
    specs: ["200Ah Capacity", "LiFePO4 Chemistry", "10-Year Lifespan", "Built-in BMS"],
    desc: "Lithium iron phosphate battery with 6,000+ charge cycles. Safe, lightweight, and long-lasting.",
  },
  {
    id: 4,
    name: "AGM Deep Cycle 200Ah",
    category: "Batteries",
    price: "ETB 18,500",
    badge: "Value",
    badgeColor: "#f97316",
    rating: 4.6,
    reviews: 143,
    img: batteryImg,
    specs: ["200Ah Capacity", "Sealed AGM", "5-Year Warranty", "Maintenance-Free"],
    desc: "Reliable sealed AGM battery for budget-conscious off-grid systems. Maintenance-free design.",
  },
  {
    id: 5,
    name: "5kVA Hybrid Inverter",
    category: "Inverters",
    price: "ETB 38,000",
    badge: "Best Seller",
    badgeColor: "#f59e0b",
    rating: 4.9,
    reviews: 88,
    img: inverterImg,
    specs: ["5kVA / 5kW", "Pure Sine Wave", "Solar + Grid + Battery", "WiFi Monitoring"],
    desc: "All-in-one hybrid inverter — manages solar, battery, and grid simultaneously for zero power cuts.",
  },
  {
    id: 6,
    name: "3kVA Pure Sine Inverter",
    category: "Inverters",
    price: "ETB 22,000",
    badge: null,
    badgeColor: null,
    rating: 4.7,
    reviews: 54,
    img: inverterImg,
    specs: ["3kVA Output", "Pure Sine Wave", "High Efficiency", "LCD Display"],
    desc: "Pure sine wave output for sensitive electronics. Perfect for homes and small offices.",
  },
  {
    id: 7,
    name: "MPPT 60A Charge Controller",
    category: "Charge Controllers",
    price: "ETB 8,500",
    badge: "Popular",
    badgeColor: "#6366f1",
    rating: 4.8,
    reviews: 110,
    img: farmSolarImg,
    specs: ["60A Rating", "MPPT Technology", "Up to 150V Input", "LCD + Bluetooth"],
    desc: "Maximum Power Point Tracking for 30% more efficiency vs PWM. Suitable for 48V systems up to 2.8kW.",
  },
  {
    id: 8,
    name: "Complete 5kW Home System",
    category: "Complete Systems",
    price: "ETB 185,000",
    badge: "Turnkey",
    badgeColor: "#14b8a6",
    rating: 5.0,
    reviews: 34,
    img: farmSolarImg,
    specs: ["10 × 550W Panels", "5kWh LiFePO4 Battery", "5kVA Hybrid Inverter", "Fully Installed"],
    desc: "Complete, installed off-grid system for a medium family home. Includes everything — no extra costs.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
const stagger = {
  show: { transition: { staggerChildren: 0.08 } },
};

export function Products() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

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
            OUR PRODUCTS
          </div>
          <h1 style={{ color: "#fff", fontSize: "3rem", fontWeight: 800, lineHeight: 1.1, marginBottom: "1rem" }}>
            Premium Solar Equipment
          </h1>
          <p style={{ color: "#64748b", fontSize: "1.05rem", lineHeight: 1.8 }}>
            Imported directly from top global manufacturers. All products are certified, tested, and backed by warranty.
          </p>
        </div>
      </section>

      {/* Filter */}
      <div className="sticky top-[72px] z-40 px-6 py-4" style={{ background: "rgba(10,14,26,0.95)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-7xl mx-auto flex items-center gap-3 flex-wrap">
          <Filter className="w-4 h-4" style={{ color: "#64748b" }} />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-4 py-1.5 rounded-lg transition-all duration-200"
              style={{
                background: activeCategory === cat ? "linear-gradient(135deg, #f59e0b, #f97316)" : "rgba(255,255,255,0.05)",
                color: activeCategory === cat ? "#fff" : "#94a3b8",
                border: activeCategory === cat ? "none" : "1px solid rgba(255,255,255,0.08)",
                fontSize: "0.82rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <section className="py-14 px-6" style={{ background: "#0a0e1a" }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {filtered.map((product) => (
              <motion.div
                key={product.id}
                variants={fadeUp}
                className="rounded-2xl overflow-hidden flex flex-col group transition-all duration-300 hover:-translate-y-1"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                {/* Image */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(180deg, transparent 50%, rgba(10,14,26,0.8) 100%)" }}
                  />
                  {product.badge && (
                    <span
                      className="absolute top-3 left-3 px-2.5 py-1 rounded-lg"
                      style={{ background: product.badgeColor, color: "#fff", fontSize: "0.7rem", fontWeight: 700 }}
                    >
                      {product.badge}
                    </span>
                  )}
                  <span
                    className="absolute bottom-3 left-3 px-2 py-0.5 rounded"
                    style={{ background: "rgba(0,0,0,0.6)", color: "#94a3b8", fontSize: "0.7rem" }}
                  >
                    {product.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  {/* Rating */}
                  <div className="flex items-center gap-1.5 mb-2">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span style={{ color: "#f59e0b", fontSize: "0.78rem", fontWeight: 700 }}>{product.rating}</span>
                    <span style={{ color: "#475569", fontSize: "0.75rem" }}>({product.reviews})</span>
                  </div>

                  <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "0.95rem", marginBottom: "0.4rem" }}>
                    {product.name}
                  </h3>
                  <p style={{ color: "#64748b", fontSize: "0.8rem", lineHeight: 1.6, marginBottom: "0.75rem" }}>
                    {product.desc}
                  </p>

                  {/* Specs */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {product.specs.map((spec) => (
                      <span
                        key={spec}
                        className="px-2 py-0.5 rounded"
                        style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.15)", color: "#f59e0b", fontSize: "0.68rem", fontWeight: 600 }}
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between">
                    <span style={{ color: "#fff", fontWeight: 800, fontSize: "1rem" }}>{product.price}</span>
                    <Link
                      to="/contact"
                      className="flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all duration-200 hover:scale-105"
                      style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)", color: "#fff", fontSize: "0.78rem", fontWeight: 700 }}
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      Enquire
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Note */}
          <div
            className="mt-12 p-6 rounded-2xl text-center"
            style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.15)" }}
          >
            <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
              💡 <strong style={{ color: "#f59e0b" }}>Prices are indicative.</strong> Contact us for the latest pricing, bulk discounts, and full system quotes. We offer flexible payment plans.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 mt-4 px-6 py-3 rounded-xl transition-all duration-200 hover:scale-105"
              style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)", color: "#fff", fontWeight: 700 }}
            >
              Request Custom Quote <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
