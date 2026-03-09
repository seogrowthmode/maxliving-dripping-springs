import type { Metadata } from "next";
import Link from "next/link";
import FAQ from "@/components/FAQ";
import ConversionCTA from "@/components/ConversionCTA";
import TrustStrip from "@/components/TrustStrip";

export const metadata: Metadata = {
  title: "Corrective Exercises Dripping Springs TX | MaxLiving Chiropractic",
  description:
    "Customized corrective exercise programs at MaxLiving Chiropractic in Dripping Springs. Dr. Courtney Lampkin designs at-home exercises that support spinal correction and accelerate healing between visits.",
};

const benefits = [
  { title: "Stronger Foundation", desc: "Targeted exercises strengthen the muscles that support your spine, creating a structural foundation that holds adjustments longer and prevents recurring misalignment patterns.", icon: "shield" },
  { title: "Faster Results", desc: "Patients who follow their exercise protocols between visits consistently achieve correction milestones sooner. Active participation accelerates the timeline of your care plan.", icon: "star" },
  { title: "Lasting Correction", desc: "Adjustments restore alignment; exercises teach your body to maintain it. By retraining muscle memory and building postural strength, corrections become your new normal rather than a temporary fix.", icon: "heart" },
  { title: "Daily Empowerment", desc: "Your exercise program gives you something meaningful to do for your health every single day. You are no longer a passive recipient of care — you are an active participant in your own healing.", icon: "activity" },
];

const conditions = [
  "Poor Posture", "Muscle Weakness", "Spinal Instability", "Limited Mobility",
  "Chronic Pain", "Injury Recovery", "Core Weakness", "Balance Issues",
];

const steps = [
  { num: "1", title: "Movement Assessment", desc: "Dr. Courtney evaluates your current range of motion, muscle strength, postural patterns, and functional movement. Combined with your X-ray findings, this assessment reveals exactly which muscle groups need activation, strengthening, or retraining." },
  { num: "2", title: "Custom Protocol Design", desc: "Based on your assessment, Dr. Courtney prescribes a specific set of exercises tailored to your structural needs. Each exercise targets a purpose — whether it is activating underused stabilizers, stretching shortened muscles, or building endurance in your postural chain." },
  { num: "3", title: "Learn & Progress", desc: "Dr. Courtney teaches each exercise in the office so you perform them correctly at home. As your body adapts and strengthens, your protocol evolves — exercises progress in difficulty, new movements are introduced, and your program grows with your healing." },
];

const faqItems = [
  { question: "How often should I do my corrective exercises?", answer: "Most protocols are designed to be performed daily, taking 10 to 20 minutes. Consistency is more important than duration. Dr. Courtney designs exercises that fit into your existing routine — morning, evening, or during breaks — so compliance feels manageable rather than burdensome. Missing an occasional day will not derail your progress, but daily practice produces the best results." },
  { question: "Are corrective exercises the same as regular gym exercises?", answer: "No. Corrective exercises are specifically prescribed to address your individual structural imbalances. A gym workout focuses on general fitness — building muscle size, cardiovascular endurance, or athletic performance. Corrective exercises target the precise muscle groups that support your spinal correction, often working small stabilizer muscles that conventional workouts overlook entirely." },
  { question: "What if I have pain while doing the exercises?", answer: "Some exercises may produce mild discomfort as muscles activate and stretch in new ways — this is normal. However, sharp pain, numbness, or worsening symptoms are signals to stop that particular exercise and report back to Dr. Courtney. She will modify your protocol as needed. The goal is progressive challenge, not pain." },
  { question: "Can I do corrective exercises alongside my regular workout routine?", answer: "Absolutely. Corrective exercises complement your existing fitness routine. Many patients find that as their postural muscles strengthen and their alignment improves, their regular workouts feel easier and more effective. Dr. Courtney can advise on how to sequence your corrective protocol relative to your gym sessions for optimal benefit." },
  { question: "How long until I see results from corrective exercises?", answer: "Most patients notice improvements in posture, stability, and comfort within the first two to four weeks of consistent practice. Structural changes visible on follow-up imaging typically appear over 8 to 12 weeks. The key variable is consistency — patients who commit to daily practice see measurably faster progress than those who exercise sporadically." },
];

const icons = {
  heart: <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>,
  star: <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>,
  shield: <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
  activity: <svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>,
};

export default function CorrectiveExercisesPage() {
  return (
    <main>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="page-hero__text reveal">
            <p className="page-hero__breadcrumb">
              <Link href="/">Home</Link> &rsaquo; Services &rsaquo; Corrective Exercises
            </p>
            <h1 className="page-hero__headline">
              <span style={{ fontWeight: 400 }}>Corrective</span>
              <br />
              <span className="text-green" style={{ fontWeight: 800 }}>Exercises</span>
            </h1>
            <p className="page-hero__sub">
              Customized at-home exercise programs that support spinal correction between visits. Dr. Courtney designs movement protocols that strengthen your foundation and accelerate healing.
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
              <h2>Movement is medicine.</h2>
              <p>Chiropractic adjustments restore proper alignment. Corrective exercises teach your body to hold it. Without targeted movement between visits, muscles revert to old patterns, pulling your spine back toward the positions that caused problems in the first place. That is why the Oxygen &amp; Exercise essential is not optional — it is integral to lasting correction.</p>
              <p>At MaxLiving Chiropractic in Dripping Springs, Dr. Courtney Lampkin prescribes customized exercise protocols designed specifically for your structural needs. These are not generic stretches or random YouTube routines. Each exercise targets a specific muscle group, postural pattern, or stabilization deficit identified during your assessment and imaging.</p>
              <p>The result is a daily practice — typically 10 to 20 minutes — that strengthens the muscles supporting your correction, improves your range of motion, and gives you an active role in your own healing. Patients who follow their protocols consistently achieve correction faster and maintain their results longer.</p>
            </div>
            <div className="split__img" style={{ background: "linear-gradient(135deg,#E6F7ED,#c8dfc4,#d4c5b0)" }} />
          </div>
        </div>
      </section>

      {/* The Exercise Essential */}
      <section className="page-section page-section--green">
        <div className="container">
          <p className="eyebrow reveal">The Exercise Essential</p>
          <h2 className="reveal" style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 40 }}>Why movement matters as much as adjustments.</h2>
          <div className="split split--45-55 reveal">
            <div className="split__img" style={{ background: "linear-gradient(135deg,#d4ddd0,#c4d4be,#b8caa8)" }} />
            <div className="split__content">
              <p>The Oxygen &amp; Exercise essential recognizes a fundamental truth about the human body: it was designed to move. When you sit for hours, skip physical activity, or move in repetitive patterns, the muscles that support your spine weaken, shorten, and develop imbalances that pull your structure out of alignment.</p>
              <p>Corrective exercises reverse this process. They activate dormant stabilizer muscles, lengthen tissues that have shortened over years of poor posture, and build the endurance your postural chain needs to maintain alignment throughout a full day — not just the minutes after an adjustment.</p>
              <p>Dr. Courtney prescribes exercises that are specific to your X-ray findings and movement assessment. If your cervical curve is reduced, your protocol targets the muscles that restore and support it. If your lumbar spine is unstable, your exercises build core stabilization from the inside out.</p>
              <div className="pull-quote" style={{ marginTop: 24 }}>
                <p>&ldquo;Adjustments are the correction. Exercises are the reinforcement. Patients who do both consistently are the ones who see structural changes on their follow-up X-rays.&rdquo;</p>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>How corrective exercises support your care.</h2>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Common issues corrective exercises help resolve.</h2>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>How your exercise program is built.</h2>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Exercise is Essential #4.</h2>
          </div>
          <div className="mini-stepper reveal">
            {["Core Chiropractic", "Nutrition", "Mindset", "Oxygen & Exercise", "Minimize Toxins"].map((label, i) => (
              <div key={label} className={`mini-stepper__step${i === 3 ? " active" : ""}`}>
                <div className="mini-stepper__dot">{i + 1}</div>
                <span className="mini-stepper__label">{label}</span>
              </div>
            ))}
          </div>
          <div className="reveal" style={{ maxWidth: 740, margin: "32px auto 0", textAlign: "center" }}>
            <p style={{ fontSize: 16, color: "var(--text-secondary)", lineHeight: 1.7 }}>
              Corrective exercises are a core expression of the <strong>Oxygen &amp; Exercise</strong> essential. While adjustments address the <strong>Core Chiropractic</strong> foundation, your exercise protocol ensures those corrections hold and deepen over time. Combined with proper <strong>Nutrition</strong> for muscle recovery, a positive <strong>Mindset</strong> for consistency, and reducing <strong>Toxins</strong> that cause inflammation, your exercise program becomes part of a complete system for lasting structural health.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="page-section page-section--white">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 48px" }} className="reveal">
            <p className="eyebrow">FAQ</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Questions about corrective exercises.</h2>
          </div>
          <FAQ items={faqItems} centered />
        </div>
      </section>

      {/* Related Services */}
      <section className="page-section page-section--green">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 40px" }} className="reveal">
            <p className="eyebrow">Related Services</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 8 }}>Strengthen every dimension of your care.</h2>
          </div>
          <div className="related-grid reveal">
            <div className="related-card">
              <h3>Advanced Spinal Correction</h3>
              <p>Corrective exercises support the structural changes Dr. Courtney initiates through advanced spinal correction techniques, helping your body adapt to and maintain improved alignment.</p>
              <Link href="/advanced-spinal-correction-dripping-springs">Learn More &rarr;</Link>
            </div>
            <div className="related-card">
              <h3>Chiropractic Adjustments</h3>
              <p>Adjustments restore alignment; exercises hold it. Together, they form the mechanical partnership at the heart of lasting spinal correction and nervous system function.</p>
              <Link href="/chiropractic-adjustments-dripping-springs">Learn More &rarr;</Link>
            </div>
            <div className="related-card">
              <h3>Personalized Care Plans</h3>
              <p>Your exercise protocol is one component of a comprehensive care plan that integrates all five essentials into a single, coordinated strategy for your health.</p>
              <Link href="/personalized-care-plans-dripping-springs">Learn More &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />
      <ConversionCTA
        headline="A stronger foundation"
        highlightedText="starts with movement."
        description="Call (512) 503-3833 or schedule your assessment with Dr. Courtney today."
      />
    </main>
  );
}
