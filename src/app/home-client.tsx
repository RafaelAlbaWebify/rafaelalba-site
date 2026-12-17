"use client";

import { useState, useEffect, useRef, FormEvent } from "react";
import { motion, useInView, AnimatePresence, type Variants } from "framer-motion";
import {
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  
  Menu,
  X,
  Shield,
  Server,
  FileText,
  Wrench,
  Terminal,
  ChevronRight,
  ChevronDown,
  Send,
} from "lucide-react";

/* --- ANIMATION HELPERS --- */

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function Reveal({
  children,
  className = "",
  delay = 0,
  y = 50,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, ease: EASE_OUT, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StaggerContainer({
  children,
  className = "",
  stagger = 0.1,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={false}
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT },
  },
};

/* --- HERO WORD ANIMATION --- */

/* --- DATA --- */

const NAV_LINKS = [
  { label: "Capabilities", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Approach", href: "#how-i-work" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Insights", href: "/insights/" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
 {icon: Server, title: "IT Operations & Application Support", description: "Infrastructure, Microsoft 365, identity management, incident investigation and production-critical IT support."},
 {icon: Terminal, title: "Automation & Systems Integration", description: "Repeatable workflows, API integrations, scripting and structured operational processes."},
 {icon: Wrench, title: "Applied AI & Implementation", description: "Independent projects involving AI-assisted workflows, LLM integrations and agent coordination."},
 {icon: Shield, title: "Security & Governance", description: "Identity, data protection, AI security, traceability, human oversight and controlled automation."},
 {icon: FileText, title: "Technology Solutions & Continuous Improvement", description: "Business requirements, service delivery, technology adoption and evidence-based process improvement."}
];

const PROJECTS = [
{"title":"TRACE","subtitle":"Identity & Modern Workplace","description":"A read-only investigation workbench for Entra ID, Conditional Access and Microsoft 365 support scenarios.","tags":["Identity","Read-only"],"url":"https://github.com/RafaelAlbaWebify/trace-iam-evidence"},
{"title":"INFIOS","subtitle":"Application Support","description":"An evidence-based incident investigation, problem management and service handover workbench.","tags":["Incident investigation","Evidence"],"url":"https://github.com/RafaelAlbaWebify/infios-app-support-workbench"},
{"title":"WATCH","subtitle":"Operational Automation","description":"Repeatable read-only web checks, scheduling, change detection and traceable reports.","tags":["Automation","Monitoring"],"url":"https://github.com/RafaelAlbaWebify/watch-automation-control-hub"},
{"title":"Repo Studio","subtitle":"AI-assisted Software Analysis","description":"Local-first repository investigation and human-selected context preparation for AI-assisted review. Beta.","tags":["Local-first","Beta"],"url":"https://github.com/RafaelAlbaWebify/repo-studio"},
{"title":"OPSCORE","subtitle":"Infrastructure Diagnostics","description":"A portfolio MVP for incident evidence, deterministic findings and infrastructure investigation.","tags":["Diagnostics","MVP"],"url":"https://github.com/RafaelAlbaWebify/opscore"},
  {
    title: "DNS Audit Tool",
    subtitle: "Infrastructure Support Workflow",
    description:
      "A public-safe PowerShell DNS auditing tool inspired by real production troubleshooting, identifying inconsistent records and producing structured review evidence.",
    tags: ["PowerShell", "WPF", "DNS", "Infrastructure"],
    url: "https://github.com/RafaelAlbaWebify/dns-audit-tool",
  },
  {
    title: "Endpoint Support Checklist",
    subtitle: "Windows Endpoint Evidence Workflow",
    description:
      "A lightweight PowerShell WinForms utility for repeatable endpoint checks, local intervention notes and exportable evidence before escalation or handover.",
    tags: ["PowerShell", "WinForms", "Windows", "Endpoint", "Evidence"],
    url: "https://github.com/RafaelAlbaWebify/endpoint-support-checklist-powershell",
  },
];

const EXPERIENCE = [
  {
    "period": "Apr 2024 — Present",
    "title": "Independent Technology Projects | Automation, Integration & Applied AI",
    "company": "Independent Projects",
    "location": "Vigo, Spain",
    "bullets": [
      "Independent technical projects in automation, integration and applied AI.",
      "Developed operational tooling and explored AI-assisted workflows with attention to security, human oversight and evidence."
    ]
  },
  {
    "period": "Mar 2025 — May 2026",
    "title": "IT Operations Engineer | Manufacturing (FORVIA)",
    "company": "Quental",
    "location": "Vigo, Spain",
    "bullets": [
      "Supported production-critical applications, infrastructure, VMware, Windows, backups and OT/IT dependencies.",
      "Investigated DNS and connectivity issues, contributed to infrastructure migrations and an international RFID pilot."
    ]
  },
  {
    "period": "Apr 2022 — May 2024",
    "title": "IT Support Engineer (Teagasc account)",
    "company": "Auxilion",
    "location": "Dublin, Ireland",
    "bullets": [
      "Delivered L2 support across Windows, Microsoft 365, identity and enterprise applications for an environment of approximately 3,000 users.",
      "Participated in the Skype for Business to Teams migration and documented incidents within ITSM workflows."
    ]
  },
  {
    "period": "Sep 2020 — Mar 2022",
    "title": "IT Support - Endpoint & Access Operations",
    "company": "Communisis",
    "location": "Liverpool, UK",
    "bullets": [
      "Provided on-site L1 support in an industrial printing environment.",
      "Supported endpoints, applications, access and connectivity, escalating specialist issues."
    ]
  },
  {
    "period": "Jul 2002 — Jul 2020",
    "title": "Owner & Technical Lead | Managed IT Services & Technology Solutions",
    "company": "BEEP Informática",
    "location": "Málaga, Spain",
    "bullets": [
      "Owned and managed an IT services business within the BEEP franchise network for 18 years.",
      "Provided technical solutions, managed services and ongoing customer support; coordinated suppliers and a technical team."
    ]
  }
];

const CERTIFICATIONS: { name: string; issuer: string; year: string; latest?: boolean }[] = [
  {
    "name": "Proofpoint Certified AI Agent Security Specialist 2026",
    "issuer": "Proofpoint",
    "year": "Apr 2026 – Apr 2028",
    "latest": true
  },
  {
    "name": "Proofpoint Certified AI Data Security Specialist 2026",
    "issuer": "Proofpoint",
    "year": "May 2026 – May 2028",
    "latest": true
  },
  {
    "name": "Proofpoint Certified AI Email Security Specialist 2026",
    "issuer": "Proofpoint",
    "year": "May 2026 – May 2028",
    "latest": true
  },
  {
    "name": "IBM AI Developer",
    "issuer": "IBM",
    "year": "",
    "latest": false
  },
  {
    "name": "Applied DevOps Engineering",
    "issuer": "IBM",
    "year": "",
    "latest": false
  },
  {
    "name": "Cybersecurity Analyst",
    "issuer": "IBM",
    "year": "",
    "latest": false
  },
  {
    "name": "Project Manager",
    "issuer": "IBM",
    "year": "",
    "latest": false
  },
  {
    "name": "Product Manager",
    "issuer": "IBM",
    "year": "",
    "latest": false
  },
  {
    "name": "AWS Cloud Technology Consultant (training programme)",
    "issuer": "AWS",
    "year": "",
    "latest": false
  },
  {
    "name": "AWS Cloud Solutions Architect (training programme)",
    "issuer": "AWS",
    "year": "",
    "latest": false
  },
  {
    "name": "Microsoft Security Essentials Professional Certificate",
    "issuer": "Microsoft & LinkedIn",
    "year": "",
    "latest": false
  },
  {
    "name": "Managing Plant Performance",
    "issuer": "FORVIA",
    "year": "",
    "latest": false
  },
  {
    "name": "Grow as an Engineering Champion",
    "issuer": "FORVIA",
    "year": "",
    "latest": false
  }
];

const PRINCIPLES = [
  { num: "01", title: "Start with evidence", description: "Define the symptom, collect the data and separate what we know from what we assume. Every good fix starts here." },
  { num: "02", title: "Document what matters", description: "Clear notes, runbooks and evidence-based next actions that any team member can follow — not everything, just what the next person needs." },
  { num: "03", title: "Turn repeated checks into workflows", description: "PowerShell and Python tools that collect evidence automatically, so your team spends time on decisions, not data gathering." },
  { num: "04", title: "Escalate with context", description: "When a case goes up, the next engineer gets the symptom timeline, what was ruled out and what still needs checking — not a vague ticket." },
];

/* ═══════════════════ PAGE ═══════════════════ */

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const contactEmail = "rafael@rafaelalba.com";
  const web3FormsAccessKey = "e0917076-7178-47eb-8861-c175d4682381";
  const web3FormsEndpoint = "https://api.web3forms.com/submit";
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [honeypot, setHoneypot] = useState("");
  const [formErrors, setFormErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [formFeedback, setFormFeedback] = useState("");
  const [preparedMailtoLink, setPreparedMailtoLink] = useState("");
  const [formSubmitting, setFormSubmitting] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    if (!href.startsWith("#")) { window.location.assign(href); return; }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const validateContactForm = () => {
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();
    const errors: { name?: string; email?: string; message?: string } = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!name) {
      errors.name = "Please enter your name.";
    } else if (name.length < 2) {
      errors.name = "Please enter at least 2 characters.";
    } else if (name.length > 80) {
      errors.name = "Please keep your name under 80 characters.";
    }

    if (!email) {
      errors.email = "Please enter your email address.";
    } else if (!emailPattern.test(email)) {
      errors.email = "Please enter a valid email address.";
    } else if (email.length > 120) {
      errors.email = "Please keep your email under 120 characters.";
    }

    if (!message) {
      errors.message = "Please describe how I can help.";
    } else if (message.length < 20) {
      errors.message = "Please add a little more detail, at least 20 characters.";
    } else if (message.length > 3000) {
      errors.message = "Please keep the message under 3000 characters.";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const buildMailtoLink = () => {
    const newline = String.fromCharCode(13, 10);
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();
    const subject = "Website contact request - rafaelalba.com";
    const body = [
      "Contact name:",
      name,
      "Contact email:",
      email,
      "",
      "Request:",
      message,
    ].join(newline);

    return (
      "mailto:" +
      contactEmail +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body)
    );
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (formSubmitting || honeypot) {
      return;
    }

    if (!validateContactForm()) {
      setFormFeedback("Please correct the highlighted fields before sending.");
      return;
    }

    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();
    const mailtoLink = buildMailtoLink();

    setPreparedMailtoLink(mailtoLink);
    setFormSubmitting(true);
    setFormFeedback("Sending your message...");

    try {
      const response = await fetch(web3FormsEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsAccessKey,
          subject: "Website contact request - rafaelalba.com",
          from_name: "rafaelalba.com contact form",
          name,
          email,
          replyto: email,
          message,
          botcheck: honeypot,
        }),
      });

      let result: { success?: boolean; message?: string } = {};

      try {
        result = await response.json();
      } catch {
        result = {};
      }

      if (!response.ok || !result.success) {
        throw new Error(result.message || "The form provider rejected the submission.");
      }

      setFormState({ name: "", email: "", message: "" });
      setHoneypot("");
      setFormErrors({});
      setPreparedMailtoLink("");
      setFormFeedback("Message sent. Thank you - I will reply as soon as possible.");
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setFormFeedback(
        "The direct form submission did not work this time. Please use the email draft fallback below or email me directly."
      );
    } finally {
      setFormSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] bg-white p-3">Skip to content</a>
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500">
        <motion.nav
          initial={false}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
          className={`transition-all duration-500 ${
            scrolled
                ? "bg-white/92 backdrop-blur-md shadow-lg shadow-black/5"
                : "bg-transparent"
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
            <button
              onClick={() => scrollTo("#hero")}
              className="group inline-flex items-center hover:opacity-85 transition-opacity"
              aria-label="Rafael Alba - Operations Engineer"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/rafael-logo.svg"
                alt="Rafael Alba - Operations Engineer"
                className="block h-auto w-[12.75rem] sm:w-[15.25rem]"
              />
            </button>

            {/* Desktop Nav */}
            <div className="hidden xl:flex items-center gap-4">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="nav-link"
                >
                  {link.label}
                </button>
              ))}
              <button
  onClick={() => scrollTo("#experience")}
  className="ml-4 inline-flex h-12 min-w-[10rem] items-center justify-center whitespace-nowrap bg-charcoal px-5 text-xs font-bold uppercase tracking-[0.12em] text-white hover:bg-black transition-all duration-300 btn-press"
>
  View Experience
</button>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden text-charcoal p-1"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </motion.nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={false}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mobile-overlay fixed inset-0 z-40 xl:hidden"
            >
              <div className="flex flex-col items-center justify-center h-full gap-8">
                {NAV_LINKS.map((link, i) => (
                  <motion.button
                    key={link.href}
                    initial={false}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
                    onClick={() => scrollTo(link.href)}
                    className="text-white text-2xl font-serif font-light tracking-wide"
                  >
                    {link.label}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="main-content" className="flex-1">
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context":"https://schema.org","@type":"ProfilePage",mainEntity:{"@type":"Person",name:"Rafael Alba",url:"https://rafaelalba.com/",jobTitle:"IT Operations & AI Implementation",sameAs:["https://github.com/RafaelAlbaWebify","https://www.linkedin.com/in/rafael-alba-tech/"]}})}} />
        {/* HERO */}
        <section id="hero" className="hero-section">
          {/* Full-bleed hero background image with Ken Burns */}
          <div className="absolute inset-0">
<picture className="hero-picture">
  <source media="(max-width: 767px)" srcSet="/images/hero-mobile-tall.png" />
  {/* eslint-disable-next-line @next/next/no-img-element */}
  <img
    src="/images/hero-desktop-wide.png"
    alt=""
    className="hero-image"
    fetchPriority="high"
  />
</picture>
          </div>

          {/* Hero content - Cody-style minimal */}
          <div className="hero-content max-w-7xl mx-auto px-6 lg:px-8">
            <div className="hero-copy">
              {/* Name - large serif, word-by-word reveal */}
              <h1 className="font-serif text-[3.5rem] sm:text-[4.5rem] md:text-[5.4rem] lg:text-[6.1rem] xl:text-[6.4rem] font-semibold text-charcoal leading-[0.92] tracking-[-0.02em] mb-7">
  <span className="block">
    IT Operations{" "}
  </span>
  <span className="block mt-1 sm:mt-2">
    &amp; AI Implementation
  </span>
</h1>

              {/* Tagline - delayed fade */}
              <motion.p
  initial={false}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.9, delay: 1.2, ease: EASE_OUT }}
  className="text-[0.82rem] sm:text-[0.88rem] md:text-[0.96rem] font-semibold uppercase tracking-[0.28em] text-charcoal/72 mb-10"
>
  Automation, Systems Integration, Security &amp; Governance
</motion.p>

              <p className="text-sm md:text-base leading-relaxed mb-3 max-w-lg">Bridging business needs and technology through reliable IT operations, practical automation and responsible AI implementation.</p>
              <p className="text-sm mb-5">Based in Spain. International experience across Spain, Ireland and the United Kingdom.</p>
              {/* CTA */}
              <motion.div
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.8, ease: EASE_OUT }}
              >
                <button
                  onClick={() => scrollTo("#projects")}
                  className="btn-primary btn-press"
                >
                  Explore my projects
                </button>
                <button
                  onClick={() => scrollTo("/insights/")}
                  className="ml-4 mt-3 sm:mt-0 inline-flex items-center justify-center text-sm font-semibold text-charcoal underline underline-offset-4 hover:text-navy"
                >
                  Read my insights
                </button>
                <a href="#contact" className="ml-4 inline-block mt-3 underline underline-offset-4 text-sm">Get in touch</a>
              </motion.div>
            </div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={false}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.4, duration: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          >
            <button
              onClick={() => scrollTo("#services")}
              className="flex flex-col items-center gap-2 text-charcoal/35 hover:text-charcoal/60 transition-colors"
              aria-label="Scroll to services"
            >
              <span className="scroll-indicator-line" />
              <ChevronDown size={18} strokeWidth={1.5} />
            </button>
          </motion.div>
        </section>

        {/* SERVICES */}
        <section id="services" className="py-32 md:py-40 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <Reveal>
              <p className="section-label mb-4">Capabilities</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl text-charcoal mb-4 max-w-3xl">
                IT operations, integration and applied AI
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-mid-gray text-base md:text-lg max-w-2xl mb-20 leading-relaxed">
                I combine 18 years of IT services business experience with enterprise and industrial IT operations in Spain, Ireland and the UK. Today, my independent technology projects focus on practical automation, systems integration and applied AI, with an emphasis on security, reliability and continuous improvement.
              </p>
            </Reveal>

            <StaggerContainer
              className="grid md:grid-cols-2 gap-5 lg:gap-6"
              stagger={0.12}
            >
              {SERVICES.map((svc) => (
                <motion.div
                  key={svc.title}
                  variants={staggerItem}
                  className="service-card group"
                >
                  <svc.icon
                    size={28}
                    strokeWidth={1.5}
                    className="text-navy mb-5"
                  />
                  <h3 className="font-serif text-xl font-semibold mb-3 text-charcoal">
                    {svc.title}
                  </h3>
                  <p className="text-mid-gray text-sm leading-relaxed">
                    {svc.description}
                  </p>
                </motion.div>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="py-32 md:py-40 bg-warm-gray">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <Reveal>
              <p className="section-label mb-4">Portfolio</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl text-charcoal mb-4 max-w-3xl">
                Selected projects
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-mid-gray text-base md:text-lg max-w-2xl mb-20 leading-relaxed">
                Independent technical portfolio projects, not claims of client deployments or commercial AI delivery.
              </p>
            </Reveal>

            <div className="space-y-6">
              {PROJECTS.map((proj, i) => (
                <Reveal key={proj.title} delay={i * 0.15} y={35}>
                  <div className="project-card relative">
                    <div className="relative z-10">
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                        <div>
                          <h3 className="font-serif text-2xl md:text-3xl font-semibold text-charcoal mb-1">
                            {proj.title}
                          </h3>
                          <p className="text-mid-gray text-sm">
                            {proj.subtitle}
                          </p>
                        </div>
                        <a
                          href={proj.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-navy border border-navy/20 px-4 py-2 hover:bg-navy hover:text-white transition-all duration-300 shrink-0 mt-1"
                        >
                          View on GitHub <ExternalLink size={12} />
                        </a>
                      </div>
                      <p className="text-charcoal/70 text-sm leading-relaxed mb-5 max-w-3xl">
                        {proj.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {proj.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-medium tracking-wider uppercase px-3 py-1.5 bg-warm-gray text-mid-gray"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* HOW I WORK */}
        <section id="how-i-work" className="py-32 md:py-40 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <Reveal>
              <p className="section-label mb-4">How I work</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl text-charcoal mb-16 max-w-3xl">
                What I do differently
              </h2>
            </Reveal>

            <StaggerContainer className="max-w-4xl" stagger={0.1}>
              {PRINCIPLES.map((p) => (
                <motion.div
                  key={p.num}
                  variants={staggerItem}
                  className="grid md:grid-cols-12 gap-4 md:gap-8 py-10 border-b border-border-light last:border-b-0 group"
                >
                  <div className="md:col-span-1">
                    <span className="font-serif text-3xl font-semibold text-navy/20 group-hover:text-navy/40 transition-colors duration-300">
                      {p.num}
                    </span>
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="font-serif text-xl font-semibold text-charcoal">
                      {p.title}
                    </h3>
                  </div>
                  <div className="md:col-span-7">
                    <p className="text-mid-gray text-sm leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="py-32 md:py-40 bg-warm-gray">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <Reveal>
              <p className="section-label mb-4">Experience</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl text-charcoal mb-20 max-w-3xl">
                Business ownership, enterprise support and independent projects
              </h2>
            </Reveal>

            <div className="space-y-12">
              {EXPERIENCE.map((exp, i) => (
                <Reveal key={i} delay={i * 0.1} y={30}>
                  <div className="relative pl-6 md:pl-8 pb-2">
                    <div className="timeline-line" />
                    <div className="timeline-dot" />
                    <div className="ml-4">
                      <p className="text-xs font-semibold tracking-widest uppercase text-navy mb-2">
                        {exp.period}
                      </p>
                      <h3 className="font-serif text-xl md:text-2xl font-semibold text-charcoal mb-1">
                        {exp.title}
                      </h3>
                      <p className="text-sm text-mid-gray mb-1">
                        {exp.company}
                        <span className="text-border-light mx-2">|</span>
                        {exp.location}
                      </p>
                      <ul className="mt-3 space-y-1.5">
                        {exp.bullets.map((b, j) => (
                          <li
                            key={j}
                            className="text-sm text-charcoal/70 leading-relaxed flex items-start gap-2"
                          >
                            <ChevronRight
                              size={14}
                              className="text-navy/40 mt-1 shrink-0"
                            />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section id="certifications" className="py-32 md:py-40 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <Reveal>
              <p className="section-label mb-4">Certifications</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl text-charcoal mb-4 max-w-3xl">
                Education and professional credentials
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="text-mid-gray text-base md:text-lg max-w-2xl mb-20 leading-relaxed">
                Selected professional credentials and training programmes. These do not imply vendor exams or independently validated practical competence.
              </p>
            </Reveal>

            <div className="mb-10"><h3 className="font-serif text-xl font-semibold">Universidad Nacional de Educación a Distancia (UNED)</h3><p>Bachelor&apos;s degree, Computer Engineering in Information Technology (1994–1998)</p><a className="underline" href="https://www.linkedin.com/in/rafael-alba-tech/">Full credential inventory on LinkedIn</a></div>
            <StaggerContainer
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
              stagger={0.06}
            >
              {CERTIFICATIONS.map((cert) => (
                <motion.div
                  key={cert.name}
                  variants={staggerItem}
                  className={`cert-card ${"latest" in cert && cert.latest ? "cert-card-latest" : ""}`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2">
                      <Shield
                        size={16}
                        strokeWidth={1.5}
                        className={`shrink-0 ${"latest" in cert && cert.latest ? "text-navy" : "text-navy/40"}`}
                      />
                      <p className={`text-sm leading-snug ${"latest" in cert && cert.latest ? "font-semibold text-charcoal" : "font-medium text-charcoal/80"}`}>
                        {cert.name}
                      </p>
                    </div>
                    {"latest" in cert && cert.latest && (
                      <span className="text-[10px] font-semibold tracking-wider uppercase text-navy bg-navy/5 px-2 py-0.5 shrink-0">
                        New
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-mid-gray mt-3">
                    <span>{cert.issuer}</span>
                    {cert.year && <><span className="text-border-light">&middot;</span><span>{cert.year}</span></>}
                  </div>
                </motion.div>
              ))}
            </StaggerContainer>
          </div>
        </section>

        <section id="insights" className="py-24 bg-warm-gray"><div className="max-w-7xl mx-auto px-6 lg:px-8"><h2 className="section-heading text-3xl md:text-5xl mb-5">Insights</h2><p className="max-w-2xl mb-5">Practical lessons in IT operations, automation, AI implementation and continuous improvement.</p><a href="/insights/" className="underline underline-offset-4 font-semibold">Lessons from Real AI Implementations</a></div></section>
        {/* CONTACT */}
        <section id="contact" className="relative bg-navy py-32 md:py-40">
          <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-light to-navy" />
          {/* Subtle top edge glow */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
              {/* Left column */}
              <div>
                <Reveal>
                  <p className="section-label-light mb-4">Contact</p>
                </Reveal>
                <Reveal delay={0.05}>
                  <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-emerald-400/80 mb-6">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Open to international opportunities
                  </p>
                </Reveal>
                <Reveal delay={0.1}>
                  <h2 className="section-heading text-3xl md:text-4xl lg:text-5xl text-white mb-6">
                    Let's talk about IT Operations &amp; AI Implementation
                  </h2>
                </Reveal>
                <Reveal delay={0.2}>
                  <p className="text-white/50 text-base leading-relaxed mb-10">
                    Open to international employment opportunities and professional collaboration in IT operations, automation, systems integration and applied AI. Based in Spain.
                  </p>
                </Reveal>
                <Reveal delay={0.3}>
                  <div className="flex flex-col gap-4 text-sm text-white/50">
                    <a
                      href="mailto:rafael@rafaelalba.com"
                      className="flex items-center gap-3 hover:text-white transition-colors"
                    >
                      <Mail size={18} strokeWidth={1.5} />
                      rafael@rafaelalba.com
                    </a>
                    <div className="flex gap-4 mt-2">
                      <a
                        href="https://github.com/RafaelAlbaWebify"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 hover:text-white transition-colors"
                      >
                        <Github size={18} strokeWidth={1.5} />
                        GitHub
                      </a>
                      <a
                        href="https://www.linkedin.com/in/rafael-alba-tech"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 hover:text-white transition-colors"
                      >
                        <Linkedin size={18} strokeWidth={1.5} />
                        LinkedIn
                      </a>
                    </div>
                  </div>
                </Reveal>
              </div>

              {/* Right column - form */}
              <Reveal delay={0.2}>
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="glass-card p-8 md:p-10 space-y-8"
                  aria-label="Contact Rafael Alba"
                >
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website-company">Leave this field empty</label>
                    <input id="website-company" name="botcheck" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                  </div>
                  <div>
                    <input
                      type="text"
                      name="name"
                      aria-label="Your name"
                      placeholder="Your name"
                      required
                      minLength={2}
                      maxLength={80}
                      autoComplete="name"
                      value={formState.name}
                      onChange={(e) => {
                        setFormState({ ...formState, name: e.target.value });
                        if (formErrors.name) setFormErrors({ ...formErrors, name: undefined });
                      }}
                      aria-invalid={Boolean(formErrors.name)}
                      aria-describedby={formErrors.name ? "name-error" : undefined}
                      className="input-underline w-full"
                    />
                    {formErrors.name && (
                      <p id="name-error" className="mt-2 text-xs text-red-300">{formErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="email"
                      name="email"
                      aria-label="Your email"
                      placeholder="Your email"
                      required
                      maxLength={120}
                      autoComplete="email"
                      inputMode="email"
                      value={formState.email}
                      onChange={(e) => {
                        setFormState({ ...formState, email: e.target.value });
                        if (formErrors.email) setFormErrors({ ...formErrors, email: undefined });
                      }}
                      aria-invalid={Boolean(formErrors.email)}
                      aria-describedby={formErrors.email ? "email-error" : undefined}
                      className="input-underline w-full"
                    />
                    {formErrors.email && (
                      <p id="email-error" className="mt-2 text-xs text-red-300">{formErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <textarea
                      name="message"
                      aria-label="Role, project or support requirement"
                      placeholder="Role, project or support requirement"
                      required
                      minLength={20}
                      maxLength={3000}
                      rows={5}
                      value={formState.message}
                      onChange={(e) => {
                        setFormState({ ...formState, message: e.target.value });
                        if (formErrors.message) setFormErrors({ ...formErrors, message: undefined });
                      }}
                      aria-invalid={Boolean(formErrors.message)}
                      aria-describedby={formErrors.message ? "message-error" : undefined}
                      className="input-underline w-full resize-none"
                    />
                    <div className="mt-2 flex items-center justify-between gap-3 text-xs text-white/35">
                      <span id="message-error">{formErrors.message || "Minimum 20 characters."}</span>
                      <span>{formState.message.trim().length}/3000</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <button
                      type="submit"
                      disabled={formSubmitting}
                      className="btn-primary btn-press flex items-center gap-2 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <Send size={14} />
                      {formSubmitting ? "Sending..." : "Send message"}
                    </button>

                    <AnimatePresence>
                      {formFeedback && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="space-y-2"
                        >
                          <p role="status" aria-live="polite" className="text-white/60 text-sm leading-relaxed">
                            {formFeedback}
                          </p>
                          {preparedMailtoLink && (
                            <a
                              href={preparedMailtoLink}
                              className="inline-flex text-sm font-semibold text-white hover:text-white/80 underline underline-offset-4 transition-colors"
                            >
                              Open email draft fallback
                            </a>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <p className="text-white/40 text-sm leading-relaxed">
                      If the form does not work, you can email me directly at{" "}
                      <a
                        href={"mailto:" + contactEmail}
                        className="text-white/70 hover:text-white transition-colors"
                      >
                        {contactEmail}
                      </a>
                      .
                    </p>
                  </div>
                </form>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-charcoal py-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs tracking-wide">
            &copy; {new Date().getFullYear()} Rafael Alba &middot; IT Operations &amp; AI Implementation
          </p>
        </div>
      </footer>
    </div>
  );
}
