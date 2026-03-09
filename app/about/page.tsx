import type { Metadata } from "next";
import Link from "next/link";
import ConversionCTA from "@/components/ConversionCTA";
import TrustStrip from "@/components/TrustStrip";

export const metadata: Metadata = {
  title: "About MaxLiving Chiropractic Dripping Springs | Dr. Courtney Lampkin",
  description:
    "Learn the story behind MaxLiving Chiropractic in Dripping Springs. Dr. Courtney Lampkin's health transformation inspired a mission to help Hill Country families through the 5 Essentials.",
};

export default function AboutPage() {
  return (
    <main>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="page-hero__text reveal">
            <p className="page-hero__breadcrumb">
              <Link href="/">Home</Link> &rsaquo; About
            </p>
            <h1 className="page-hero__headline">
              <span style={{ fontWeight: 400 }}>A practice born from</span>
              <br />
              <span className="text-green" style={{ fontWeight: 800 }}>transformation.</span>
            </h1>
            <p className="page-hero__sub">
              Dr. Courtney Lampkin&rsquo;s own health journey — from childhood illness to chiropractic transformation — drives everything we do.
            </p>
          </div>
          <div className="page-hero__photo reveal" style={{ transitionDelay: ".15s", background: "linear-gradient(135deg,#b8d4c8 0%,#8ab89e 40%,#5a8f6e 100%)" }} />
        </div>
      </section>

      {/* Origin Story */}
      <section className="page-section page-section--white">
        <div className="container">
          <div className="split split--55-45 reveal">
            <div className="split__content">
              <p className="eyebrow">Our Origin</p>
              <h2>Surgery at three.<br /><span className="text-green">Then everything changed.</span></h2>
              <p>
                At an early age, Dr. Courtney became very sick, leading to her first surgery at just 3 years old. Her health continued to worsen — multiple daily medications for extreme low back pain, neck pain, and weight gain.
              </p>
              <p>
                Her parents met a chiropractor who said he could help. Her nervous system began to function better. She was able to stop taking the medications her doctor told her she would need for the rest of her life.
              </p>
              <p>
                That transformation is why Dr. Courtney is on a mission to help every daughter, mother, father, brother, sister, and friend take back their health.
              </p>
            </div>
            <div className="split__img" style={{ overflow: "hidden" }}><img src="/images/dr-courtney.jpg" alt="Dr. Courtney Lampkin" style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
          </div>
        </div>
      </section>

      {/* Transformation Cards */}
      <section className="page-section page-section--green">
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: 48 }}>
            <p className="eyebrow">The Transformation</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 20 }}>
              From illness to <span className="text-green">purpose.</span>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }} className="reveal">
            {[
              { num: "1", title: "The Struggle", text: "Childhood surgery, years of medication, chronic pain. Dr. Courtney knows what it feels like to be told there are no other options." },
              { num: "2", title: "The Discovery", text: "A chiropractor changed everything. Her nervous system began functioning properly. The medications she was told she'd need forever — gone." },
              { num: "3", title: "The Mission", text: "Now she brings that same transformation to families across the Texas Hill Country through the MaxLiving 5 Essentials." },
            ].map((card) => (
              <div key={card.num} className="benefit-card">
                <div className="benefit-card__icon">
                  <span style={{ fontWeight: 800, color: "var(--green)", fontSize: 18 }}>{card.num}</span>
                </div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 Essentials */}
      <section className="page-section page-section--dark">
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: 64 }}>
            <p className="eyebrow" style={{ color: "rgba(255,255,255,.5)" }}>Our Approach</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, color: "var(--text-light)" }}>
              The MaxLiving <span className="text-green">5 Essentials.</span>
            </h2>
          </div>
          <div className="h-stepper reveal">
            {[
              { num: "1", title: "Core Chiropractic", desc: "Restoring nervous system function through principled care." },
              { num: "2", title: "Nutrition", desc: "Personalized guidance to fuel healing from the inside out." },
              { num: "3", title: "Mindset", desc: "Mental wellness, stress reduction, and mind-body connection." },
              { num: "4", title: "Oxygen & Exercise", desc: "Movement to strengthen, rebuild, and energize." },
              { num: "5", title: "Minimize Toxins", desc: "Reducing toxic burden from environment and diet." },
            ].map((step) => (
              <div key={step.num} className="h-stepper__step">
                <div className="h-stepper__circle">{step.num}</div>
                <h3 className="h-stepper__title">{step.title}</h3>
                <p className="h-stepper__desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community */}
      <section className="page-section page-section--white">
        <div className="container">
          <div className="split split--45-55 reveal">
            <div className="split__img" style={{ overflow: "hidden" }}><img src="/images/hero-clinic.png" alt="MaxLiving Chiropractic Dripping Springs community" style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
            <div className="split__content">
              <p className="eyebrow">Our Community</p>
              <h2>Rooted in the <span className="text-green">Hill Country.</span></h2>
              <p>
                MaxLiving Chiropractic is proud to be part of the Dripping Springs community. As a member of the Dripping Springs Chamber of Commerce, we&rsquo;re committed to serving families across the Texas Hill Country.
              </p>
              <p>
                We serve patients from Dripping Springs, Austin, Bee Cave, Lakeway, Oak Hill, Wimberley, Buda, Kyle, and the surrounding areas.
              </p>
              <Link href="/contact" className="btn btn--green">Visit Us &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="stats-bar">
        <div className="container stats-bar__inner">
          {[
            { value: "MaxLiving", label: "Health Center" },
            { value: "Webster", label: "ICPA Certified" },
            { value: "All Ages", label: "Newborn to Senior" },
            { value: "5 Essentials", label: "Whole-Body" },
          ].map((stat, i) => (
            <div key={i} className="stats-bar__item">
              <p className="stats-bar__value">{stat.value}</p>
              <p className="stats-bar__label">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <TrustStrip />
      <ConversionCTA
        headline="Ready to experience"
        highlightedText="the 5 Essentials?"
        description="Take the first step toward a healthier, medication-free future."
      />
    </main>
  );
}
