import { useState } from "react";
import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, Sun } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    color: "#f59e0b",
    title: "Our Office",
    lines: ["Bole Road, Friendship Building", "3rd Floor, Office 302", "Addis Ababa, Ethiopia"],
  },
  {
    icon: Phone,
    color: "#10b981",
    title: "Call Us",
    lines: ["+251 911 123 456", "+251 922 789 012", "WhatsApp Available"],
  },
  {
    icon: Mail,
    color: "#6366f1",
    title: "Email Us",
    lines: ["info@ethiosolar.com", "sales@ethiosolar.com", "support@ethiosolar.com"],
  },
  {
    icon: Clock,
    color: "#f97316",
    title: "Working Hours",
    lines: ["Mon – Fri: 8:00 AM – 6:00 PM", "Saturday: 9:00 AM – 4:00 PM", "Sunday: Emergency only"],
  },
];

const systemTypes = [
  "Home Backup System",
  "Off-Grid Home System",
  "Commercial / Office",
  "Agricultural / Farm",
  "NGO / Non-Profit",
  "Government Project",
  "Solar Panels Only",
  "Batteries / Inverters",
  "Other",
];

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    systemType: "",
    budget: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const inputStyle = {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "10px",
    color: "#fff",
    fontSize: "0.9rem",
    padding: "12px 16px",
    width: "100%",
    outline: "none",
    transition: "border-color 0.2s",
  };

  const labelStyle = {
    color: "#94a3b8",
    fontSize: "0.82rem",
    fontWeight: 600,
    marginBottom: "6px",
    display: "block",
    letterSpacing: "0.03em",
  };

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
            CONTACT US
          </div>
          <h1 style={{ color: "#fff", fontSize: "3rem", fontWeight: 800, lineHeight: 1.1, marginBottom: "1rem" }}>
            Let's Talk Solar
          </h1>
          <p style={{ color: "#64748b", fontSize: "1.05rem", lineHeight: 1.8 }}>
            Get a free consultation and quote. Fill out the form or reach us directly — we respond within 24 hours.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 px-6" style={{ background: "#0d1220" }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {contactInfo.map((info) => (
              <div
                key={info.title}
                className="p-5 rounded-2xl"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: `${info.color}18`, border: `1px solid ${info.color}28` }}
                >
                  <info.icon className="w-5 h-5" style={{ color: info.color }} />
                </div>
                <h4 style={{ color: "#fff", fontWeight: 700, fontSize: "0.9rem", marginBottom: "0.75rem" }}>{info.title}</h4>
                {info.lines.map((line) => (
                  <p key={line} style={{ color: "#64748b", fontSize: "0.82rem", lineHeight: 1.7 }}>{line}</p>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-16 px-6" style={{ background: "#0a0e1a" }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div
              className="p-8 rounded-2xl"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <h2 style={{ color: "#fff", fontWeight: 800, fontSize: "1.5rem", marginBottom: "0.5rem" }}>
                Request a Free Quote
              </h2>
              <p style={{ color: "#64748b", fontSize: "0.875rem", marginBottom: "1.75rem" }}>
                Tell us about your energy needs and we'll design the perfect system for you.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-16 text-center"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                    style={{ background: "rgba(16,185,129,0.15)", border: "2px solid #10b981" }}
                  >
                    <CheckCircle className="w-8 h-8" style={{ color: "#10b981" }} />
                  </div>
                  <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "1.25rem", marginBottom: "0.75rem" }}>
                    Message Received!
                  </h3>
                  <p style={{ color: "#64748b", fontSize: "0.9rem", maxWidth: "360px", margin: "0 auto" }}>
                    Thank you for reaching out! Our solar expert will contact you within 24 hours with a free quote.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", systemType: "", budget: "", message: "" }); }}
                    className="mt-6 px-6 py-2.5 rounded-lg transition-all duration-200 hover:scale-105"
                    style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.3)", color: "#f59e0b", fontWeight: 600, cursor: "pointer" }}
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label style={labelStyle}>Full Name *</label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                        style={inputStyle}
                        onFocus={(e) => (e.target.style.borderColor = "rgba(245,158,11,0.5)")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Phone Number *</label>
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        placeholder="+251 9XX XXX XXX"
                        style={inputStyle}
                        onFocus={(e) => (e.target.style.borderColor = "rgba(245,158,11,0.5)")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={labelStyle}>Email Address</label>
                    <input
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      type="email"
                      placeholder="your@email.com"
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(245,158,11,0.5)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label style={labelStyle}>System Type *</label>
                      <select
                        name="systemType"
                        value={form.systemType}
                        onChange={handleChange}
                        required
                        style={{ ...inputStyle, cursor: "pointer" }}
                        onFocus={(e) => (e.target.style.borderColor = "rgba(245,158,11,0.5)")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                      >
                        <option value="" style={{ background: "#0d1220" }}>Select type...</option>
                        {systemTypes.map((t) => (
                          <option key={t} value={t} style={{ background: "#0d1220" }}>{t}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label style={labelStyle}>Budget Range (ETB)</label>
                      <select
                        name="budget"
                        value={form.budget}
                        onChange={handleChange}
                        style={{ ...inputStyle, cursor: "pointer" }}
                        onFocus={(e) => (e.target.style.borderColor = "rgba(245,158,11,0.5)")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                      >
                        <option value="" style={{ background: "#0d1220" }}>Select budget...</option>
                        {["Under 50,000", "50,000 – 150,000", "150,000 – 500,000", "500,000 – 1,000,000", "1,000,000+"].map((b) => (
                          <option key={b} value={b} style={{ background: "#0d1220" }}>{b} ETB</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label style={labelStyle}>Tell Us About Your Needs</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Describe your location, current power situation, what appliances you need to power, etc."
                      style={{ ...inputStyle, resize: "vertical" }}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(245,158,11,0.5)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center justify-center gap-2 w-full py-4 rounded-xl transition-all duration-200 hover:scale-[1.02]"
                    style={{
                      background: loading ? "rgba(245,158,11,0.5)" : "linear-gradient(135deg, #f59e0b, #f97316)",
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: "1rem",
                      cursor: loading ? "not-allowed" : "pointer",
                      boxShadow: "0 0 30px rgba(245,158,11,0.25)",
                      border: "none",
                    }}
                  >
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Send Message & Request Quote
                      </>
                    )}
                  </button>

                  <p style={{ color: "#475569", fontSize: "0.75rem", textAlign: "center" }}>
                    We respond within 24 hours. Your information is kept confidential.
                  </p>
                </form>
              )}
            </div>
          </motion.div>

          {/* Right sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {/* Map Placeholder */}
            <div
              className="rounded-2xl overflow-hidden flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", height: "260px", position: "relative" }}
            >
              {/* Decorative map background */}
              <div className="absolute inset-0" style={{
                background: `repeating-linear-gradient(
                  0deg,
                  transparent,
                  transparent 30px,
                  rgba(255,255,255,0.02) 30px,
                  rgba(255,255,255,0.02) 31px
                ), repeating-linear-gradient(
                  90deg,
                  transparent,
                  transparent 30px,
                  rgba(255,255,255,0.02) 30px,
                  rgba(255,255,255,0.02) 31px
                )`
              }} />
              <div className="text-center relative z-10">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3"
                  style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)", boxShadow: "0 0 30px rgba(245,158,11,0.4)" }}
                >
                  <MapPin className="w-7 h-7 text-white" />
                </div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: "0.95rem" }}>EthioSolar Showroom</div>
                <div style={{ color: "#64748b", fontSize: "0.82rem", marginTop: "0.25rem" }}>
                  Bole Road, Friendship Building<br />Addis Ababa, Ethiopia
                </div>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-3 px-4 py-1.5 rounded-lg transition-all duration-200 hover:scale-105"
                  style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.3)", color: "#f59e0b", fontSize: "0.78rem", fontWeight: 600 }}
                >
                  Open in Google Maps
                </a>
              </div>
            </div>

            {/* Why contact us */}
            <div
              className="p-6 rounded-2xl"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Sun className="w-5 h-5" style={{ color: "#f59e0b" }} />
                <h4 style={{ color: "#fff", fontWeight: 700, fontSize: "1rem" }}>What Happens Next?</h4>
              </div>
              <ul className="flex flex-col gap-3">
                {[
                  "We review your enquiry and contact you within 24hrs",
                  "Our engineer schedules a free site visit",
                  "We prepare a detailed custom system proposal",
                  "You approve and we begin installation",
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: "rgba(245,158,11,0.15)", color: "#f59e0b", fontSize: "0.7rem", fontWeight: 700 }}
                    >
                      {i + 1}
                    </div>
                    <span style={{ color: "#94a3b8", fontSize: "0.83rem", lineHeight: 1.6 }}>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/251911123456"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-3 p-4 rounded-2xl transition-all duration-200 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #128C7E, #25D366)",
                color: "#fff",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
