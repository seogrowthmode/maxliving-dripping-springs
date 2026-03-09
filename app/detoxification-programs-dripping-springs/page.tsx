import type { Metadata } from "next";
import Link from "next/link";
import FAQ from "@/components/FAQ";
import ConversionCTA from "@/components/ConversionCTA";
import TrustStrip from "@/components/TrustStrip";

export const metadata: Metadata = {
  title: "Detoxification Programs Dripping Springs TX | MaxLiving Chiropractic",
  description:
    "Guided detoxification programs at MaxLiving Chiropractic in Dripping Springs. Dr. Courtney Lampkin helps patients reduce toxic burden through the Minimize Toxins essential for cellular health and vitality.",
};

const benefits = [
  { title: "Cellular Health", desc: "When your body's toxic burden decreases, cells function more efficiently — absorbing nutrients, producing energy, and repairing damage the way they were designed to. Detoxification supports health at the most fundamental level.", icon: "heart" },
  { title: "More Energy", desc: "Chronic fatigue is one of the most common signs of toxic overload. As your liver, gut, and detox pathways clear accumulated waste, many patients report a noticeable and sustained increase in daily energy levels.", icon: "activity" },
  { title: "Clearer Thinking", desc: "Brain fog, difficulty concentrating, and mental sluggishness often trace back to toxic burden. Reducing exposure to environmental chemicals and supporting your body's natural detox processes can restore mental clarity and focus.", icon: "star" },
  { title: "Immune Support", desc: "Your immune system cannot perform at its best when it is constantly managing the effects of chemical exposure. Reducing toxic load frees your immune resources to focus on what matters — keeping you well.", icon: "shield" },
];

const conditions = [
  "Toxin Overload", "Brain Fog", "Low Energy", "Skin Issues",
  "Digestive Problems", "Hormonal Disruption", "Chemical Sensitivity",
  "Chronic Inflammation", "Weight Resistance", "Immune Weakness",
];

const steps = [
  { num: "1", title: "Toxic Burden Assessment", desc: "Dr. Courtney evaluates your current toxic exposure through a detailed lifestyle questionnaire covering your diet, home environment, personal care products, workplace exposures, and symptoms commonly associated with toxic burden. This assessment reveals where your primary sources of exposure are coming from." },
  { num: "2", title: "Guided Detox Protocol", desc: "Based on your assessment, Dr. Courtney designs a structured detox program that may include dietary changes, targeted supplementation to support liver and gut detox pathways, and specific product swaps for personal care and household items. Every recommendation is practical and sustainable." },
  { num: "3", title: "Clean Living Education", desc: "Detox is not a one-time event — it is a lifestyle shift. Dr. Courtney educates you on reading labels, choosing cleaner alternatives, reducing everyday exposures, and building habits that keep your toxic burden low for the long term. The goal is lasting change, not a temporary cleanse." },
];

const faqItems = [
  { question: "What kinds of toxins are we talking about?", answer: "Environmental toxins include pesticides and herbicides in food, chemicals in personal care products and cleaning supplies, heavy metals, plasticizers like BPA, volatile organic compounds in building materials and furniture, and pharmaceutical residues in water. Most people encounter dozens of chemical exposures daily without realizing it. Dr. Courtney helps you identify and reduce the most significant sources in your specific environment." },
  { question: "Is this a juice cleanse or fasting program?", answer: "No. MaxLiving detoxification programs are not crash diets, extreme fasts, or juice cleanses. They are structured, evidence-informed protocols that support your body's natural detoxification systems — primarily the liver, gut, kidneys, and lymphatic system — through targeted nutrition, supplementation, and lifestyle changes. The focus is on sustainable reduction of toxic burden, not short-term deprivation." },
  { question: "How long does a detox program take?", answer: "Structured detox protocols typically run 14 to 30 days, depending on your assessment findings and goals. However, the clean living education component is designed to produce permanent habit changes. Many patients complete the formal protocol and continue implementing what they learned indefinitely because the benefits are so tangible — more energy, clearer thinking, better digestion." },
  { question: "Will I experience detox symptoms?", answer: "Some patients experience mild symptoms during the first few days of a detox protocol — headaches, fatigue, or digestive changes — as their body begins processing and eliminating stored toxins more actively. These symptoms are typically short-lived and manageable. Dr. Courtney monitors your progress and can adjust your protocol if symptoms are uncomfortable." },
  { question: "How does detoxification relate to chiropractic care?", answer: "Your nervous system controls every detoxification pathway in your body — liver function, kidney filtration, lymphatic drainage, and gut motility all depend on proper nerve signaling. When subluxations interfere with nervous system communication, these pathways cannot function optimally. Chiropractic adjustments restore that communication, and detox protocols reduce the chemical burden your body is processing. Together, they create the conditions for your body to heal and regulate itself more effectively." },
];

const icons = {
  heart: <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>,
  star: <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>,
  shield: <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
  activity: <svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>,
};

export default function DetoxificationProgramsPage() {
  return (
    <main>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="page-hero__text reveal">
            <p className="page-hero__breadcrumb">
              <Link href="/">Home</Link> &rsaquo; Services &rsaquo; Detoxification Programs
            </p>
            <h1 className="page-hero__headline">
              <span style={{ fontWeight: 400 }}>Detoxification</span>
              <br />
              <span className="text-green" style={{ fontWeight: 800 }}>Programs</span>
            </h1>
            <p className="page-hero__sub">
              Guided detox protocols rooted in the Minimize Toxins essential. Dr. Courtney helps Dripping Springs families reduce toxic burden, support cellular health, and build cleaner living habits that last.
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
              <h2>Your body cannot heal in a toxic environment.</h2>
              <p>Every day, your body encounters chemicals in food, water, air, personal care products, and household items. Most of these exposures are invisible — you cannot taste the pesticide residue on conventionally grown produce, smell the off-gassing from your furniture, or feel the endocrine disruptors absorbed through your skin from everyday lotions and shampoos.</p>
              <p>Over time, this cumulative toxic burden overwhelms your body&rsquo;s natural detoxification systems. The liver falls behind. The gut becomes compromised. Cellular function slows. And symptoms emerge — fatigue, brain fog, stubborn weight, skin problems, hormonal disruption, and chronic inflammation that does not resolve no matter what else you try.</p>
              <p>At MaxLiving Chiropractic in Dripping Springs, Dr. Courtney Lampkin addresses this through the <strong>Minimize Toxins</strong> essential — a structured approach to identifying your primary toxic exposures, supporting your body&rsquo;s detox pathways, and building sustainable clean living habits that reduce your burden for the long term.</p>
            </div>
            <div className="split__img" style={{ background: "linear-gradient(135deg,#E6F7ED,#c8dfc4,#d4c5b0)" }} />
          </div>
        </div>
      </section>

      {/* The Minimize Toxins Essential */}
      <section className="page-section page-section--green">
        <div className="container">
          <p className="eyebrow reveal">The Minimize Toxins Essential</p>
          <h2 className="reveal" style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 40 }}>Why reducing toxic burden matters.</h2>
          <div className="split split--45-55 reveal">
            <div className="split__img" style={{ background: "linear-gradient(135deg,#d4ddd0,#c4d4be,#b8caa8)" }} />
            <div className="split__content">
              <p>The average person is exposed to over 80,000 chemicals in their lifetime, many of which have never been tested for long-term safety. Your body was not designed to process this volume of synthetic compounds. When detoxification pathways are overwhelmed, toxins accumulate in fat tissue, organs, and even bone — creating a chronic inflammatory state that undermines every other aspect of your health.</p>
              <p>The Minimize Toxins essential is not about living in a bubble. It is about making informed choices that meaningfully reduce your exposure. Swapping a few key personal care products. Choosing cleaner food sources. Filtering your water. Understanding which household products contribute most to your chemical load.</p>
              <p>Combined with targeted supplementation to support liver detox phases, gut integrity, and cellular glutathione production, these changes create real, measurable reductions in toxic burden — and the health improvements that follow are often the most dramatic patients experience across all five essentials.</p>
              <div className="pull-quote" style={{ marginTop: 24 }}>
                <p>&ldquo;Patients are often stunned by how much better they feel when we address toxic burden. Energy returns, brain fog lifts, and stubborn health issues that resisted every other intervention finally begin to resolve.&rdquo;</p>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>What detoxification can do for your health.</h2>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Signs your body may need detox support.</h2>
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
            <p className="eyebrow">Your Program</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>How your detox program works.</h2>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Detox is Essential #5.</h2>
          </div>
          <div className="mini-stepper reveal">
            {["Core Chiropractic", "Nutrition", "Mindset", "Oxygen & Exercise", "Minimize Toxins"].map((label, i) => (
              <div key={label} className={`mini-stepper__step${i === 4 ? " active" : ""}`}>
                <div className="mini-stepper__dot">{i + 1}</div>
                <span className="mini-stepper__label">{label}</span>
              </div>
            ))}
          </div>
          <div className="reveal" style={{ maxWidth: 740, margin: "32px auto 0", textAlign: "center" }}>
            <p style={{ fontSize: 16, color: "var(--text-secondary)", lineHeight: 1.7 }}>
              The <strong>Minimize Toxins</strong> essential completes the 5 Essentials circle. <strong>Core Chiropractic</strong> restores the nervous system communication that controls your detox organs. <strong>Nutrition</strong> provides the vitamins, minerals, and amino acids your liver needs for phase I and phase II detoxification. <strong>Mindset</strong> reduces stress hormones that impair detox pathways. <strong>Oxygen &amp; Exercise</strong> stimulates lymphatic drainage and sweating — two critical elimination routes. And <strong>Minimize Toxins</strong> reduces the incoming load so your body can finally get ahead.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="page-section page-section--white">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 48px" }} className="reveal">
            <p className="eyebrow">FAQ</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Questions about detoxification programs.</h2>
          </div>
          <FAQ items={faqItems} centered />
        </div>
      </section>

      {/* Related Services */}
      <section className="page-section page-section--green">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 40px" }} className="reveal">
            <p className="eyebrow">Related Services</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 8 }}>Support your detox from every angle.</h2>
          </div>
          <div className="related-grid reveal">
            <div className="related-card">
              <h3>Nutritional Guidance</h3>
              <p>Proper nutrition provides the building blocks your liver and gut need for effective detoxification. Dr. Courtney&rsquo;s nutritional strategies complement your detox protocol with targeted dietary support.</p>
              <Link href="/nutritional-guidance-dripping-springs">Learn More &rarr;</Link>
            </div>
            <div className="related-card">
              <h3>Personalized Care Plans</h3>
              <p>Your detox program integrates into a comprehensive care plan addressing all five essentials, ensuring that toxin reduction works in concert with every other dimension of your health strategy.</p>
              <Link href="/personalized-care-plans-dripping-springs">Learn More &rarr;</Link>
            </div>
            <div className="related-card">
              <h3>Corrective Exercises</h3>
              <p>Exercise stimulates lymphatic flow, promotes sweating, and increases circulation — all critical pathways for eliminating toxins. Your exercise protocol supports your body&rsquo;s natural detox mechanisms.</p>
              <Link href="/corrective-exercises-dripping-springs">Learn More &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />
      <ConversionCTA
        headline="A cleaner, healthier life"
        highlightedText="starts now."
        description="Call (512) 503-3833 or schedule your toxic burden assessment with Dr. Courtney today."
      />
    </main>
  );
}
