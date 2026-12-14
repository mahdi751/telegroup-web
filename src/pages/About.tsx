import { motion } from "framer-motion";
import Seo from "../components/Seo";
import Button from "../components/Button";
import Icon from "../components/Icon";
import Reveal, { Stagger, staggerItem } from "../components/Reveal";
import CountUp from "../components/CountUp";
import CtaBand from "../components/CtaBand";
import HeritageVisual from "../components/HeritageVisual";
import { stats, method, whyUs } from "../data/site";
import { imgSize } from "../data/images";
import "./About.css";

export default function About() {
  return (
    <>
      <Seo
        title="About TeleGroup Security | Windsor Security Company"
        description="Family-owned Windsor security company. Installers of access control, cameras, alarms and intercoms. 2473 Ouellette Ave, Suite 4."
        path="/about"
      />

      <section className="pagehero">
        <div className="pagehero__grid" aria-hidden="true" />
        <div className="container pagehero__inner pagehero__inner--split">
          <div className="pagehero__copy">
            <h1 className="eyebrow">About TeleGroup Security</h1>
            <p className="display">
              Built on experience.
              <br />
              <span className="gold">Focused on protection.</span>
            </p>
            <p className="lead">
              TeleGroup Security designs, installs, and supports security and
              technology infrastructure for commercial, industrial, and residential
              properties, built around one goal: helping clients protect their
              property with systems that are clean, reliable, and designed for
              long-term use.
            </p>
            <div className="pagehero__actions about-hero__actions">
              <Button to="/contact#contact-form">Request a Quote</Button>
              <Button href="#story" variant="ghost">
                Our Story
              </Button>
            </div>
          </div>
          <div className="pagehero__visual">
            <HeritageVisual />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section--tight about-stats">
        <div className="about-stats__glow" aria-hidden="true" />
        <div className="container">
          <Stagger className="about-stats__grid">
            {stats.map((s) => (
              <motion.div key={s.label} variants={staggerItem} className="about-stat">
                <span className="about-stat__icon">
                  <Icon name={s.icon} size={20} />
                </span>
                <span className="about-stat__value">
                  <CountUp value={s.value} />
                </span>
                <span className="about-stat__label">{s.label}</span>
                <span className="about-stat__sub">{s.sub}</span>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Story */}
      <section id="story" className="section about-story">
        <div className="container about-story__grid">
          <Reveal className="about-story__copy">
            <span className="eyebrow">Our story</span>
            <h2 className="h2">
              Experience that <span className="gold">builds confidence.</span>
            </h2>
            <blockquote className="about-quote">
              "We don't just install systems. We build solutions that protect what
              matters most."
            </blockquote>

            <div className="about-story__points">
              <h3 className="about-story__points-title">
                Built on Engineering. Driven by Trust
              </h3>
              <ul className="about-story__points-list">
                <li>
                  <span className="about-story__point-head">
                    <Icon name="check" size={16} /> Our Promise
                  </span>
                  <p>
                    Designed with purpose. Installed with precision. Supported
                    for the long term.
                  </p>
                </li>
                <li>
                  <span className="about-story__point-head">
                    <Icon name="check" size={16} /> Why We Do It
                  </span>
                  <p>
                    Technology only creates value when it's engineered
                    correctly. We design intelligent security systems
                    businesses can depend on every day.
                  </p>
                </li>
                <li>
                  <span className="about-story__point-head">
                    <Icon name="check" size={16} /> Working With TeleGroup
                  </span>
                  <p>
                    One accountable team from consultation through
                    installation, commissioning, training, and ongoing
                    support.
                  </p>
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal className="about-story__aside" delay={0.1}>
            <div className="about-photo">
              <img src="/images/office-team.webp" alt="The TeleGroup Security team at work" {...imgSize("/images/office-team.webp")} loading="lazy" decoding="async" />
              <span className="about-photo__badge">
                <Icon name="people" size={18} /> One accountable team
              </span>
            </div>
            <div className="about-values">
              <h3>What defines us</h3>
              <ul className="checklist">
                {[
                  "A family heritage spanning 15+ years",
                  "One accountable team, design through support",
                  "Systems engineered around your property",
                  "Licensed & insured in Ontario",
                  "Clean, documented, professional work",
                  "1,000+ projects, residential to industrial",
                ].map((v) => (
                  <li key={v}>
                    <Icon name="check" size={17} />
                    <span>{v}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Approach / Method */}
      <section className="section about-approach">
        <div className="approach__glow" aria-hidden="true" />
        <div className="container">
          <Reveal className="sectionhead">
            <span className="eyebrow">Our approach</span>
            <h2 className="h2">
              More than security <span className="gold">installation.</span>
            </h2>
            <p className="lead">
              Security should not be treated as a basic product on the wall. Every
              system is planned around the property, the risks, the layout, and
              the people who use it every day.
            </p>
          </Reveal>

          <Stagger className="grid-4 approach__grid">
            {method.map((m) => (
              <motion.div key={m.index} className="approach-card" variants={staggerItem}>
                <span className="approach-card__num">{m.index}</span>
                <h3>{m.title}</h3>
                <p>{m.body}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Why choose */}
      <section className="section--light section why-sec">
        <div className="container">
          <Reveal className="sectionhead sectionhead--center">
            <span className="eyebrow">Why clients choose TeleGroup</span>
            <h2 className="h2">
              Trusted. Reliable. <span className="gold">Built to perform.</span>
            </h2>
          </Reveal>

          <Stagger className="grid-3 why-grid">
            {whyUs.map((w) => (
              <motion.div key={w.title} className="why-card" variants={staggerItem}>
                <div className="why-card__icon">
                  <Icon name={w.icon} size={26} />
                </div>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Built to <span className="gold">protect.</span> Trusted to{" "}
            <span className="gold">perform.</span>
          </>
        }
        text="Tell us about your property, and we'll help you build the right security technology solution."
      />
    </>
  );
}
