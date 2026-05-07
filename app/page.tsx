"use client";

import { useEffect, useRef, useState } from "react";

const iconProps = {
  width: 32,
  height: 32,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const FlameIcon = () => (
  <svg {...iconProps}>
    <path d="M12 2c1 3 4 4.5 4 8a4 4 0 1 1-8 0c0-1.5.7-2.6 1.5-3.5C10.5 5 11.5 3.5 12 2Z" />
    <path d="M10 14a2 2 0 1 0 4 0c0-1-1-1.6-1.5-2.5-.4.7-1 1.3-1.5 1.7-.6.4-1 .5-1 .8Z" />
  </svg>
);
const BoltIcon = () => (
  <svg {...iconProps}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" /></svg>
);
const ShieldIcon = () => (
  <svg {...iconProps}>
    <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);
const BrainIcon = () => (
  <svg {...iconProps}>
    <path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 1 4 3 3 0 0 0 4 3V4Z" />
    <path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-1 4 3 3 0 0 1-4 3V4Z" />
    <path d="M9 9h2M13 9h2M9 14h2M13 14h2" />
  </svg>
);
const FlexIcon = () => (
  <svg {...iconProps}>
    <path d="M3 12h3l3-7 4 14 3-7h5" />
  </svg>
);
const SpiralIcon = () => (
  <svg {...iconProps}>
    <path d="M12 12a3 3 0 1 1 3 3 5 5 0 0 1-5-5 7 7 0 0 1 7-7" />
    <path d="M12 12a3 3 0 1 0-3-3 5 5 0 0 0 5 5 7 7 0 0 0 7-7" />
  </svg>
);

const benefits = [
  { n: "01", icon: <FlameIcon />, title: "Fitness & Stamina", desc: "High-intensity sessions that push your cardiovascular limits and build lasting endurance." },
  { n: "02", icon: <BoltIcon />, title: "Weight Loss & Tone", desc: "Burn calories and sculpt your physique through dynamic, full-body martial arts training." },
  { n: "03", icon: <ShieldIcon />, title: "Self Defence Skills", desc: "Learn practical kickboxing and standalone self-defence techniques for real-world confidence." },
  { n: "04", icon: <BrainIcon />, title: "Confidence", desc: "Break mental barriers with every session. Walk taller in every part of your life." },
  { n: "05", icon: <FlexIcon />, title: "Flexibility", desc: "Improve your range of motion and move your body the way it was designed to move." },
  { n: "06", icon: <SpiralIcon />, title: "Stress Reduction", desc: "An hour of training leaves you feeling clearer, calmer, and more in control." },
];

const otherLocations = [
  "Staffordshire", "Worcestershire", "Leicestershire", "Northamptonshire",
  "Oxfordshire", "Buckinghamshire", "Bedfordshire", "Greater Manchester",
  "Lancashire", "Hampshire", "Shropshire", "Cheshire", "Merseyside", "Derbyshire", "Wales",
];

export default function Home() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const els = rootRef.current?.querySelectorAll(".reveal") ?? [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e, i) => {
          if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add("visible"), i * 80);
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef}>
      <nav>
        <div className="nav-inner">
          <a href="#" className="logo" aria-label="TMA Kickboxing">
            <img src="/logo.svg" alt="TMA Kickboxing" className="logo-img" />
          </a>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#benefits">Benefits</a></li>
            <li><a href="#locations">Locations</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <a href="#contact" className="nav-cta">Free Trial</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grid-lines" />
        <div className="grunge" />
        <div className="hero-side-text left" aria-hidden="true">FIGHT</div>
        <div className="hero-side-text right" aria-hidden="true">NIGHT</div>
        <div className="hero-photo">
          <span className="hero-photo-tag">TMA Digbeth</span>
        </div>

        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-eyebrow">Birmingham &amp; across the UK</div>
            <h1 className="hero-title">FORGE<br />YOUR</h1>
            <div className="hero-title-sub">STRENGTH.</div>
            <p className="hero-desc">
              Non-contact kickboxing and Kung Fu for adults, ladies, and children. Friendly, safe,
              and effective — from total beginners to advanced martial artists.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn-primary">Start Training</a>
              <a href="#about" className="btn-secondary">Explore Classes</a>
            </div>
          </div>

        </div>
      </section>

      <div className="stats-strip">
        <div className="stats-strip-inner">
          <div className="stat">
            <div className="stat-num">15<span>+</span></div>
            <div className="stat-label">Locations</div>
          </div>
          <div className="stat">
            <div className="stat-num">5</div>
            <div className="stat-label">Class Types</div>
          </div>
          <div className="stat">
            <div className="stat-num">ALL</div>
            <div className="stat-label">Skill Levels</div>
          </div>
          <div className="stat stat-cta">
            <a href="#contact" className="stat-cta-link">Book Free Trial →</a>
          </div>
        </div>
      </div>

      <hr className="hr-accent" />

      <section className="about" id="about">
        <div className="about-inner">
          <div className="about-text reveal">
            <div className="section-label">Who We Are</div>
            <h2 className="section-title">MARTIAL ARTS FOR EVERYONE</h2>
            <p>
              Temple Martial Arts is a Birmingham-based school built for people who are serious
              about their fitness and wellbeing — regardless of experience level. Whether you&rsquo;re
              stepping onto a mat for the first time or looking to sharpen existing skills, we have
              a class for you.
            </p>
            <p>
              <strong>Non-contact</strong> simply means no sparring or competition work takes place
              during regular classes. You get every benefit of martial arts training while
              developing your kickboxing techniques in safety — using high-quality equipment, led
              by a professional, well qualified and highly trained coaching team.
            </p>
            <p>Lose weight, get in shape, reclaim your health.</p>
            <a href="#contact" className="btn-primary" style={{ marginTop: "1rem" }}>
              Book a Free Trial
            </a>
          </div>
          <div className="about-visual reveal">
            <div className="about-card">
              <div className="section-label" style={{ marginBottom: "2rem" }}>Our Classes</div>
              <ul className="classes-list">
                <li><span className="class-dot" />Mixed Kickboxing</li>
                <li><span className="class-dot" />Adults Only Kickboxing</li>
                <li><span className="class-dot" />Ladies Only Kickboxing</li>
                <li><span className="class-dot" />Temple Tigers — Children&rsquo;s</li>
                <li>
                  <span className="class-dot" />Kung Fu
                  <span style={{ fontSize: "0.75rem", marginLeft: "0.4rem", opacity: 0.7, fontStyle: "italic" }}>
                    Birmingham only
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="benefits" id="benefits">
        <div className="benefits-inner">
          <div className="benefits-header reveal">
            <div>
              <div className="section-label">Why Train</div>
              <h2 className="section-title">WHAT YOU<br />WILL GAIN</h2>
            </div>
            <p>
              Every session is designed to challenge your body and sharpen your mind — a complete
              transformation through martial arts.
            </p>
          </div>

          <div className="benefits-grid reveal">
            {benefits.map((b) => (
              <div key={b.n} className="benefit-card">
                <div className="benefit-num">{b.n}</div>
                <div className="benefit-icon">{b.icon}</div>
                <div className="benefit-title">{b.title}</div>
                <div className="benefit-desc">{b.desc}</div>
              </div>
            ))}
          </div>

          <div className="children-strip reveal">
            <span className="children-strip-label">For Children</span>
            <ul className="children-benefits">
              <li>Anti-Bullying Confidence</li>
              <li>Self Discipline</li>
              <li>Healthy Fun Activity</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="locations" id="locations">
        <div className="locations-inner">
          <div className="locations-header reveal">
            <div className="section-label">Find Us</div>
            <h2 className="section-title">LOCATIONS</h2>
          </div>
          <div className="locations-grid reveal">
            <div className="location-featured">
              <span className="location-badge">Flagship</span>
              <div className="location-featured-name">BIRMINGHAM CITY CENTRE</div>
              <div className="location-featured-address">
                16 Digbeth High Street<br />Birmingham, B5 6BJ<br /><br />50 yards from Selfridges
              </div>
              <a href="#contact" className="btn-primary">Get Directions</a>
            </div>
            <div className="location-stack">
              <div className="location-card"><div className="location-name">West Midlands</div></div>
              <div className="location-card"><div className="location-name">Warwickshire</div></div>
            </div>
            {otherLocations.map((name) => (
              <div key={name} className="location-card">
                <div className="location-name">{name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-inner">
          <div className="contact-info reveal">
            <div className="section-label">Get In Touch</div>
            <h2 className="section-title">START YOUR JOURNEY TODAY</h2>
            <p>
              Ready to find out if Temple is right for you? Drop us a message and we&rsquo;ll arrange a
              free trial class at your nearest location.
            </p>
            <div className="contact-detail">
              <div className="contact-item">
                <span className="contact-item-label">Address</span>
                <span className="contact-item-value">16 Digbeth High Street<br />Birmingham, B5 6BJ</span>
              </div>
              <div className="contact-item">
                <span className="contact-item-label">Phone</span>
                <a href="tel:01216161169" className="contact-item-value contact-link">
                  0121 616 1169
                </a>
              </div>
              <div className="contact-item">
                <span className="contact-item-label">Email</span>
                <a href="mailto:info@temple-martialarts.co.uk" className="contact-item-value contact-link">
                  info@temple-martialarts.co.uk
                </a>
              </div>
            </div>
            <a href="#locations" className="btn-secondary">Find Your Local Club →</a>
          </div>

          <form
            className="contact-form reveal"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              setTimeout(() => setSent(false), 3000);
            }}
          >
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input type="text" id="name" placeholder="e.g. John Smith" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" placeholder="you@example.com" />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="subject">Interested In</label>
              <input type="text" id="subject" placeholder="e.g. Adult Kickboxing, Children's Classes..." />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows={5} placeholder="Tell us about yourself and what you're looking for..." />
            </div>
            <button
              type="submit"
              className="btn-primary"
              style={{
                width: "100%",
                padding: "1.1rem",
                fontSize: "1rem",
                cursor: "pointer",
                background: sent ? "#1a6e3a" : undefined,
                boxShadow: sent ? "5px 5px 0 var(--black)" : undefined,
              }}
            >
              {sent ? "Message Sent ✓" : "Send Message"}
            </button>
          </form>
        </div>
      </section>

      <footer>
        <div className="footer-inner">
          <div className="logo" aria-label="TMA Kickboxing">
            <img src="/logo.svg" alt="TMA Kickboxing" className="logo-img logo-img-sm" />
          </div>
          <span className="footer-copy">© 2025 Temple Martial Arts. All rights reserved.</span>
          <ul className="footer-links">
            <li><a href="#">Facebook</a></li>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">Twitter</a></li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
