"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MoveRight, MoveLeft, Mail, Phone, MapPin,
  PenTool, Home, LayoutTemplate, X, ChevronLeft, ChevronRight, Menu
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────
// ADD YOUR PORTFOLIO PROJECTS HERE
// Each project has:
//   - image:       the COVER image shown on the card  → place files in /public/
//   - title:       project name
//   - subtitle:    category label
//   - description: short text shown in the lightbox popup
//   - photos:      array of ALL images in the popup gallery
//                  (add as many as you like per project!)
// ─────────────────────────────────────────────────────────────────
const portfolioProjects = [
  {
    id: 1,
    image: "/port-1.png",
    title: "House Architecture Design in New York",
    subtitle: "Architectural Design",
    description: "A stunning residential project combining modern architecture with natural surroundings. Featuring open-plan living spaces, floor-to-ceiling glass, and seamless indoor-outdoor flow.",
    photos: ["/port-1.png", "/hero-1.png", "/hero-2.png"],
  },
  {
    id: 2,
    image: "/port-2.png",
    title: "Interior Design in New York",
    subtitle: "Interior Design",
    description: "A bespoke interior transformation with a focus on minimalism, natural materials, and curated lighting to craft a warm, luxurious atmosphere.",
    photos: ["/port-2.png", "/hero-2.png", "/port-1.png"],
  },
  {
    id: 3,
    image: "/hero-1.png",
    title: "Modern Villa Exterior",
    subtitle: "Exterior Design",
    description: "An expansive villa exterior redesign with landscaped gardens, a resort-style pool, and a striking dark-stone facade that blends into the hillside.",
    photos: ["/hero-1.png", "/port-1.png", "/hero-2.png"],
  },
  {
    id: 4,
    image: "/hero-2.png",
    title: "Luxury Living Room Redesign",
    subtitle: "Interior Design",
    description: "A full redesign of a luxury penthouse living room featuring bespoke joinery, statement lighting, and curated art — all crafted to the client's vision.",
    photos: ["/hero-2.png", "/port-2.png", "/hero-1.png"],
  },
];

const CARDS_PER_PAGE = 2;
type Project = typeof portfolioProjects[number];

// ─── LIGHTBOX COMPONENT ───────────────────────────────────────────
function ProjectLightbox({ project, onClose }: { project: Project; onClose: () => void }) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [photoDir, setPhotoDir] = useState(1);
  const total = project.photos.length;

  const prev = useCallback(() => {
    setPhotoDir(-1);
    setPhotoIndex((i) => (i - 1 + total) % total);
  }, [total]);

  const next = useCallback(() => {
    setPhotoDir(1);
    setPhotoIndex((i) => (i + 1) % total);
  }, [total]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, prev, next]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const imgVariants = {
    enter: (d: number) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0, transition: { duration: 0.35, ease: "easeOut" as const } },
    exit: (d: number) => ({ opacity: 0, x: d > 0 ? -60 : 60, transition: { duration: 0.25 } }),
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        className="lb-backdrop"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
      />
      {/* Centered panel */}
      <div className="lb-overlay">
        <motion.div
          className="lb-panel"
          initial={{ opacity: 0, scale: 0.93, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } }}
          exit={{ opacity: 0, scale: 0.95, y: 20, transition: { duration: 0.25 } }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="lb-close" onClick={onClose} aria-label="Close"><X size={22} /></button>

          {/* Image area */}
          <div className="lb-img-area">
            {total > 1 && (
              <button className="lb-arrow lb-arrow-left" onClick={prev} aria-label="Prev">
                <ChevronLeft size={24} />
              </button>
            )}
            <div className="lb-img-wrap">
              <AnimatePresence mode="wait" custom={photoDir}>
                <motion.div
                  key={photoIndex}
                  className="lb-img-inner"
                  custom={photoDir}
                  variants={imgVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  <Image
                    src={project.photos[photoIndex]}
                    alt={`${project.title} – ${photoIndex + 1}`}
                    fill style={{ objectFit: "cover" }} priority
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            {total > 1 && (
              <button className="lb-arrow lb-arrow-right" onClick={next} aria-label="Next">
                <ChevronRight size={24} />
              </button>
            )}
            <div className="lb-counter">{photoIndex + 1} / {total}</div>
          </div>

          {/* Info */}
          <div className="lb-info">
            <div>
              <p className="lb-cat">{project.subtitle}</p>
              <h2 className="lb-title">{project.title}</h2>
              <p className="lb-desc">{project.description}</p>
            </div>
            {total > 1 && (
              <div className="lb-thumbs">
                {project.photos.map((src, i) => (
                  <button
                    key={i}
                    className={`lb-thumb ${i === photoIndex ? "lb-thumb-active" : ""}`}
                    onClick={() => { setPhotoDir(i > photoIndex ? 1 : -1); setPhotoIndex(i); }}
                    aria-label={`Photo ${i + 1}`}
                  >
                    <Image src={src} alt={`thumb ${i + 1}`} fill style={{ objectFit: "cover" }} />
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </>
  );
}

// ─── MAIN PAGE ────────────────────────────────────────────────────
export default function HomePage() {
  const [portfolioIndex, setPortfolioIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const totalPages = Math.ceil(portfolioProjects.length / CARDS_PER_PAGE);

  const goNext = () => { setDirection(1);  setPortfolioIndex((p) => (p + 1) % totalPages); };
  const goPrev = () => { setDirection(-1); setPortfolioIndex((p) => (p - 1 + totalPages) % totalPages); };

  const visibleProjects = portfolioProjects.slice(
    portfolioIndex * CARDS_PER_PAGE,
    portfolioIndex * CARDS_PER_PAGE + CARDS_PER_PAGE
  );

  const slideVariants = {
    enter: (d: number) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
    exit: (d: number) => ({ opacity: 0, x: d > 0 ? -60 : 60, transition: { duration: 0.28 } }),
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
  };
  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  // Close menu on resize to desktop
  useEffect(() => {
    const close = () => { if (window.innerWidth > 900) setMenuOpen(false); };
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <main>

      {/* ════════════════ NAVBAR ════════════════ */}
      <nav className="container">
        <div className="logo">GURDEEPMODEL</div>

        {/* Desktop nav links */}
        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#services">Our Services</a>
          <a href="#about">About Us</a>
          <a href="#portfolio">Our Portfolio</a>
          <a href="#testimonials">Testimonials</a>
        </div>

        {/* Desktop contact button */}
        <button className="btn-primary nav-contact-btn">Contact Us</button>

        {/* Mobile hamburger — only visible on mobile via CSS */}
        <button
          className={`hamburger${menuOpen ? " open" : ""}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* Mobile full-screen drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.25 } }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            {(["Home", "Our Services", "About Us", "Our Portfolio", "Testimonials"] as const).map((label, i) => {
              const hrefs = ["#", "#services", "#about", "#portfolio", "#testimonials"];
              return (
                <motion.a
                  key={label}
                  href={hrefs[i]}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: i * 0.07 } }}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </motion.a>
              );
            })}
            <motion.button
              className="btn-primary"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.4 } }}
              onClick={() => setMenuOpen(false)}
            >
              Contact Us
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ════════════════ HERO ════════════════ */}
      <section className="section-dark hero-section">
        <div className="hero-bg" />

        {/* Left image (hidden on mobile via CSS) */}
        <motion.div
          className="hero-img-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {/* USER: Replace /hero-1.png with your hero left image */}
          <Image src="/hero-1.png" alt="Architecture" fill style={{ objectFit: "cover", borderRadius: "8px", filter: "brightness(0.75)" }} />
        </motion.div>

        {/* Centre text — always visible */}
        <motion.div
          className="hero-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <h1 className="hero-h1">
            Explore Architectural<br />Excellence with Us!
          </h1>
          <p className="hero-p">
            Discover innovative Architectural Solutions Tailored to your unique style and needs.
          </p>
          <button className="btn-primary btn-hero">Get started</button>
        </motion.div>

        {/* Right image (hidden on mobile via CSS) */}
        <motion.div
          className="hero-img-right"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          {/* USER: Replace /hero-2.png with your hero right image */}
          <Image src="/hero-2.png" alt="Interior" fill style={{ objectFit: "cover", borderRadius: "8px", boxShadow: "0 20px 50px rgba(0,0,0,0.6)" }} />
        </motion.div>
      </section>

      {/* ════════════════ SERVICES ════════════════ */}
      <section id="services" className="section-dark" style={{ padding: "5rem 0" }}>
        <div className="container">
          <motion.h2
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 500, marginBottom: "3rem" }}
          >
            Our Services
          </motion.h2>
          <motion.div className="service-grid" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.div className="service-card" variants={fadeInUp}>
              <PenTool size={34} strokeWidth={1} />
              <h3>Architectural Design</h3>
              <p>Our architectural design services bring your vision to life, crafting intelligent spaces that are structurally sound and aesthetically pleasing.</p>
              <a href="#" className="service-link">View More</a>
            </motion.div>
            <motion.div className="service-card" variants={fadeInUp}>
              <Home size={34} strokeWidth={1} />
              <h3>Interior Design</h3>
              <p>Transform your interior spaces with our bespoke design solutions tailored to your unique style and needs.</p>
              <a href="#" className="service-link">View More</a>
            </motion.div>
            <motion.div className="service-card" variants={fadeInUp}>
              <LayoutTemplate size={34} strokeWidth={1} />
              <h3>Exterior Design</h3>
              <p>From landscaping to exterior renovations, we enhance your outdoor living experience and boost your home&apos;s curb appeal.</p>
              <a href="#" className="service-link">View More</a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ════════════════ ABOUT ════════════════ */}
      <section id="about" className="section-light grid-lines" style={{ padding: "6rem 0" }}>
        <div className="container">
          <div className="about-grid">
            <motion.div
              className="about-img-wrap"
              initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
            >
              {/* USER: Replace /port-2.png with your about image */}
              <Image src="/port-2.png" alt="About us" fill style={{ objectFit: "cover" }} />
              <div className="about-corner" />
            </motion.div>
            <motion.div
              className="about-text-box"
              initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
            >
              <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 600, marginBottom: "1.5rem" }}>About Us</h2>
              <p style={{ color: "#666", lineHeight: 1.8, fontSize: "clamp(0.9rem, 2vw, 1rem)" }}>
                We believe that great architecture is more than just designing buildings; it&apos;s about creating spaces that inspire and uplift. Our firm is driven by a passion for excellence and a commitment to delivering innovative design solutions that exceed expectations.
              </p>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div className="stats-row" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.div variants={fadeInUp} className="stat-cell stat-border-right">
              <h3 className="stat-num">3000+</h3><p className="stat-label">Successful Projects</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="stat-cell stat-border-right">
              <h3 className="stat-num">2500+</h3><p className="stat-label">Happy Clients</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="stat-cell">
              <h3 className="stat-num">100%</h3><p className="stat-label">Client Satisfaction</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ════════════════ PORTFOLIO ════════════════ */}
      <section id="portfolio" style={{ padding: "6rem 0", background: "#fff" }}>
        <div className="container">
          {/* Header */}
          <div className="portfolio-header">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
              <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 600, marginBottom: "0.8rem" }}>Our Portfolio</h2>
              <p style={{ color: "#666", lineHeight: 1.6, maxWidth: "500px", fontSize: "clamp(0.88rem, 2vw, 1rem)" }}>
                Tap <strong>View Project</strong> on any card to see the full photo gallery.
              </p>
            </motion.div>
            <div className="slider-btns">
              <button className="slider-btn-outline" onClick={goPrev} aria-label="Previous">
                <MoveLeft size={20} />
              </button>
              <button className="slider-btn-filled" onClick={goNext} aria-label="Next">
                <MoveRight size={20} />
              </button>
            </div>
          </div>

          {/* Cards */}
          <div className="portfolio-slider-wrap">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={portfolioIndex}
                className="portfolio-grid"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                {visibleProjects.map((proj) => (
                  <div key={proj.id} className="portfolio-card">
                    <div className="portfolio-img-wrap">
                      {/* USER: Update image paths in the portfolioProjects array at top of file */}
                      <Image src={proj.image} alt={proj.title} fill style={{ objectFit: "cover" }} className="hover-zoom" />
                      {/* Hover overlay (desktop) + tap button (mobile) */}
                      <div className="portfolio-overlay">
                        <button
                          className="portfolio-overlay-btn"
                          onClick={() => setActiveProject(proj)}
                        >
                          View Project
                        </button>
                      </div>
                    </div>
                    <p className="portfolio-cat">{proj.subtitle}</p>
                    <h3 className="portfolio-title">{proj.title}</h3>
                    {/* "View Project" link always visible on mobile */}
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Page dots */}
          <div className="portfolio-dots">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                className={`dot${i === portfolioIndex ? " dot-active" : ""}`}
                onClick={() => { setDirection(i > portfolioIndex ? 1 : -1); setPortfolioIndex(i); }}
                aria-label={`Page ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox portal */}
      {activeProject && (
        <ProjectLightbox project={activeProject} onClose={() => setActiveProject(null)} />
      )}

      {/* ════════════════ TESTIMONIALS ════════════════ */}
      <section id="testimonials" className="section-light grid-lines" style={{ padding: "6rem 0", background: "#f8f8f8" }}>
        <div className="container">
          <motion.h2
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            style={{ textAlign: "center", fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 600, marginBottom: "3rem" }}
          >
            What our clients say
          </motion.h2>
          <div className="testimonial-wrap">
            <motion.div
              className="testimonial-card"
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
            >
              <p className="testimonial-quote">
                &ldquo;Working with them was an absolute pleasure. Their team was very professional and highly communicative, ensuring all our needs were met with precision. They transformed our space beyond our expectations.&rdquo;
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">
                  {/* USER: Replace /jane-doe.png with client photo */}
                  <Image src="/jane-doe.png" alt="Jane Doe" fill style={{ objectFit: "cover" }} />
                </div>
                <div>
                  <h4 style={{ fontWeight: 600 }}>Jane Doe</h4>
                  <p style={{ color: "#888", fontSize: "0.85rem" }}>Brooklyn, New York</p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "1rem" }}>
                <button className="slider-btn-outline-sm"><MoveLeft size={16} /></button>
                <button className="slider-btn-filled-sm"><MoveRight size={16} /></button>
              </div>
            </motion.div>

            <motion.div
              className="testimonial-img"
              initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
            >
              {/* USER: Replace /hero-2.png with testimonial image */}
              <Image src="/hero-2.png" alt="Interior" fill style={{ objectFit: "cover" }} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ════════════════ FOOTER ════════════════ */}
      <footer className="section-dark footer-wrap">
        <div className="footer-skyline" aria-hidden="true">
          <svg viewBox="0 0 1000 300" preserveAspectRatio="none" style={{ width: "100%", height: "100%", position: "absolute", bottom: 0 }}>
            <path d="M100 300 V150 H150 V200 H200 V100 H280 V180 H350 V80 H420 V200 H480 V120 H550 V220 H600 V50 H680 V160 H750 V110 H820 V250 H900 V130 H950 V300 Z" fill="white" />
          </svg>
        </div>
        <div className="container footer-inner">
          <div className="footer-cta">
            <h2 className="footer-cta-h2">Ready to transform your space?</h2>
            <button className="btn-primary">Contact us</button>
          </div>
          <div className="footer-cols">
            <div>
              <div className="logo" style={{ marginBottom: "1.2rem" }}>GURDEEPMODEL</div>
              <p style={{ color: "#888", fontSize: "0.9rem", maxWidth: "300px", lineHeight: 1.7 }}>
                Transforming spaces with innovative and sustainable design solutions tailored to your unique style and needs.
              </p>
              <div style={{ display: "flex", gap: "0.8rem", marginTop: "1.5rem" }}>
                <a href="mailto:info@gurdeepmodel.com" className="footer-icon-btn footer-icon-filled"><Mail size={15} /></a>
                <a href="tel:+91000000000" className="footer-icon-btn footer-icon-outline"><Phone size={15} /></a>
                <a href="#" className="footer-icon-btn footer-icon-outline"><MapPin size={15} /></a>
              </div>
            </div>
            <div>
              <h4 style={{ fontWeight: 600, marginBottom: "1.2rem" }}>Quick links</h4>
              <ul style={{ display: "flex", flexDirection: "column", gap: "0.9rem", color: "#888", fontSize: "0.9rem" }}>
                <li><a href="#">Home</a></li>
                <li><a href="#services">Our Services</a></li>
                <li><a href="#about">About Us</a></li>
                <li><a href="#portfolio">Our Portfolio</a></li>
                <li><a href="#testimonials">Testimonials</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">© 2026 GURDEEPMODEL | All rights reserved.</div>
        </div>
      </footer>
    </main>
  );
}
