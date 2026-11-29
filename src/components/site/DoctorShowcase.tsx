import React from "react";
import { ShieldCheck, Sparkles, ArrowUpRight, Compass, HeartPulse, Activity, CheckCircle2 } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";
import { Link } from "@tanstack/react-router";
import { whatsapp } from "@/lib/site-data";

interface PracticeStandard {
  id: string;
  tag: string;
  title: string;
  desc: string;
  pillar: string;
}

const STANDARDS: PracticeStandard[] = [
  {
    id: "digital-planning",
    tag: "DIAGNOSTIC",
    title: "Facial Proportion & Smile Planning",
    desc: "Comprehensive photographic evaluation and digital analysis before any irreversible clinical step is taken.",
    pillar: "Digital Symmetry",
  },
  {
    id: "biomimetic",
    tag: "CONSERVATIVE",
    title: "Biomimetic Enamel Preservation",
    desc: "Treatments planned to preserve healthy tooth anatomy and natural tooth biology wherever feasible.",
    pillar: "Biology-First",
  },
  {
    id: "sterilization",
    tag: "HYGIENE",
    title: "Autoclave & Infection Protocol",
    desc: "Hospital-grade multi-cycle autoclave sterilization and strict single-use disposables for every patient.",
    pillar: "Clinical Purity",
  },
  {
    id: "consultation",
    tag: "ETHICAL",
    title: "Unhurried, Transparent Care",
    desc: "Clear discussion of timelines, options, and realistic outcomes—free from hurried commercial pressure.",
    pillar: "Patient Clarity",
  },
];

export function DoctorShowcase() {
  return (
    <section className="doctor-showcase-section" id="doctor">
      <div className="container-wide">
        {/* Main Doctor Spatial Layout - Unified Architectural Pavilion */}
        <div className="doctor-spatial-pavilion">
          <div className="doctor-spatial-grid">
            {/* Left Column: Portrait in Architectural Enamel Frame */}
            <div className="doctor-portrait-stage">
              <div className="doctor-portrait-frame">
                <img
                  src="/clinic/dr-ameen.jpg"
                  alt="Dr. Ameen at Dr. Ameen's Smile Studio, South Koduvally"
                  className="doctor-portrait-img"
                  loading="lazy"
                />
                <div className="doctor-portrait-glass-overlay" />
                
                {/* Floating Verified Master Badge */}
                <div className="doctor-floating-badge">
                  <ShieldCheck size={18} className="text-accent-champagne" />
                  <div>
                    <strong>Dr. Ameen</strong>
                    <span>Dental Surgeon &bull; South Koduvally</span>
                  </div>
                </div>
              </div>

              {/* Subtle Architectural Backing Card */}
              <div className="doctor-portrait-backdrop" aria-hidden="true" />
            </div>

            {/* Right Column: Narrative & Pillars - Locked on Same Visual Plane */}
            <div className="doctor-narrative-stage">
              <div className="doctor-narrative-header">
                <span className="eyebrow-tag">
                  <Sparkles size={13} className="text-accent-champagne" /> CLINICAL EXCELLENCE
                </span>

                <h2 className="display-section doctor-heading">
                  Calm mastery. <br />
                  <span className="display-italic">Uncompromising precision.</span>
                </h2>
              </div>

              <blockquote className="doctor-quote-box">
                <p className="doctor-quote-text">
                  "A truly refined smile is never artificial or overstated. It is an exquisite anatomical balance between dental symmetry, facial proportion, and the preservation of natural biology."
                </p>
              </blockquote>

              <p className="doctor-bio-text">
                At his modern studio in South Koduvally (Madrassa Bazar, near Erapund Juma Masjid), Dr. Ameen combines gentle, unhurried patient hospitality with thoughtful dental planning. Every consultation begins with attentive listening—giving you complete clarity before deciding any path forward.
              </p>

              {/* Practice Focus Metric Pillars (Authentic, Non-Fabricated) */}
              <div className="doctor-metrics-grid">
                <div className="doctor-stat-cell">
                  <span className="doctor-stat-num">1-on-1</span>
                  <span className="doctor-stat-label">Unhurried Consultations</span>
                </div>
                <div className="doctor-stat-cell">
                  <span className="doctor-stat-num">Digital</span>
                  <span className="doctor-stat-label">Facial Smile Planning</span>
                </div>
                <div className="doctor-stat-cell">
                  <span className="doctor-stat-num">Kerala</span>
                  <span className="doctor-stat-label">South Koduvally Studio</span>
                </div>
              </div>

              <div className="doctor-action-row">
                <Magnetic strength={0.3}>
                  <Link to="/contact" className="btn-primary">
                    Reserve Consultation <ArrowUpRight size={16} />
                  </Link>
                </Magnetic>

                <a
                  href={whatsapp("Dr. Ameen consultation")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  Direct WhatsApp Concierge
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Clinical Standards Wall (Authentic Clinical Pillars) */}
        <div className="recognition-wall-block">
          <div className="recognition-header">
            <div>
              <span className="eyebrow-tag">
                <Compass size={13} className="text-accent-champagne" /> CLINICAL CODE & ETHICS
              </span>
              <h3 className="display-section" style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.4rem)", marginTop: "0.5rem" }}>
                The studio standard.
              </h3>
            </div>
            <p style={{ color: "var(--fg-secondary)", maxWidth: "480px", margin: 0 }}>
              Transparent clinical principles upheld for every patient across every consultation in South Koduvally.
            </p>
          </div>

          <div className="recognition-cards-grid">
            {STANDARDS.map((std) => (
              <div key={std.id} className="recognition-frame-card">
                <div className="cert-glass-inner">
                  <div className="cert-top-row">
                    <span className="cert-year-tag">{std.tag}</span>
                    <CheckCircle2 size={18} className="text-accent-champagne" />
                  </div>
                  <h4 className="cert-title">{std.title}</h4>
                  <p className="cert-authority">{std.desc}</p>
                  <div className="cert-field-pill">{std.pillar}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
