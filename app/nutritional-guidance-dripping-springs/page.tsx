import type { Metadata } from "next";
import Link from "next/link";
import FAQ from "@/components/FAQ";
import ConversionCTA from "@/components/ConversionCTA";
import TrustStrip from "@/components/TrustStrip";

export const metadata: Metadata = {
  title: "Nutritional Guidance Dripping Springs TX | MaxLiving Chiropractic",
  description:
    "Personalized nutritional guidance in Dripping Springs TX at MaxLiving Chiropractic. Dr. Courtney Lampkin helps patients reduce inflammation, optimize healing, and achieve lasting health through the Nutrition Essential.",
};

const benefits = [
  { title: "Reduced Inflammation", desc: "Chronic inflammation is the root of most modern disease. Dr. Courtney's nutritional protocols focus on eliminating inflammatory foods and introducing anti-inflammatory alternatives that allow your body to heal at the cellular level.", icon: "heart" },
  { title: "More Energy", desc: "When your body is properly fueled, energy production improves dramatically. Patients often report sustained energy throughout the day — without caffeine crashes or afternoon slumps — within weeks of implementing their nutrition plan.", icon: "star" },
  { title: "Better Healing", desc: "Nutrition directly affects how quickly and completely your body heals. Patients undergoing chiropractic corrective care who follow an anti-inflammatory nutrition plan consistently see faster structural improvements and better outcomes.", icon: "shield" },
  { title: "Hormonal Balance", desc: "What you eat directly influences your hormonal landscape. Blood sugar regulation, thyroid function, adrenal health, and reproductive hormones all respond to dietary changes. Personalized nutrition guidance addresses these connections systematically.", icon: "activity" },
];

const conditions = [
  "Weight Management", "Inflammation", "Gut Health Issues", "Low Energy",
  "Hormonal Imbalance", "Blood Sugar Issues", "Food Sensitivities",
  "Autoimmune Support", "Brain Fog", "Prenatal Nutrition",
];

const steps = [
  { num: "1", title: "Nutritional Assessment", desc: "Dr. Courtney evaluates your current eating habits, health history, symptoms, and goals. She looks at the full picture — from digestive function and energy levels to inflammatory markers and hormonal patterns — to understand how nutrition is affecting your health." },
  { num: "2", title: "Personalized Plan", desc: "Based on your assessment, Dr. Courtney creates a practical, sustainable nutrition plan. This is not a crash diet — it is a strategic shift toward foods that reduce inflammation, support healing, and fuel your body's natural repair processes. Meal ideas, shopping guides, and supplementation recommendations are included." },
  { num: "3", title: "Ongoing Support", desc: "Nutrition is not a one-time conversation. Dr. Courtney checks in regularly, adjusts your plan as your body responds, and helps you navigate challenges like dining out, family meals, and busy schedules. The goal is lasting change, not short-term restriction." },
];

const faqItems = [
  { question: "What nutritional approach does MaxLiving use?", answer: "MaxLiving's nutrition protocols are based on the Core and Advanced Plans — evidence-based eating strategies that prioritize real, whole foods and eliminate the processed foods, sugars, and inflammatory ingredients that drive chronic disease. The Core Plan is an accessible starting point focused on removing the most harmful foods. The Advanced Plan is a more targeted anti-inflammatory protocol for patients with specific health conditions or aggressive health goals." },
  { question: "Do I need to follow a strict diet?", answer: "No. Dr. Courtney's approach is about strategic, sustainable changes — not extreme restriction. She meets you where you are and helps you make progressive improvements that fit your lifestyle. Some patients implement changes gradually over weeks; others prefer a more intensive reset. The plan is always personalized to your situation, preferences, and readiness." },
  { question: "How does nutrition support chiropractic care?", answer: "Your body needs proper raw materials to heal. When you are receiving chiropractic adjustments that are correcting your spinal structure, anti-inflammatory nutrition reduces the systemic inflammation that slows healing, provides the nutrients needed for disc, ligament, and muscle repair, and supports the nervous system that chiropractic is working to optimize. Patients who combine nutritional guidance with chiropractic care consistently experience better and faster results." },
  { question: "Do you recommend supplements?", answer: "When appropriate, yes. Dr. Courtney may recommend targeted supplements based on your specific needs — such as omega-3s for inflammation, vitamin D for immune function, or probiotics for gut health. However, supplements are always secondary to food. The foundation of your nutrition plan will always be real, whole foods. Supplements fill specific gaps that diet alone may not cover." },
  { question: "Can nutritional guidance help with weight loss?", answer: "Yes, though weight loss is typically a natural byproduct of eating properly — not the primary focus. When inflammation decreases, hormones balance, gut health improves, and blood sugar stabilizes, excess weight often resolves on its own. Dr. Courtney's approach addresses the underlying metabolic dysfunction that makes weight loss difficult, rather than simply restricting calories." },
];

const icons = {
  heart: <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>,
  star: <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>,
  shield: <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
  activity: <svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>,
};

export default function NutritionalGuidancePage() {
  return (
    <main>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="page-hero__text reveal">
            <p className="page-hero__breadcrumb">
              <Link href="/">Home</Link> &rsaquo; Services &rsaquo; Nutritional Guidance
            </p>
            <h1 className="page-hero__headline">
              <span style={{ fontWeight: 400 }}>Nutritional</span>
              <br />
              <span className="text-green" style={{ fontWeight: 800 }}>Guidance</span>
            </h1>
            <p className="page-hero__sub">
              Personalized nutrition plans built on the MaxLiving Nutrition Essential. Dr. Courtney helps you fuel healing, reduce inflammation, and transform your health from the inside out.
            </p>
          </div>
          <div className="page-hero__photo reveal" style={{ transitionDelay: ".15s", background: "linear-gradient(145deg,#E6F7ED 0%,#b8e0c8 40%,#d4c5b0 100%)" }} />
        </div>
      </section>

      {/* Overview */}
      <section className="page-section page-section--white">
        <div className="container">
          <div className="split split--55-45 reveal">
            <div className="split__content">
              <h2>You cannot out-adjust a bad diet.</h2>
              <p>Chiropractic care restores the communication between your brain and body. But your body also needs the right raw materials to heal, rebuild, and function optimally. If you are eating foods that drive inflammation, spike blood sugar, and deplete nutrients, even the best adjustment plan will be fighting an uphill battle.</p>
              <p>Nutritional guidance at MaxLiving Dripping Springs is the <strong>Nutrition Essential</strong> in action — one of the five pillars of the MaxLiving health framework. Dr. Courtney works with you to identify the dietary factors that are holding your health back and creates a practical, sustainable plan to address them.</p>
              <p>This is not about counting calories or following fad diets. It is about understanding how food affects your body at the cellular level and making strategic changes that support real, lasting health transformation.</p>
            </div>
            <div className="split__img" style={{ background: "linear-gradient(135deg,#E6F7ED,#c8dfc4,#d4c5b0)" }} />
          </div>
        </div>
      </section>

      {/* The Nutrition Essential */}
      <section className="page-section page-section--green">
        <div className="container">
          <p className="eyebrow reveal">Essential #2</p>
          <h2 className="reveal" style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 40 }}>The Nutrition Essential.</h2>
          <div className="split split--45-55 reveal">
            <div className="split__img" style={{ background: "linear-gradient(135deg,#d4ddd0,#c4d4be,#b8caa8)" }} />
            <div className="split__content">
              <p>MaxLiving&rsquo;s Nutrition Essential is built on a simple truth: food is either fueling disease or fighting it. There is no neutral. Every meal is either driving inflammation, hormonal disruption, and cellular damage — or reducing inflammation, supporting hormonal balance, and providing the building blocks your body needs to repair itself.</p>
              <p>Dr. Courtney&rsquo;s nutritional protocols follow the MaxLiving Core and Advanced Plans. The Core Plan eliminates the most common inflammatory foods — processed sugars, refined grains, industrial seed oils, and artificial ingredients — and replaces them with nutrient-dense whole foods. The Advanced Plan takes this further for patients managing specific conditions.</p>
              <p>The approach is practical and family-friendly. Dr. Courtney understands that real life involves busy schedules, picky eaters, and social situations. Her plans are designed to work in the real world, not just in theory.</p>
              <div className="pull-quote" style={{ marginTop: 24 }}>
                <p>&ldquo;Food is the most powerful medicine you have access to — three times a day, every single day. Small changes in what you eat create massive changes in how you feel.&rdquo;</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="page-section page-section--white">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 56px" }} className="reveal">
            <p className="eyebrow">Benefits</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>How nutritional guidance transforms your health.</h2>
          </div>
          <div className="benefits-grid reveal">
            {benefits.map((b) => (
              <div key={b.title} className="benefit-card">
                <div className="benefit-card__icon">{icons[b.icon as keyof typeof icons]}</div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conditions */}
      <section className="page-section page-section--green">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 40px" }} className="reveal">
            <p className="eyebrow">Conditions We Address</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Health concerns nutrition can improve.</h2>
          </div>
          <div className="condition-tags reveal" style={{ justifyContent: "center", maxWidth: 900, margin: "0 auto" }}>
            {conditions.map((c) => (
              <span key={c} className="condition-tag">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* What To Expect */}
      <section className="page-section page-section--white">
        <div className="container">
          <div style={{ maxWidth: 640, marginBottom: 48 }} className="reveal">
            <p className="eyebrow">The Process</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>How nutritional guidance works.</h2>
          </div>
          <div className="process-steps reveal">
            {steps.map((s) => (
              <div key={s.num} className="process-step">
                <div className="process-step__num">{s.num}</div>
                <div className="process-step__content">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 Essentials Mini-Stepper */}
      <section className="page-section page-section--green">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 700, margin: "0 auto 40px" }} className="reveal">
            <p className="eyebrow">The 5 Essentials</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>How nutrition fits the 5 Essentials.</h2>
          </div>
          <div className="mini-stepper reveal">
            {["Core Chiropractic", "Nutrition", "Mindset", "Oxygen & Exercise", "Minimize Toxins"].map((label, i) => (
              <div key={label} className={`mini-stepper__step${i === 1 ? " active" : ""}`}>
                <div className="mini-stepper__dot">{i + 1}</div>
                <span className="mini-stepper__label">{label}</span>
              </div>
            ))}
          </div>
          <div className="reveal" style={{ maxWidth: 740, margin: "32px auto 0", textAlign: "center" }}>
            <p style={{ fontSize: 16, color: "var(--text-secondary)", lineHeight: 1.7 }}>
              <strong>Nutrition</strong> is Essential #2 in the MaxLiving framework — and for good reason. While chiropractic care restores the nervous system&rsquo;s ability to communicate, nutrition provides the fuel and building blocks your body needs to act on those signals. Together with mindset practices that reduce stress, movement that strengthens the body, and toxin reduction that protects cellular health, nutrition completes the foundation for true, lasting wellness.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="page-section page-section--white">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 48px" }} className="reveal">
            <p className="eyebrow">FAQ</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Questions about nutritional guidance.</h2>
          </div>
          <FAQ items={faqItems} centered />
        </div>
      </section>

      {/* Related Services */}
      <section className="page-section page-section--green">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 40px" }} className="reveal">
            <p className="eyebrow">Related Services</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 8 }}>Complete your wellness plan.</h2>
          </div>
          <div className="related-grid reveal">
            <div className="related-card">
              <h3>Chiropractic Adjustments</h3>
              <p>Nutrition and chiropractic work as a team. Adjustments restore nerve function so your body can properly absorb and utilize the nutrients you consume.</p>
              <Link href="/chiropractic-adjustments-dripping-springs">Learn More &rarr;</Link>
            </div>
            <div className="related-card">
              <h3>Prenatal Chiropractic</h3>
              <p>Prenatal nutrition is critical for both mother and baby. Combine nutritional guidance with Webster Technique chiropractic for comprehensive pregnancy support.</p>
              <Link href="/prenatal-chiropractic-care-dripping-springs">Learn More &rarr;</Link>
            </div>
            <div className="related-card">
              <h3>Massage Therapy</h3>
              <p>Anti-inflammatory nutrition reduces the muscle tension and systemic stress that massage therapy addresses. Together, they create a powerful recovery and wellness combination.</p>
              <Link href="/massage-therapy-dripping-springs">Learn More &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />
      <ConversionCTA
        headline="Fuel your body for"
        highlightedText="real healing."
        description="Start your personalized nutrition plan with Dr. Courtney today. Call (512) 503-3833."
      />
    </main>
  );
}
