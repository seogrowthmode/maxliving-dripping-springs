import type { Metadata } from "next";
import Link from "next/link";
import FAQ from "@/components/FAQ";
import ConversionCTA from "@/components/ConversionCTA";
import TrustStrip from "@/components/TrustStrip";

export const metadata: Metadata = {
  title: "Advanced Spinal Correction Dripping Springs TX | MaxLiving",
  description:
    "Advanced spinal correction in Dripping Springs TX. Dr. Courtney Lampkin uses evidence-based corrective care programs with X-ray analysis to restore proper spinal structure at MaxLiving.",
};

const benefits = [
  { title: "Structural Correction", desc: "Unlike relief-based care that stops when pain stops, corrective care addresses the underlying structural misalignment. Dr. Courtney uses objective measurements from X-rays to track actual changes in your spinal curvature over time.", icon: "heart" },
  { title: "Long-Term Results", desc: "When spinal structure is corrected — not just treated — results last. Patients who complete corrective care programs experience lasting improvements because the spine has been reshaped to hold its proper position.", icon: "star" },
  { title: "Nerve Function Restoration", desc: "Structural misalignments compress and irritate spinal nerves. As the spine is progressively corrected, nerve pressure is reduced systematically, restoring communication between the brain and the organs, tissues, and systems those nerves control.", icon: "shield" },
  { title: "Degenerative Prevention", desc: "Misaligned spinal segments wear unevenly, accelerating disc degeneration, bone spurs, and arthritis. Corrective care slows or stops this degenerative process by restoring proper alignment and balanced weight distribution.", icon: "activity" },
];

const conditions = [
  "Spinal Misalignment", "Degenerative Disc Disease", "Herniated Disc",
  "Scoliosis", "Forward Head Posture", "Loss of Cervical Curve",
  "Chronic Pain", "Spinal Stenosis",
];

const steps = [
  { num: "1", title: "Structural Analysis", desc: "Your corrective care journey begins with a thorough evaluation including digital X-rays, postural analysis, and neurological testing. Dr. Courtney measures specific spinal angles and curvatures to establish an objective baseline of your spinal health." },
  { num: "2", title: "Correction Phase", desc: "Based on your X-ray findings, Dr. Courtney designs a progressive correction program. This phase involves consistent adjustments, spinal molding exercises, and specific home care protocols designed to reshape your spine toward its optimal structure." },
  { num: "3", title: "Progress & Maintenance", desc: "Follow-up X-rays and re-evaluations track your structural progress objectively. Once correction is achieved, a maintenance plan preserves your results — much like wearing a retainer after braces to keep teeth in their new position." },
];

const faqItems = [
  { question: "What is the difference between corrective and relief care?", answer: "Relief care focuses on reducing symptoms — pain, stiffness, headaches — and typically ends when the patient feels better. Corrective care goes further by addressing the structural cause of those symptoms. Using X-ray analysis, Dr. Courtney identifies measurable misalignments and designs a plan to progressively reshape the spine. Think of it as the difference between taking aspirin for a headache and fixing the posture pattern that causes the headache." },
  { question: "How long does corrective care take?", answer: "Corrective care programs typically range from several months to over a year, depending on the severity of your spinal misalignment, how long the condition has existed, your age, and how consistently you follow your care plan. Dr. Courtney provides a clear timeline based on your initial X-ray findings and adjusts the plan as your spine responds to care." },
  { question: "Do I need X-rays for corrective care?", answer: "Yes. X-rays are essential for corrective care because they provide objective, measurable data about your spinal structure. Without imaging, there is no way to precisely determine the degree of misalignment, plan an accurate correction strategy, or verify that structural changes are actually occurring. Dr. Courtney takes X-rays only when clinically necessary and uses digital technology to minimize exposure." },
  { question: "Will my spine stay corrected after care?", answer: "When corrective care is completed properly and followed by an appropriate maintenance schedule, structural improvements are durable. However, the spine is subject to ongoing physical stress from daily activities, posture habits, and aging. A periodic maintenance adjustment — similar to regular dental cleanings — helps preserve your correction and catch any regression early." },
  { question: "Is advanced spinal correction painful?", answer: "Most patients find corrective adjustments comfortable. Some may experience mild soreness as the spine adapts to its improved position, particularly in the early phases of care. This is a normal part of the correction process and typically resolves quickly. Dr. Courtney monitors your comfort throughout and adjusts her approach as needed." },
];

const icons = {
  heart: <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>,
  star: <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>,
  shield: <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
  activity: <svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>,
};

export default function AdvancedSpinalCorrectionPage() {
  return (
    <main>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="page-hero__text reveal">
            <p className="page-hero__breadcrumb">
              <Link href="/">Home</Link> &rsaquo; Services &rsaquo; Advanced Spinal Correction
            </p>
            <h1 className="page-hero__headline">
              <span style={{ fontWeight: 400 }}>Advanced Spinal</span>
              <br />
              <span className="text-green" style={{ fontWeight: 800 }}>Correction</span>
            </h1>
            <p className="page-hero__sub">
              Evidence-based corrective care that goes beyond symptom relief. Dr. Courtney uses X-ray analysis and progressive correction programs to restore your spine&rsquo;s proper structure.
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
              <h2>Fixing the structure, not just the symptoms.</h2>
              <p>Your spine has specific curves that are biomechanically optimal — a lordosis in the neck and low back, a kyphosis in the mid-back. When these curves are lost, reduced, or reversed due to injury, poor posture, or years of accumulated stress, the result is accelerated degeneration, chronic pain, and compromised nervous system function.</p>
              <p>Advanced spinal correction at MaxLiving Dripping Springs is a structured, evidence-based approach to restoring those curves. Dr. Courtney uses pre- and post-X-ray analysis to measure your spinal structure objectively, then designs a progressive correction program to reshape it toward its ideal alignment.</p>
              <p>This is not the same as getting adjusted until you feel better. Corrective care changes the actual <strong>structure</strong> of your spine — producing measurable, lasting results that relief care alone cannot achieve.</p>
            </div>
            <div className="split__img" style={{ background: "linear-gradient(135deg,#E6F7ED,#c8dfc4,#d4c5b0)" }} />
          </div>
        </div>
      </section>

      {/* Corrective vs Relief Care */}
      <section className="page-section page-section--green">
        <div className="container">
          <p className="eyebrow reveal">Why It Matters</p>
          <h2 className="reveal" style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 40 }}>Corrective care vs. relief care.</h2>
          <div className="split split--45-55 reveal">
            <div className="split__img" style={{ background: "linear-gradient(135deg,#d4ddd0,#c4d4be,#b8caa8)" }} />
            <div className="split__content">
              <p>Relief care is valuable — it gets you out of pain. But stopping care when pain subsides is like removing your braces because your teeth look &ldquo;good enough.&rdquo; The underlying structural problem remains, and without correction, it will continue to worsen over time.</p>
              <p>Corrective care works in phases. The initial intensive phase reduces pain and begins structural change. The corrective phase focuses on reshaping spinal curvature using targeted adjustments, traction, and rehabilitative exercises. The maintenance phase preserves your results long-term.</p>
              <p>Dr. Courtney tracks your progress with objective measurements — comparing X-ray angles from the start of care to follow-up imaging. You don&rsquo;t have to guess whether care is working. You can see it.</p>
              <div className="pull-quote" style={{ marginTop: 24 }}>
                <p>&ldquo;Feeling better is a great start. But real health means your spine is structurally sound — not just pain-free.&rdquo;</p>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>How spinal correction transforms your health.</h2>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Structural conditions we correct.</h2>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>How corrective care works.</h2>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>How spinal correction fits the 5 Essentials.</h2>
          </div>
          <div className="mini-stepper reveal">
            {["Core Chiropractic", "Nutrition", "Mindset", "Oxygen & Exercise", "Minimize Toxins"].map((label, i) => (
              <div key={label} className={`mini-stepper__step${i === 0 ? " active" : ""}`}>
                <div className="mini-stepper__dot">{i + 1}</div>
                <span className="mini-stepper__label">{label}</span>
              </div>
            ))}
          </div>
          <div className="reveal" style={{ maxWidth: 740, margin: "32px auto 0", textAlign: "center" }}>
            <p style={{ fontSize: 16, color: "var(--text-secondary)", lineHeight: 1.7 }}>
              Advanced spinal correction is the deepest application of the <strong>Core Chiropractic</strong> essential. When your spinal structure is restored, every other essential works more effectively. Nutrients reach cells more efficiently through improved nerve supply. Your body handles stress better. Exercise becomes safer with proper structural support. And a well-functioning nervous system enhances your body&rsquo;s natural detoxification pathways.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="page-section page-section--white">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 48px" }} className="reveal">
            <p className="eyebrow">FAQ</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Questions about spinal correction.</h2>
          </div>
          <FAQ items={faqItems} centered />
        </div>
      </section>

      {/* Related Services */}
      <section className="page-section page-section--green">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 40px" }} className="reveal">
            <p className="eyebrow">Related Services</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 8 }}>Support your correction.</h2>
          </div>
          <div className="related-grid reveal">
            <div className="related-card">
              <h3>Chiropractic Adjustments</h3>
              <p>Regular adjustments are the core of every correction program. Dr. Courtney&rsquo;s precise, neurologically-based adjustments drive the structural changes your spine needs.</p>
              <Link href="/chiropractic-adjustments-dripping-springs">Learn More &rarr;</Link>
            </div>
            <div className="related-card">
              <h3>Massage Therapy</h3>
              <p>Therapeutic massage releases the muscle tension that resists structural correction. Combining massage with adjustments helps your spine hold its new position longer.</p>
              <Link href="/massage-therapy-dripping-springs">Learn More &rarr;</Link>
            </div>
            <div className="related-card">
              <h3>Nutritional Guidance</h3>
              <p>Anti-inflammatory nutrition and targeted supplementation support disc health, reduce inflammation, and accelerate the healing process during corrective care.</p>
              <Link href="/nutritional-guidance-dripping-springs">Learn More &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />
      <ConversionCTA
        headline="Real correction for"
        highlightedText="lasting results."
        description="Schedule your spinal evaluation with Dr. Courtney today. Call (512) 503-3833."
      />
    </main>
  );
}
