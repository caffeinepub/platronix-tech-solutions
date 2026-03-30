import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  AirVent,
  BatteryCharging,
  ChevronLeft,
  ChevronRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Plug,
  Sun,
  Twitter,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useSubmitInquiry } from "./hooks/useQueries";

const queryClient = new QueryClient();

const GOLD = "#D6B15A";
const NAVY_DARK = "#081A2A";
const NAVY_CARD = "#0C2236";
const NAVY_BORDER = "#22384C";
const TEXT_PRIMARY = "#EAF0F7";
const TEXT_MUTED = "#A9B6C6";

const navLinks = [
  { label: "Home", id: "hero" },
  { label: "Services", id: "services" },
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

const services = [
  {
    icon: <Zap className="w-7 h-7" />,
    title: "UPS Solutions",
    description:
      "Reliable Uninterruptible Power Supply systems to keep your operations running seamlessly during outages.",
    image: "/assets/generated/service-ups-inverter.dim_600x400.jpg",
  },
  {
    icon: <BatteryCharging className="w-7 h-7" />,
    title: "Inverters & Batteries",
    description:
      "High-performance inverters, solar inverters, and premium battery systems for homes and industries.",
    image: "/assets/generated/service-ups-inverter.dim_600x400.jpg",
  },
  {
    icon: <Sun className="w-7 h-7" />,
    title: "Solar Energy Systems",
    description:
      "Photovoltaic solar panels and complete solar installation solutions to harness clean, renewable energy.",
    image: "/assets/generated/service-solar-panels.dim_600x400.jpg",
  },
  {
    icon: <Plug className="w-7 h-7" />,
    title: "Electrical Accessories",
    description:
      "Conduits, switches, sockets, fans, lightings, geysers, plumbing accessories — all top-grade brands.",
    image: "/assets/generated/service-electrical-installation.dim_600x400.jpg",
  },
  {
    icon: <AirVent className="w-7 h-7" />,
    title: "Home & Industrial Appliances",
    description:
      "Air conditioners, coolers, induction cooktops, and industrial appliances supplied and installed.",
    image: "/assets/generated/project-ac-installation.dim_700x450.jpg",
  },
  {
    icon: <Wrench className="w-7 h-7" />,
    title: "Maintenance & Repair",
    description:
      "Expert preventive maintenance, rapid repairs, and AMC services to maximize equipment lifespan.",
    image: "/assets/generated/service-electrical-installation.dim_600x400.jpg",
  },
];

const projects = [
  {
    title: "Commercial Solar Installation",
    description:
      "5kW rooftop solar system delivering clean energy for a commercial complex in Nagpur.",
    gradient: "linear-gradient(135deg, #0a2a1a 0%, #0d4a2a 50%, #1a6b3a 100%)",
    tag: "Solar",
    image: "/assets/generated/project-solar-installation.dim_700x450.jpg",
  },
  {
    title: "Power Distribution Setup",
    description:
      "Industrial power panel installation with advanced load balancing and protection systems.",
    gradient: "linear-gradient(135deg, #0a1a2e 0%, #0d2e4a 50%, #1a4a6b 100%)",
    tag: "Electrical",
    image: "/assets/generated/project-home-wiring.dim_700x450.jpg",
  },
  {
    title: "UPS Data Center Solution",
    description:
      "Mission-critical uninterrupted power supply deployed for a multi-server data centre.",
    gradient: "linear-gradient(135deg, #1a0a2a 0%, #2e0d4a 50%, #4a1a6b 100%)",
    tag: "UPS",
    image: "/assets/generated/project-ups-installation.dim_700x450.jpg",
  },
  {
    title: "Residential Electrical Wiring",
    description:
      "Complete home wiring project including conduits, switches, fans, and LED lighting.",
    gradient: "linear-gradient(135deg, #2a1a0a 0%, #4a2e0d 50%, #6b4a1a 100%)",
    tag: "Wiring",
    image: "/assets/generated/project-ac-installation.dim_700x450.jpg",
  },
];

function PlatronixLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const h = size === "sm" ? 36 : size === "lg" ? 56 : 44;
  return (
    <img
      src="/assets/generated/platronix-logo-transparent.dim_400x200.png"
      alt="Platronix Tech & Solutions"
      style={{ height: h, width: "auto", objectFit: "contain" }}
    />
  );
}

function PlatronixApp() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [projectIndex, setProjectIndex] = useState(0);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const { mutate: submitInquiry, isPending, isSuccess } = useSubmitInquiry();
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!form.name.trim()) errors.name = "Name is required";
    if (!form.email.trim()) errors.email = "Email is required";
    else if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.email))
      errors.email = "Enter a valid email";
    if (!form.message.trim()) errors.message = "Message is required";
    return errors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    setFormErrors({});
    submitInquiry(
      {
        name: form.name,
        email: form.email,
        phone: form.phone,
        company: "",
        message: form.message,
      },
      {
        onSuccess: () => {
          toast.success(
            "Your inquiry has been submitted! We'll be in touch shortly.",
          );
          setForm({ name: "", email: "", phone: "", message: "" });
        },
        onError: () => toast.error("Failed to submit. Please try again."),
      },
    );
  };

  const prevProject = () =>
    setProjectIndex((i) => (i - 1 + projects.length) % projects.length);
  const nextProject = () => setProjectIndex((i) => (i + 1) % projects.length);

  // Show 2 visible projects on desktop (current + next)
  const visibleProjects = [0, 1, 2, 3].map(
    (offset) => projects[(projectIndex + offset) % projects.length],
  );

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: NAVY_DARK, color: TEXT_PRIMARY }}
    >
      {/* ── HEADER ──────────────────────────────────────────────── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? `${NAVY_DARK}f0` : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled
            ? `1px solid ${NAVY_BORDER}`
            : "1px solid transparent",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <button
            type="button"
            onClick={() => scrollTo("hero")}
            className="flex items-center"
            data-ocid="nav.link"
          >
            <PlatronixLogo />
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-sm font-medium transition-colors hover:text-yellow-400 relative group"
                style={{ color: TEXT_MUTED }}
                data-ocid="nav.link"
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full"
                  style={{ background: GOLD }}
                />
              </button>
            ))}
          </nav>

          <div className="hidden md:block">
            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="px-5 py-2 text-sm font-bold uppercase tracking-wider transition-all duration-200 hover:brightness-110"
              style={{
                background: GOLD,
                color: NAVY_DARK,
                borderRadius: "4px",
                letterSpacing: "0.08em",
              }}
              data-ocid="nav.primary_button"
            >
              Request Quote
            </button>
          </div>

          <button
            type="button"
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
            style={{ color: TEXT_PRIMARY }}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
              style={{
                background: NAVY_CARD,
                borderBottom: `1px solid ${NAVY_BORDER}`,
              }}
            >
              <div className="px-4 py-4 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <button
                    type="button"
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className="text-sm font-medium text-left py-2 transition-colors"
                    style={{ color: TEXT_MUTED }}
                    data-ocid="nav.link"
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => scrollTo("contact")}
                  className="py-2.5 font-bold text-sm uppercase tracking-wider mt-2"
                  style={{
                    background: GOLD,
                    color: NAVY_DARK,
                    borderRadius: "4px",
                  }}
                  data-ocid="nav.primary_button"
                >
                  Request Quote
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* ── HERO ──────────────────────────────────────────────── */}
        <section
          id="hero"
          ref={heroRef}
          className="relative min-h-screen flex items-center pt-16 overflow-hidden circuit-bg"
          style={{
            background: `linear-gradient(135deg, ${NAVY_DARK} 0%, #04121E 100%)`,
          }}
        >
          {/* Glowing orbs */}
          <div
            className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none"
            style={{
              background: `radial-gradient(circle, ${GOLD}18 0%, transparent 70%)`,
            }}
          />
          <div
            className="absolute bottom-1/4 left-1/3 w-72 h-72 rounded-full blur-3xl pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, #1A4A8A18 0%, transparent 70%)",
            }}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left text */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <div
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6"
                  style={{
                    background: `${GOLD}20`,
                    color: GOLD,
                    border: `1px solid ${GOLD}40`,
                  }}
                >
                  <Zap className="w-3.5 h-3.5" />
                  Nagpur's Trusted Tech Partner
                </div>

                <h1
                  className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6"
                  style={{ color: TEXT_PRIMARY }}
                >
                  Powering{" "}
                  <span style={{ color: GOLD }} className="gold-glow-text">
                    Reliable
                  </span>
                  <br />
                  Electrical &amp;{" "}
                  <span style={{ color: GOLD }} className="gold-glow-text">
                    Technical
                  </span>
                  <br />
                  Solutions
                </h1>

                <p
                  className="text-base mb-8 leading-relaxed max-w-lg"
                  style={{ color: TEXT_MUTED }}
                >
                  From UPS systems and solar panels to complete electrical
                  installations — Platronix Tech &amp; Solutions delivers
                  premium quality products and expert services across Nagpur and
                  Maharashtra.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-12">
                  <button
                    type="button"
                    onClick={() => scrollTo("services")}
                    className="px-7 py-3 font-bold text-sm uppercase tracking-wider transition-all hover:brightness-110 gold-glow"
                    style={{
                      background: GOLD,
                      color: NAVY_DARK,
                      borderRadius: "4px",
                    }}
                    data-ocid="hero.primary_button"
                  >
                    Explore Services
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo("about")}
                    className="px-7 py-3 font-bold text-sm uppercase tracking-wider transition-all hover:bg-white/10"
                    style={{
                      color: GOLD,
                      border: `1.5px solid ${GOLD}80`,
                      borderRadius: "4px",
                      background: "transparent",
                    }}
                    data-ocid="hero.secondary_button"
                  >
                    Learn More
                  </button>
                </div>

                {/* Stats */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.4 }}
                  className="grid grid-cols-2 sm:grid-cols-4 gap-6"
                >
                  {[
                    { value: "500+", label: "Projects Done" },
                    { value: "10+", label: "Years Experience" },
                    { value: "300+", label: "Happy Clients" },
                    { value: "24/7", label: "Support" },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center sm:text-left">
                      <div
                        className="text-2xl font-extrabold"
                        style={{ color: GOLD }}
                      >
                        {stat.value}
                      </div>
                      <div
                        className="text-xs uppercase tracking-wider mt-0.5"
                        style={{ color: TEXT_MUTED }}
                      >
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Right visual panel */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="hidden lg:flex items-center justify-center"
              >
                <div
                  className="relative w-full max-w-md aspect-square rounded-2xl overflow-hidden"
                  style={{
                    border: `2px solid ${GOLD}40`,
                    boxShadow: `0 0 60px ${GOLD}20`,
                  }}
                >
                  <img
                    src="/assets/generated/hero-electrical-professionals.dim_1200x600.jpg"
                    alt="Platronix electrical professionals"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(to top, ${NAVY_DARK}CC 0%, transparent 60%)`,
                    }}
                  />
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="font-bold text-base" style={{ color: GOLD }}>
                      Certified Professionals
                    </p>
                    <p
                      className="text-xs mt-1"
                      style={{ color: "rgba(255,255,255,0.75)" }}
                    >
                      Serving Nagpur since 2014 — 500+ satisfied clients
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
            style={{ color: `${GOLD}80` }}
          >
            <div
              className="w-px h-8"
              style={{
                background: `linear-gradient(to bottom, transparent, ${GOLD}60)`,
              }}
            />
            <ChevronRight className="w-4 h-4 rotate-90" />
          </motion.div>
        </section>

        {/* ── SERVICES ──────────────────────────────────────────── */}
        <section
          id="services"
          className="py-24"
          style={{
            background: `linear-gradient(180deg, #04121E 0%, ${NAVY_CARD} 100%)`,
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-14"
            >
              <span
                className="text-xs font-bold tracking-widest uppercase"
                style={{ color: GOLD }}
              >
                What We Offer
              </span>
              <h2
                className="text-3xl md:text-4xl font-extrabold mt-2 mb-4"
                style={{ color: TEXT_PRIMARY }}
              >
                Our Comprehensive Services
              </h2>
              <div
                className="w-16 h-0.5 mx-auto"
                style={{ background: GOLD }}
              />
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((svc, i) => (
                <motion.div
                  key={svc.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group rounded-xl transition-all duration-300 hover:gold-glow cursor-pointer overflow-hidden"
                  style={{
                    background: NAVY_CARD,
                    border: `1px solid ${NAVY_BORDER}`,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor =
                      `${GOLD}60`;
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      `0 0 24px ${GOLD}20`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor =
                      NAVY_BORDER;
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      "none";
                  }}
                  data-ocid={`services.item.${i + 1}`}
                >
                  {svc.image && (
                    <div className="h-44 overflow-hidden relative">
                      <img
                        src={svc.image}
                        alt={svc.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background: `linear-gradient(to top, ${NAVY_CARD}CC 0%, transparent 60%)`,
                        }}
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                      style={{
                        background: `${GOLD}18`,
                        color: GOLD,
                        border: `1px solid ${GOLD}30`,
                      }}
                    >
                      {svc.icon}
                    </div>
                    <h3
                      className="font-bold text-base mb-2"
                      style={{ color: TEXT_PRIMARY }}
                    >
                      {svc.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed mb-4"
                      style={{ color: TEXT_MUTED }}
                    >
                      {svc.description}
                    </p>
                    <button
                      type="button"
                      className="flex items-center gap-1 text-sm font-semibold transition-all group-hover:gap-2"
                      style={{ color: GOLD }}
                      data-ocid={`services.link.${i + 1}`}
                    >
                      View Details <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ABOUT ─────────────────────────────────────────────── */}
        <section id="about" className="py-24" style={{ background: NAVY_DARK }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Left image collage */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="relative h-96 lg:h-[480px]"
              >
                {/* Main panel */}
                <div
                  className="absolute top-0 left-0 w-3/4 h-3/4 rounded-2xl overflow-hidden"
                  style={{ border: `1px solid ${NAVY_BORDER}` }}
                >
                  <img
                    src="/assets/generated/about-team-professionals.dim_800x500.jpg"
                    alt="Platronix professional team"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(4,18,30,0.7) 0%, transparent 60%)",
                    }}
                  />
                  <div
                    className="absolute bottom-4 left-4 px-3 py-1.5 rounded text-xs font-bold"
                    style={{ background: `${GOLD}CC`, color: NAVY_DARK }}
                  >
                    Our Expert Team
                  </div>
                </div>
                {/* Secondary panel */}
                <div
                  className="absolute bottom-0 right-0 w-2/3 h-2/3 rounded-2xl overflow-hidden"
                  style={{ border: `2px solid ${GOLD}40` }}
                >
                  <img
                    src="/assets/generated/service-electrical-installation.dim_600x400.jpg"
                    alt="Electrical installation work"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(4,18,30,0.7) 0%, transparent 60%)",
                    }}
                  />
                  <div
                    className="absolute bottom-4 left-4 px-3 py-1.5 rounded text-xs font-bold"
                    style={{ background: `${GOLD}CC`, color: NAVY_DARK }}
                  >
                    Quality Installations
                  </div>
                </div>
                {/* Badge */}
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full flex flex-col items-center justify-center z-10 gold-glow"
                  style={{ background: GOLD }}
                >
                  <span
                    className="text-xl font-extrabold"
                    style={{ color: NAVY_DARK }}
                  >
                    10+
                  </span>
                  <span
                    className="text-[8px] font-bold uppercase"
                    style={{ color: NAVY_DARK }}
                  >
                    Years
                  </span>
                </div>
              </motion.div>

              {/* Right text */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <span
                  className="text-xs font-bold tracking-widest uppercase"
                  style={{ color: GOLD }}
                >
                  About Platronix
                </span>
                <h2
                  className="text-3xl md:text-4xl font-extrabold mt-2 mb-5 leading-tight"
                  style={{ color: TEXT_PRIMARY }}
                >
                  Excellence in Electrical &amp; Technical Solutions
                </h2>
                <p
                  className="text-sm leading-relaxed mb-5"
                  style={{ color: TEXT_MUTED }}
                >
                  Platronix Tech &amp; Solutions is a trusted provider of
                  electrical and technical services in Nagpur, Maharashtra. We
                  supply, install, and service a wide range of electrical
                  products including UPS systems, inverters, solar panels,
                  appliances, and more.
                </p>
                <p
                  className="text-sm leading-relaxed mb-8"
                  style={{ color: TEXT_MUTED }}
                >
                  Led by Vijay S Bukanam, our team brings deep expertise and
                  genuine commitment to quality — ensuring every project meets
                  the highest standards of safety and reliability.
                </p>

                <ul className="space-y-3 mb-8">
                  {[
                    "Premium quality UPS, inverters & solar systems",
                    "Certified electrical installation & wiring",
                    "All major appliance brands supplied & serviced",
                    "Prompt, professional maintenance support",
                    "Serving residential, commercial & industrial clients",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm"
                      style={{ color: TEXT_MUTED }}
                    >
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold"
                        style={{ background: `${GOLD}25`, color: GOLD }}
                      >
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => scrollTo("contact")}
                  className="px-7 py-3 font-bold text-sm uppercase tracking-wider transition-all hover:brightness-110"
                  style={{
                    background: GOLD,
                    color: NAVY_DARK,
                    borderRadius: "4px",
                  }}
                  data-ocid="about.primary_button"
                >
                  Get in Touch
                </button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── PROJECTS ──────────────────────────────────────────── */}
        <section
          id="projects"
          className="py-24"
          style={{
            background: `linear-gradient(180deg, ${NAVY_DARK} 0%, #04121E 100%)`,
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span
                  className="text-xs font-bold tracking-widest uppercase"
                  style={{ color: GOLD }}
                >
                  Our Work
                </span>
                <h2
                  className="text-3xl md:text-4xl font-extrabold mt-2"
                  style={{ color: TEXT_PRIMARY }}
                >
                  Featured Projects Gallery
                </h2>
              </motion.div>
              {/* Carousel controls */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={prevProject}
                  className="w-10 h-10 rounded-lg flex items-center justify-center transition-all"
                  style={{
                    background: NAVY_CARD,
                    border: `1px solid ${NAVY_BORDER}`,
                    color: GOLD,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor =
                      GOLD;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor =
                      NAVY_BORDER;
                  }}
                  data-ocid="projects.pagination_prev"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextProject}
                  className="w-10 h-10 rounded-lg flex items-center justify-center transition-all"
                  style={{ background: GOLD, color: NAVY_DARK }}
                  data-ocid="projects.pagination_next"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {visibleProjects.map((project, i) => (
                <motion.div
                  key={`${project.title}-${projectIndex}-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="rounded-xl overflow-hidden group cursor-pointer"
                  style={{ border: `1px solid ${NAVY_BORDER}` }}
                  data-ocid={`projects.item.${i + 1}`}
                >
                  {/* Project image */}
                  <div className="h-44 relative overflow-hidden">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        className="w-full h-full transition-transform duration-300 group-hover:scale-105"
                        style={{ background: project.gradient }}
                      />
                    )}
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(4,18,30,0.6) 0%, transparent 50%)",
                      }}
                    />
                    <div
                      className="absolute top-3 left-3 px-2.5 py-1 rounded text-xs font-bold"
                      style={{ background: `${GOLD}CC`, color: NAVY_DARK }}
                    >
                      {project.tag}
                    </div>
                  </div>
                  <div className="p-4" style={{ background: NAVY_CARD }}>
                    <h3
                      className="font-bold text-sm mb-1.5"
                      style={{ color: TEXT_PRIMARY }}
                    >
                      {project.title}
                    </h3>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: TEXT_MUTED }}
                    >
                      {project.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONTACT ───────────────────────────────────────────── */}
        <section
          id="contact"
          className="py-24"
          style={{ background: NAVY_CARD }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-14"
            >
              <span
                className="text-xs font-bold tracking-widest uppercase"
                style={{ color: GOLD }}
              >
                Reach Out
              </span>
              <h2
                className="text-3xl md:text-4xl font-extrabold mt-2 mb-4"
                style={{ color: TEXT_PRIMARY }}
              >
                Get In Touch
              </h2>
              <div
                className="w-16 h-0.5 mx-auto"
                style={{ background: GOLD }}
              />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Left: Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex flex-col gap-8"
              >
                <div>
                  <h3
                    className="text-lg font-bold mb-6"
                    style={{ color: TEXT_PRIMARY }}
                  >
                    Contact Information
                  </h3>
                  <div className="space-y-5">
                    <a
                      href="tel:+918856942633"
                      className="flex gap-4 group"
                      data-ocid="contact.link"
                    >
                      <div
                        className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-105"
                        style={{
                          background: `${GOLD}20`,
                          color: GOLD,
                          border: `1px solid ${GOLD}30`,
                        }}
                      >
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <div
                          className="text-xs font-semibold uppercase tracking-wider mb-0.5"
                          style={{ color: `${TEXT_MUTED}90` }}
                        >
                          Phone / Mobile
                        </div>
                        <div
                          className="text-sm font-medium"
                          style={{ color: TEXT_PRIMARY }}
                        >
                          +91 88569 42633
                        </div>
                      </div>
                    </a>

                    <a
                      href="mailto:bukanamvijay@gmail.com"
                      className="flex gap-4 group"
                      data-ocid="contact.link"
                    >
                      <div
                        className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-105"
                        style={{
                          background: `${GOLD}20`,
                          color: GOLD,
                          border: `1px solid ${GOLD}30`,
                        }}
                      >
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <div
                          className="text-xs font-semibold uppercase tracking-wider mb-0.5"
                          style={{ color: `${TEXT_MUTED}90` }}
                        >
                          Email
                        </div>
                        <div
                          className="text-sm font-medium"
                          style={{ color: TEXT_PRIMARY }}
                        >
                          bukanamvijay@gmail.com
                        </div>
                      </div>
                    </a>

                    <div className="flex gap-4">
                      <div
                        className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{
                          background: `${GOLD}20`,
                          color: GOLD,
                          border: `1px solid ${GOLD}30`,
                        }}
                      >
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <div
                          className="text-xs font-semibold uppercase tracking-wider mb-0.5"
                          style={{ color: `${TEXT_MUTED}90` }}
                        >
                          Address
                        </div>
                        <div
                          className="text-sm leading-relaxed"
                          style={{ color: TEXT_PRIMARY }}
                        >
                          Flat No. 102, A-Block, Darbari Apartment,
                          <br />
                          Nelson Mandela Square, Raj Nagar,
                          <br />
                          Chindwara Katol Road, Nagpur, Maharashtra
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* WhatsApp CTA */}
                <a
                  href="https://wa.me/918856942633?text=Hello%20Platronix%2C%20I%20need%20your%20services"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-4 rounded-xl font-bold text-sm transition-all hover:brightness-110 w-fit"
                  style={{ background: "#25D366", color: "#fff" }}
                  data-ocid="contact.primary_button"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </a>

                {/* Business info card */}
                <div
                  className="p-5 rounded-xl"
                  style={{
                    background: NAVY_DARK,
                    border: `1px solid ${NAVY_BORDER}`,
                  }}
                >
                  <p className="text-sm font-bold mb-1" style={{ color: GOLD }}>
                    Vijay S Bukanam
                  </p>
                  <p className="text-xs" style={{ color: TEXT_MUTED }}>
                    Proprietor, Platronix Tech &amp; Solutions
                  </p>
                  <p className="text-xs mt-2" style={{ color: TEXT_MUTED }}>
                    Nagpur, Maharashtra, India
                  </p>
                </div>
              </motion.div>

              {/* Right: Form */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-2xl p-7"
                style={{
                  background: NAVY_DARK,
                  border: `1px solid ${NAVY_BORDER}`,
                }}
                data-ocid="contact.panel"
              >
                {isSuccess ? (
                  <div
                    className="flex flex-col items-center justify-center h-full py-16 text-center"
                    data-ocid="contact.success_state"
                  >
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center mb-4 gold-glow"
                      style={{ background: `${GOLD}25`, color: GOLD }}
                    >
                      <Zap className="w-8 h-8" />
                    </div>
                    <h3
                      className="text-xl font-bold mb-2"
                      style={{ color: TEXT_PRIMARY }}
                    >
                      Message Sent!
                    </h3>
                    <p style={{ color: TEXT_MUTED }} className="text-sm">
                      Thank you for reaching out to Platronix. Vijay will
                      contact you shortly.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <h3
                      className="text-lg font-bold mb-1"
                      style={{ color: TEXT_PRIMARY }}
                    >
                      Send a Message
                    </h3>
                    <p className="text-xs mb-4" style={{ color: TEXT_MUTED }}>
                      Fill in the form and we'll get back to you promptly.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label
                          htmlFor="name"
                          className="text-xs font-semibold uppercase tracking-wider mb-1.5 block"
                          style={{ color: TEXT_MUTED }}
                        >
                          Full Name <span style={{ color: "#ff6b6b" }}>*</span>
                        </Label>
                        <Input
                          id="name"
                          placeholder="Your name"
                          value={form.name}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, name: e.target.value }))
                          }
                          className="border-border bg-card text-foreground placeholder:text-muted-foreground"
                          style={{
                            borderColor: formErrors.name
                              ? "#ff6b6b"
                              : undefined,
                          }}
                          data-ocid="contact.input"
                        />
                        {formErrors.name && (
                          <p
                            className="text-xs mt-1"
                            style={{ color: "#ff6b6b" }}
                            data-ocid="contact.error_state"
                          >
                            {formErrors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <Label
                          htmlFor="email"
                          className="text-xs font-semibold uppercase tracking-wider mb-1.5 block"
                          style={{ color: TEXT_MUTED }}
                        >
                          Email <span style={{ color: "#ff6b6b" }}>*</span>
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your@email.com"
                          value={form.email}
                          onChange={(e) =>
                            setForm((p) => ({ ...p, email: e.target.value }))
                          }
                          className="border-border bg-card text-foreground placeholder:text-muted-foreground"
                          style={{
                            borderColor: formErrors.email
                              ? "#ff6b6b"
                              : undefined,
                          }}
                          data-ocid="contact.input"
                        />
                        {formErrors.email && (
                          <p
                            className="text-xs mt-1"
                            style={{ color: "#ff6b6b" }}
                            data-ocid="contact.error_state"
                          >
                            {formErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <Label
                        htmlFor="phone"
                        className="text-xs font-semibold uppercase tracking-wider mb-1.5 block"
                        style={{ color: TEXT_MUTED }}
                      >
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, phone: e.target.value }))
                        }
                        className="border-border bg-card text-foreground placeholder:text-muted-foreground"
                        data-ocid="contact.input"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="message"
                        className="text-xs font-semibold uppercase tracking-wider mb-1.5 block"
                        style={{ color: TEXT_MUTED }}
                      >
                        Message <span style={{ color: "#ff6b6b" }}>*</span>
                      </Label>
                      <Textarea
                        id="message"
                        rows={5}
                        placeholder="Tell us about your requirement..."
                        value={form.message}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, message: e.target.value }))
                        }
                        className="border-border bg-card text-foreground placeholder:text-muted-foreground resize-none"
                        style={{
                          borderColor: formErrors.message
                            ? "#ff6b6b"
                            : undefined,
                        }}
                        data-ocid="contact.textarea"
                      />
                      {formErrors.message && (
                        <p
                          className="text-xs mt-1"
                          style={{ color: "#ff6b6b" }}
                          data-ocid="contact.error_state"
                        >
                          {formErrors.message}
                        </p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      disabled={isPending}
                      className="w-full font-bold uppercase tracking-wider py-3 transition-all hover:brightness-110"
                      style={{ background: GOLD, color: NAVY_DARK }}
                      data-ocid="contact.submit_button"
                    >
                      {isPending ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ────────────────────────────────────────────── */}
      <footer
        style={{ background: "#04121E", borderTop: `1px solid ${NAVY_BORDER}` }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10"
            style={{ borderBottom: `1px solid ${NAVY_BORDER}` }}
          >
            {/* Brand */}
            <div className="lg:col-span-1">
              <PlatronixLogo size="sm" />
              <p
                className="text-sm mt-4 leading-relaxed"
                style={{ color: TEXT_MUTED }}
              >
                Your reliable partner for UPS, inverters, solar panels,
                electrical accessories, appliances, and maintenance in Nagpur,
                Maharashtra.
              </p>
              <div className="flex gap-3 mt-5">
                {[
                  { icon: <Facebook className="w-4 h-4" />, label: "Facebook" },
                  { icon: <Twitter className="w-4 h-4" />, label: "Twitter" },
                  { icon: <Linkedin className="w-4 h-4" />, label: "LinkedIn" },
                  {
                    icon: <Instagram className="w-4 h-4" />,
                    label: "Instagram",
                  },
                ].map((s) => (
                  <a
                    key={s.label}
                    href="/"
                    aria-label={s.label}
                    className="w-8 h-8 rounded-md flex items-center justify-center transition-all hover:scale-110"
                    style={{
                      background: NAVY_CARD,
                      color: TEXT_MUTED,
                      border: `1px solid ${NAVY_BORDER}`,
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.color = GOLD;
                      (e.currentTarget as HTMLAnchorElement).style.borderColor =
                        `${GOLD}50`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.color =
                        TEXT_MUTED;
                      (e.currentTarget as HTMLAnchorElement).style.borderColor =
                        NAVY_BORDER;
                    }}
                    data-ocid="nav.link"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h5
                className="text-xs font-bold uppercase tracking-widest mb-4"
                style={{ color: GOLD }}
              >
                Quick Links
              </h5>
              <ul className="space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => scrollTo(link.id)}
                      className="text-sm transition-colors hover:text-yellow-400"
                      style={{ color: TEXT_MUTED }}
                      data-ocid="nav.link"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h5
                className="text-xs font-bold uppercase tracking-widest mb-4"
                style={{ color: GOLD }}
              >
                Services
              </h5>
              <ul className="space-y-2.5">
                {services.map((svc) => (
                  <li key={svc.title}>
                    <button
                      type="button"
                      onClick={() => scrollTo("services")}
                      className="text-sm transition-colors hover:text-yellow-400 text-left"
                      style={{ color: TEXT_MUTED }}
                      data-ocid="nav.link"
                    >
                      {svc.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h5
                className="text-xs font-bold uppercase tracking-widest mb-4"
                style={{ color: GOLD }}
              >
                Contact
              </h5>
              <div className="space-y-3 text-sm" style={{ color: TEXT_MUTED }}>
                <div className="flex items-start gap-2">
                  <MapPin
                    className="w-4 h-4 mt-0.5 flex-shrink-0"
                    style={{ color: GOLD }}
                  />
                  <span>Nagpur, Maharashtra, India</span>
                </div>
                <a
                  href="tel:+918856942633"
                  className="flex items-center gap-2 hover:text-yellow-400 transition-colors"
                >
                  <Phone
                    className="w-4 h-4 flex-shrink-0"
                    style={{ color: GOLD }}
                  />
                  +91 88569 42633
                </a>
                <a
                  href="mailto:bukanamvijay@gmail.com"
                  className="flex items-center gap-2 hover:text-yellow-400 transition-colors"
                >
                  <Mail
                    className="w-4 h-4 flex-shrink-0"
                    style={{ color: GOLD }}
                  />
                  bukanamvijay@gmail.com
                </a>
                <a
                  href="https://wa.me/918856942633?text=Hello%20Platronix%2C%20I%20need%20your%20services"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-medium"
                  style={{ color: "#25D366" }}
                >
                  <MessageCircle className="w-4 h-4 flex-shrink-0" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs" style={{ color: `${TEXT_MUTED}60` }}>
              © {new Date().getFullYear()} Platronix Tech &amp; Solutions. All
              rights reserved.
            </p>
            <p className="text-xs" style={{ color: `${TEXT_MUTED}60` }}>
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:opacity-80 transition-opacity"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      <Toaster position="top-right" richColors />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <PlatronixApp />
    </QueryClientProvider>
  );
}
