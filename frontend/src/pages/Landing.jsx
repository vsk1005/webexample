import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Menu,
  X,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  GraduationCap,
  Code2,
  Lightbulb,
  ListChecks,
  Sparkles,
  BrainCircuit,
  ChartLine,
  ShieldCheck,
  CloudCog,
  BarChart3,
  Terminal,
  Cpu,
  BadgeCheck,
  UserCog,
  Wrench,
  Settings2,
  Award,
  MonitorPlay,
  Building2,
  Video,
  School,
  Rocket,
  CheckCircle2,
  Send,
  Quote,
  ChevronRight,
  Calendar,
  Globe2,
  Star,
} from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import {
  COMPANY,
  STATS,
  CLIENTS,
  SERVICES,
  FEATURED_PROGRAMS,
  CATALOG,
  USPS,
  MODES,
  TESTIMONIALS,
  PROCESS,
} from "@/data/site";

const ICONS = {
  GraduationCap, Code2, Lightbulb, ListChecks, Sparkles, BrainCircuit, ChartLine,
  ShieldCheck, CloudCog, BarChart3, Terminal, Cpu, BadgeCheck, UserCog, Wrench,
  Settings2, Award, MonitorPlay, Building2, Video, School, Rocket,
};

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Training", href: "#trainings" },
  { label: "Why Us", href: "#why" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

// ----- Navbar -----
const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      data-testid="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-vk-brown/95 backdrop-blur-md shadow-lg" : "bg-vk-brown"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
        <a href="#home" data-testid="logo-link" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-md bg-vk-orange flex items-center justify-center text-white font-black text-lg">
            V
          </div>
          <span className="text-white font-black text-xl tracking-wider">
            VIGSHAKRI
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-9">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s/g, "-")}`}
              className="nav-link text-white/90 hover:text-white text-sm font-bold tracking-wider uppercase"
            >
              {l.label}
            </a>
          ))}
          <a href="#inquiry" data-testid="nav-cta-button" className="btn-primary">
            Get a Quote <ArrowRight size={16} />
          </a>
        </div>

        <button
          data-testid="mobile-menu-toggle"
          className="lg:hidden text-white"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div data-testid="mobile-menu" className="lg:hidden bg-vk-brown border-t border-white/10">
          <div className="px-6 py-5 flex flex-col gap-4">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-white/90 font-bold uppercase tracking-wider text-sm"
                data-testid={`mobile-nav-${l.label.toLowerCase()}`}
              >
                {l.label}
              </a>
            ))}
            <a href="#inquiry" onClick={() => setOpen(false)} className="btn-primary justify-center" data-testid="mobile-cta-button">
              Get a Quote <ArrowRight size={16} />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

// ----- Hero -----
const Hero = () => {
  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative min-h-screen flex items-center pt-24 overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1920&q=80')",
        }}
      />
      <div className="absolute inset-0 hero-overlay" />
      <div className="absolute inset-0 grain" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <div className="hrdf-badge mb-6" data-testid="hero-hrdf-badge">
            <BadgeCheck size={16} /> HRD Corp Registered & Claimable
          </div>

          <h1
            data-testid="hero-heading"
            className="text-white text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Malaysia&apos;s Trusted{" "}
            <span style={{ color: "var(--vk-yellow)" }}>IT Training</span> Partner
            Since 2000
          </h1>

          <p
            data-testid="hero-subtext"
            className="text-white/90 text-lg md:text-xl mt-7 max-w-2xl leading-relaxed"
          >
            We empower professionals and organizations with future-ready skills in AI, Data,
            Cloud, Cybersecurity & more — through hands-on, customizable programs delivered
            by industry experts.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#inquiry" data-testid="hero-cta-quote" className="btn-primary">
              Request a Training Quote <ArrowRight size={16} />
            </a>
            <a href="#trainings" data-testid="hero-cta-explore" className="btn-outline">
              Explore Programs
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-6 text-white/90 text-sm">
            <div className="flex items-center gap-2" data-testid="hero-trust-1">
              <CheckCircle2 className="text-yellow-300" size={18} /> 25+ Years of Experience
            </div>
            <div className="flex items-center gap-2" data-testid="hero-trust-2">
              <CheckCircle2 className="text-yellow-300" size={18} /> 10,000+ Trained
            </div>
            <div className="flex items-center gap-2" data-testid="hero-trust-3">
              <CheckCircle2 className="text-yellow-300" size={18} /> Government & GLC Clients
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// ----- Stats Strip -----
const Stats = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section data-testid="stats-section" ref={ref} className="bg-vk-orange py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="text-center text-white"
            data-testid={`stat-${i}`}
          >
            <div className="text-4xl md:text-5xl font-black" style={{ fontFamily: "Montserrat" }}>
              {s.value}
            </div>
            <div className="mt-2 text-sm md:text-base font-semibold uppercase tracking-wider opacity-95">
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

// ----- Trusted By marquee -----
const TrustedBy = () => (
  <section data-testid="trusted-section" className="bg-white py-14 border-b border-vk-cream-deep">
    <div className="max-w-7xl mx-auto px-6 lg:px-10">
      <p className="text-center text-vk-brown/60 text-xs font-bold uppercase tracking-[0.25em] mb-8">
        Trusted by Malaysia&apos;s Leading Organizations
      </p>
      <div className="overflow-hidden">
        <div className="marquee-track">
          {[...CLIENTS, ...CLIENTS].map((c, i) => (
            <div
              key={i}
              data-testid={`client-logo-${i}`}
              className="px-10 flex-shrink-0 text-vk-brown/70 font-black text-xl tracking-wider whitespace-nowrap"
              style={{ fontFamily: "Montserrat" }}
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// ----- Services -----
const Services = () => (
  <section id="services" data-testid="services-section" className="py-24 bg-vk-cream">
    <div className="max-w-7xl mx-auto px-6 lg:px-10">
      <div className="text-center mb-14">
        <p className="text-vk-orange text-sm font-bold uppercase tracking-[0.25em] mb-3">
          What We Do
        </p>
        <h2 className="section-heading center text-4xl md:text-5xl">
          End-to-End IT Services
        </h2>
        <p className="text-vk-brown/70 max-w-2xl mx-auto text-lg mt-4">
          Four decades of combined expertise across training, development and consulting —
          all under one trusted roof.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SERVICES.map((s, i) => {
          const Icon = ICONS[s.icon];
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="course-card bg-white p-8 rounded-lg border border-vk-cream-deep"
              data-testid={`service-card-${i}`}
            >
              <div className="w-14 h-14 rounded-lg bg-vk-orange/10 flex items-center justify-center mb-5">
                <Icon className="text-vk-orange" size={28} />
              </div>
              <h3 className="text-xl font-black mb-3" style={{ fontFamily: "Montserrat" }}>
                {s.title}
              </h3>
              <p className="text-vk-brown/70 leading-relaxed text-sm">{s.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

// ----- Featured Trainings -----
const FeaturedTrainings = () => (
  <section id="trainings" data-testid="featured-trainings-section" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6 lg:px-10">
      <div className="flex flex-wrap items-end justify-between mb-12 gap-6">
        <div>
          <p className="text-vk-orange text-sm font-bold uppercase tracking-[0.25em] mb-3">
            Most In-Demand Programs
          </p>
          <h2 className="section-heading text-4xl md:text-5xl">
            Featured Training Programs
          </h2>
          <p className="text-vk-brown/70 max-w-2xl mt-4 text-lg">
            The skills Malaysian industries are hiring for, right now — taught by practitioners.
          </p>
        </div>
        <a href="#catalog" data-testid="view-full-catalog-btn" className="btn-dark">
          View Full Catalog <ChevronRight size={16} />
        </a>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {FEATURED_PROGRAMS.map((p, i) => {
          const Icon = ICONS[p.icon];
          return (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
              className="course-card bg-vk-cream rounded-lg overflow-hidden border border-vk-cream-deep"
              data-testid={`featured-program-${i}`}
            >
              <div className="h-2 bg-vk-orange" />
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-md bg-white flex items-center justify-center shadow-sm">
                    <Icon className="text-vk-orange" size={24} />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-vk-orange text-white">
                    {p.tag}
                  </span>
                </div>
                <h3 className="text-lg font-black mb-2 leading-snug" style={{ fontFamily: "Montserrat" }}>
                  {p.title}
                </h3>
                <p className="text-vk-brown/70 text-sm leading-relaxed mb-4">{p.blurb}</p>
                <div className="flex items-center justify-between text-xs text-vk-brown/60 pt-3 border-t border-vk-cream-deep">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={12} /> {p.duration}
                  </span>
                  <a
                    href="#inquiry"
                    data-testid={`featured-enquire-${i}`}
                    className="text-vk-orange font-black uppercase tracking-wider hover:underline"
                  >
                    Enquire →
                  </a>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

// ----- Full Catalog -----
const Catalog = () => (
  <section id="catalog" data-testid="catalog-section" className="py-24 bg-vk-cream">
    <div className="max-w-7xl mx-auto px-6 lg:px-10">
      <div className="text-center mb-14">
        <p className="text-vk-orange text-sm font-bold uppercase tracking-[0.25em] mb-3">
          150+ Programs
        </p>
        <h2 className="section-heading center text-4xl md:text-5xl">
          Complete Training Catalog
        </h2>
        <p className="text-vk-brown/70 max-w-2xl mx-auto text-lg mt-4">
          From foundational programming to advanced AI — explore every track we offer.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATALOG.map((cat, i) => (
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: (i % 3) * 0.05 }}
            className="bg-white p-7 rounded-lg border border-vk-cream-deep course-card"
            data-testid={`catalog-${i}`}
          >
            <h3 className="text-vk-orange text-base font-black uppercase tracking-wider mb-4 pb-3 border-b-2 border-vk-orange/20">
              {cat.category}
            </h3>
            <ul className="space-y-2">
              {cat.items.map((item) => (
                <li key={item} className="text-vk-brown/80 text-sm flex items-start gap-2">
                  <ChevronRight size={14} className="text-vk-orange mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ----- Why Us -----
const WhyUs = () => (
  <section id="why" data-testid="why-us-section" className="py-24 bg-vk-dark relative overflow-hidden">
    <div className="absolute inset-0 grain" />
    <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
      <div className="text-center mb-14">
        <p className="text-vk-yellow text-sm font-bold uppercase tracking-[0.25em] mb-3" style={{ color: "var(--vk-yellow)" }}>
          Why Choose Vigshakri
        </p>
        <h2 className="section-heading center text-white text-4xl md:text-5xl" style={{ color: "white" }}>
          Built on 25 Years of Trust
        </h2>
        <p className="text-white/70 max-w-2xl mx-auto text-lg mt-4">
          Six reasons enterprises across Malaysia rely on us for their workforce upskilling.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {USPS.map((u, i) => {
          const Icon = ICONS[u.icon];
          return (
            <motion.div
              key={u.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              className="bg-white/5 backdrop-blur-sm p-7 rounded-lg border border-white/10 hover:border-vk-orange/60 transition"
              data-testid={`usp-${i}`}
            >
              <div className="w-12 h-12 rounded-md bg-vk-orange flex items-center justify-center mb-5">
                <Icon className="text-white" size={24} />
              </div>
              <h3 className="text-white text-lg font-black mb-2" style={{ fontFamily: "Montserrat", color: "white" }}>
                {u.title}
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">{u.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

// ----- HRDF banner -----
const HRDFBanner = () => (
  <section data-testid="hrdf-banner" className="py-14 bg-vk-orange relative overflow-hidden">
    <div className="absolute inset-0 grain opacity-50" />
    <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid md:grid-cols-3 gap-8 items-center">
      <div className="md:col-span-2 text-white">
        <p className="text-xs font-black uppercase tracking-[0.25em] opacity-90 mb-2">
          For Malaysian Employers
        </p>
        <h3 className="text-3xl md:text-4xl font-black leading-tight" style={{ fontFamily: "Montserrat", color: "white" }}>
          100% HRD Corp Claimable Training
        </h3>
        <p className="mt-3 text-white/90 max-w-2xl">
          As a registered HRD Corp training provider, all our programs are eligible for full subsidy under the
          Human Resources Development levy. Train your team — at zero net cost.
        </p>
      </div>
      <div className="flex md:justify-end">
        <a href="#inquiry" data-testid="hrdf-cta" className="btn-dark">
          Claim Your Training <ArrowRight size={16} />
        </a>
      </div>
    </div>
  </section>
);

// ----- Modes -----
const Modes = () => (
  <section data-testid="modes-section" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6 lg:px-10">
      <div className="text-center mb-14">
        <p className="text-vk-orange text-sm font-bold uppercase tracking-[0.25em] mb-3">
          Flexible Delivery
        </p>
        <h2 className="section-heading center text-4xl md:text-5xl">Train Your Way</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {MODES.map((m, i) => {
          const Icon = ICONS[m.icon];
          return (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="course-card text-center p-8 rounded-lg bg-vk-cream border border-vk-cream-deep"
              data-testid={`mode-${i}`}
            >
              <div className="w-16 h-16 rounded-full bg-vk-orange flex items-center justify-center mx-auto mb-5">
                <Icon className="text-white" size={28} />
              </div>
              <h3 className="text-lg font-black mb-2" style={{ fontFamily: "Montserrat" }}>
                {m.title}
              </h3>
              <p className="text-vk-brown/70 text-sm">{m.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

// ----- Process -----
const Process = () => (
  <section data-testid="process-section" className="py-24 bg-vk-cream">
    <div className="max-w-7xl mx-auto px-6 lg:px-10">
      <div className="text-center mb-14">
        <p className="text-vk-orange text-sm font-bold uppercase tracking-[0.25em] mb-3">
          How We Work
        </p>
        <h2 className="section-heading center text-4xl md:text-5xl">Our 5-Step Process</h2>
      </div>

      <div className="grid md:grid-cols-5 gap-4">
        {PROCESS.map((p, i) => (
          <motion.div
            key={p.step}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="bg-white rounded-lg p-6 border-t-4 border-vk-orange"
            data-testid={`process-${i}`}
          >
            <div className="text-5xl font-black text-vk-orange/20 mb-2" style={{ fontFamily: "Montserrat" }}>
              {p.step}
            </div>
            <h3 className="text-lg font-black mb-2" style={{ fontFamily: "Montserrat" }}>
              {p.title}
            </h3>
            <p className="text-vk-brown/70 text-sm">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ----- Testimonials -----
const Testimonials = () => (
  <section id="testimonials" data-testid="testimonials-section" className="py-24 bg-vk-brown relative overflow-hidden">
    <div
      className="absolute inset-0 opacity-15 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1920&q=80')",
      }}
    />
    <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
      <div className="text-center mb-14">
        <p className="text-sm font-bold uppercase tracking-[0.25em] mb-3" style={{ color: "var(--vk-yellow)" }}>
          What Our Clients Say
        </p>
        <h2 className="text-white text-4xl md:text-5xl font-black" style={{ fontFamily: "Montserrat", color: "white" }}>
          Real Words. Real Impact.
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            className="bg-white/5 backdrop-blur-sm p-7 rounded-lg border border-white/10"
            data-testid={`testimonial-${i}`}
          >
            <Quote className="text-vk-orange mb-4" size={28} />
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, k) => (
                <Star key={k} size={14} fill="#f2b138" className="text-yellow-400" stroke="#f2b138" />
              ))}
            </div>
            <p className="text-white/90 leading-relaxed italic mb-6">&ldquo;{t.quote}&rdquo;</p>
            <div className="pt-4 border-t border-white/10">
              <div className="text-white font-black" style={{ color: "white" }}>{t.author}</div>
              <div className="text-white/60 text-xs uppercase tracking-wider mt-0.5">{t.role}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ----- Inquiry Form -----
const InquiryForm = () => {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    training_interest: "",
    mode: "",
    participants: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      toast.error("Please provide your name and email.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/inquiries`, form);
      toast.success("Thank you! Our team will contact you within 24 hours.");
      setSubmitted(true);
      setForm({
        name: "", company: "", email: "", phone: "",
        training_interest: "", mode: "", participants: "", message: "",
      });
    } catch (err) {
      toast.error("Something went wrong. Please call us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="inquiry" data-testid="inquiry-section" className="py-24 bg-vk-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-5 gap-12 items-start">
        <div className="lg:col-span-2">
          <p className="text-vk-orange text-sm font-bold uppercase tracking-[0.25em] mb-3">
            Request a Quote
          </p>
          <h2 className="section-heading text-4xl md:text-5xl">
            Let&apos;s Upskill Your Team
          </h2>
          <p className="text-vk-brown/70 text-lg mt-4 leading-relaxed">
            Tell us what you need — we&apos;ll respond within 24 hours with a tailored proposal,
            HRD Corp claim guidance, and trainer profiles.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-vk-orange flex items-center justify-center">
                <Phone className="text-white" size={18} />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-vk-brown/60 font-bold">Hotline</div>
                <a href={`tel:${COMPANY.hotline}`} className="text-vk-brown font-black">{COMPANY.hotline}</a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-vk-orange flex items-center justify-center">
                <Mail className="text-white" size={18} />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-vk-brown/60 font-bold">Email</div>
                <a href={`mailto:${COMPANY.email}`} className="text-vk-brown font-black">{COMPANY.email}</a>
              </div>
            </div>
          </div>
        </div>

        <form
          data-testid="inquiry-form"
          onSubmit={submit}
          className="lg:col-span-3 bg-white p-8 lg:p-10 rounded-lg shadow-xl border border-vk-cream-deep"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-vk-brown/70 mb-1.5">
                Full Name *
              </label>
              <input
                data-testid="inquiry-name"
                name="name"
                required
                value={form.name}
                onChange={change}
                placeholder="John Tan"
                className="vk-input"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-vk-brown/70 mb-1.5">
                Company
              </label>
              <input
                data-testid="inquiry-company"
                name="company"
                value={form.company}
                onChange={change}
                placeholder="Your Organization"
                className="vk-input"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-vk-brown/70 mb-1.5">
                Email *
              </label>
              <input
                data-testid="inquiry-email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={change}
                placeholder="you@company.com"
                className="vk-input"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-vk-brown/70 mb-1.5">
                Phone
              </label>
              <input
                data-testid="inquiry-phone"
                name="phone"
                value={form.phone}
                onChange={change}
                placeholder="+60 12 345 6789"
                className="vk-input"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-vk-brown/70 mb-1.5">
                Training Interest
              </label>
              <select
                data-testid="inquiry-training-interest"
                name="training_interest"
                value={form.training_interest}
                onChange={change}
                className="vk-input"
              >
                <option value="">Select a program</option>
                {FEATURED_PROGRAMS.map((p) => (
                  <option key={p.title} value={p.title}>{p.title}</option>
                ))}
                <option value="Other / Custom">Other / Custom</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-vk-brown/70 mb-1.5">
                Preferred Mode
              </label>
              <select
                data-testid="inquiry-mode"
                name="mode"
                value={form.mode}
                onChange={change}
                className="vk-input"
              >
                <option value="">Select mode</option>
                <option value="Corporate On-Site">Corporate On-Site</option>
                <option value="Virtual Instructor-Led">Virtual Instructor-Led</option>
                <option value="Classroom">Classroom Public Run</option>
                <option value="Custom Bootcamp">Custom Bootcamp</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-vk-brown/70 mb-1.5">
                Number of Participants
              </label>
              <input
                data-testid="inquiry-participants"
                name="participants"
                value={form.participants}
                onChange={change}
                placeholder="e.g. 15"
                className="vk-input"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-vk-brown/70 mb-1.5">
                Message / Requirements
              </label>
              <textarea
                data-testid="inquiry-message"
                name="message"
                value={form.message}
                onChange={change}
                rows={4}
                placeholder="Tell us about your team, timeline, or specific outcomes you're looking for..."
                className="vk-input resize-none"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            data-testid="inquiry-submit-button"
            className="btn-primary mt-6 w-full justify-center disabled:opacity-60"
          >
            {loading ? "Sending..." : (<>Send Inquiry <Send size={16} /></>)}
          </button>
          {submitted && (
            <div data-testid="inquiry-success" className="mt-4 text-vk-orange font-bold text-sm flex items-center gap-2">
              <CheckCircle2 size={18} /> Inquiry received — we&apos;ll be in touch shortly.
            </div>
          )}
        </form>
      </div>
    </section>
  );
};

// ----- Contact / Footer -----
const Footer = () => (
  <footer id="contact" data-testid="footer-section" className="bg-vk-dark text-white pt-20 pb-8 relative overflow-hidden">
    <div className="absolute inset-0 grain opacity-40" />
    <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
      <div className="grid lg:grid-cols-4 gap-10 mb-12">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-md bg-vk-orange flex items-center justify-center text-white font-black text-lg">
              V
            </div>
            <span className="text-white font-black text-xl tracking-wider" style={{ color: "white" }}>
              VIGSHAKRI
            </span>
          </div>
          <p className="text-white/70 max-w-md leading-relaxed">
            Malaysia&apos;s premier IT Training, Software Development & Consultancy partner since 2000.
            HRD Corp Registered & Claimable.
          </p>
          <div className="mt-6 flex gap-3">
            <span className="hrdf-badge" data-testid="footer-hrdf-1">
              <BadgeCheck size={14} /> HRD Corp Registered
            </span>
            <span className="hrdf-badge" data-testid="footer-hrdf-2">
              <BadgeCheck size={14} /> Claimable
            </span>
          </div>
        </div>

        {COMPANY.offices.map((o, i) => (
          <div key={i} data-testid={`footer-office-${i}`}>
            <h4 className="text-vk-orange text-sm font-black uppercase tracking-wider mb-4 flex items-center gap-2">
              <MapPin size={14} /> {o.label}
            </h4>
            <address className="not-italic text-white/70 text-sm leading-relaxed">
              {o.lines.map((l) => (
                <div key={l}>{l}</div>
              ))}
            </address>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6 py-8 border-t border-b border-white/10">
        <a href={`tel:${COMPANY.phone}`} data-testid="footer-phone" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-md bg-vk-orange/15 flex items-center justify-center group-hover:bg-vk-orange transition">
            <Phone className="text-vk-orange group-hover:text-white" size={18} />
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-white/50">Office</div>
            <div className="text-white font-bold" style={{ color: "white" }}>{COMPANY.phone}</div>
          </div>
        </a>
        <a href={`tel:${COMPANY.hotline}`} data-testid="footer-hotline" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-md bg-vk-orange/15 flex items-center justify-center group-hover:bg-vk-orange transition">
            <Phone className="text-vk-orange group-hover:text-white" size={18} />
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-white/50">Hotline</div>
            <div className="text-white font-bold" style={{ color: "white" }}>{COMPANY.hotline}</div>
          </div>
        </a>
        <a href={`mailto:${COMPANY.email}`} data-testid="footer-email" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-md bg-vk-orange/15 flex items-center justify-center group-hover:bg-vk-orange transition">
            <Mail className="text-vk-orange group-hover:text-white" size={18} />
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-white/50">Email</div>
            <div className="text-white font-bold" style={{ color: "white" }}>{COMPANY.email}</div>
          </div>
        </a>
      </div>

      <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-white/50 text-sm">
        <div data-testid="footer-copyright">
          © {new Date().getFullYear()} VIGSHAKRI Sdn. Bhd. All Rights Reserved.
        </div>
        <div className="flex items-center gap-2">
          <Globe2 size={14} /> Proudly serving Malaysia & ASEAN
        </div>
      </div>
    </div>
  </footer>
);

// ----- Page -----
const Landing = () => (
  <div data-testid="landing-page" className="bg-vk-cream">
    <Navbar />
    <Hero />
    <Stats />
    <TrustedBy />
    <Services />
    <FeaturedTrainings />
    <Catalog />
    <WhyUs />
    <HRDFBanner />
    <Modes />
    <Process />
    <Testimonials />
    <InquiryForm />
    <Footer />
  </div>
);

export default Landing;
