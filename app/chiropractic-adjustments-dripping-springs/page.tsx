import type { Metadata } from "next";
import Link from "next/link";
import FAQ from "@/components/FAQ";
import ConversionCTA from "@/components/ConversionCTA";
import TrustStrip from "@/components/TrustStrip";

export const metadata: Metadata = {
  title: "Chiropractic Adjustments Dripping Springs TX | MaxLiving",
  description:
    "Neurologically-based chiropractic adjustments in Dripping Springs TX. Dr. Courtney Lampkin corrects subluxations to restore nervous system function and whole-body health at MaxLiving.",
};

const benefits = [
  { title: "Pain Relief", desc: "Chiropractic adjustments address the root cause of pain rather than masking symptoms. By correcting spinal misalignments, Dr. Courtney restores proper joint function and reduces nerve irritation that causes back pain, neck pain, and headaches.", icon: "heart" },
  { title: "Nervous System Function", desc: "Your nervous system controls every cell, tissue, and organ in your body. Subluxations create interference in that communication. Adjustments remove interference so your brain and body can communicate clearly.", icon: "star" },
  { title: "Greater Mobility", desc: "Restricted spinal joints lead to stiffness, reduced range of motion, and compensatory movement patterns. Regular adjustments restore proper joint mechanics, helping you move freely and without limitation.", icon: "shield" },
  { title: "Whole-Body Health", desc: "Chiropractic is not just about the spine — it is about optimizing the system that runs everything. Patients regularly report improved sleep, digestion, energy, and immune function alongside pain relief.", icon: "activity" },
];

const conditions = [
  "Back Pain", "Neck Pain", "Headaches", "Migraines",
  "Sciatica", "Joint Pain", "Poor Posture", "Numbness/Tingling",
  "Muscle Tension", "Fatigue",
];

const steps = [
  { num: "1", title: "Comprehensive Evaluation", desc: "Your first visit includes a detailed health history, neurological and orthopedic testing, and postural analysis. Dr. Courtney takes time to understand not just your symptoms but the underlying cause of your condition." },
  { num: "2", title: "Diagnostic Imaging", desc: "When clinically indicated, digital X-rays reveal the structural position of your spine, disc health, and areas of degeneration. This objective data guides a precise, targeted adjustment strategy — no guesswork." },
  { num: "3", title: "Your Adjustment Plan", desc: "Dr. Courtney presents her findings and recommends a care plan tailored to your specific spinal condition. She explains what she found, why it matters, and how her correction strategy will restore function over time." },
];

const faqItems = [
  { question: "What is a chiropractic adjustment?", answer: "A chiropractic adjustment is a precise, controlled force applied to a specific spinal joint that is not moving correctly or is misaligned (subluxated). The goal is to restore proper position and motion to the joint, reducing nerve interference and allowing the nervous system to function optimally. Dr. Courtney uses her hands to deliver adjustments with specificity and care." },
  { question: "Does the adjustment hurt?", answer: "Most patients find adjustments comfortable and even relieving. You may hear a popping sound — this is simply gas releasing from the joint capsule, similar to cracking your knuckles. Some patients experience mild soreness after their first few visits as the body adapts to its improved alignment, similar to how you might feel after a new exercise." },
  { question: "How is MaxLiving different from other chiropractic offices?", answer: "MaxLiving practices neurologically-based chiropractic care, meaning the focus is on the nervous system — not just pain. Dr. Courtney looks beyond symptoms to find the structural cause of dysfunction. Her 5 Essentials approach also addresses nutrition, mindset, exercise, and toxin reduction, providing comprehensive health transformation rather than temporary relief." },
  { question: "How many visits will I need?", answer: "Your care plan depends on the severity and duration of your condition, your spinal structure, and your health goals. Some patients seeking relief from acute pain see improvement quickly. Those pursuing corrective care — actually changing the structure of their spine — commit to a longer plan. Dr. Courtney presents clear recommendations based on objective findings." },
  { question: "Can chiropractic help even if I am not in pain?", answer: "Yes. Many subluxations exist without pain — just as a cavity can form before a toothache. Regular chiropractic care maintains proper nervous system function, supports immune health, and prevents small misalignments from becoming chronic structural problems. Many of our patients come in for wellness care, not crisis care." },
];

const icons = {
  heart: <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>,
  star: <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>,
  shield: <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
  activity: <svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>,
};

export default function ChiropracticAdjustmentsPage() {
  return (
    <main>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="page-hero__text reveal">
            <p className="page-hero__breadcrumb">
              <Link href="/">Home</Link> &rsaquo; Services &rsaquo; Chiropractic Adjustments
            </p>
            <h1 className="page-hero__headline">
              <span style={{ fontWeight: 400 }}>Chiropractic</span>
              <br />
              <span className="text-green" style={{ fontWeight: 800 }}>Adjustments</span>
            </h1>
            <p className="page-hero__sub">
              Neurologically-based chiropractic care that goes beyond pain relief. Dr. Courtney corrects subluxations to restore the communication between your brain and body.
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
              <h2>More than pain relief. Real correction.</h2>
              <p>Most people think of chiropractic as a treatment for back pain. While adjustments are remarkably effective for pain, the true purpose runs much deeper. Your spine protects your spinal cord — the superhighway between your brain and every organ, tissue, and cell in your body. When vertebrae shift out of alignment, they create interference in that communication.</p>
              <p>Dr. Courtney Lampkin practices neurologically-based chiropractic, meaning her primary focus is the nervous system. Every adjustment she delivers is designed to reduce subluxation, restore proper nerve flow, and allow your body to heal and regulate itself the way it was designed to.</p>
              <p>At MaxLiving Dripping Springs, chiropractic adjustments are the foundation of a comprehensive approach to health that includes all <strong>5 Essentials</strong> — because lasting health requires more than symptom management.</p>
            </div>
            <div className="split__img" style={{ background: "linear-gradient(135deg,#E6F7ED,#c8dfc4,#d4c5b0)" }} />
          </div>
        </div>
      </section>

      {/* Neurologically-Based Chiropractic */}
      <section className="page-section page-section--green">
        <div className="container">
          <p className="eyebrow reveal">Our Approach</p>
          <h2 className="reveal" style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 40 }}>Neurologically-based chiropractic care.</h2>
          <div className="split split--45-55 reveal">
            <div className="split__img" style={{ background: "linear-gradient(135deg,#d4ddd0,#c4d4be,#b8caa8)" }} />
            <div className="split__content">
              <p>Every function in your body — from your heartbeat to your immune response to digesting your lunch — is controlled by your nervous system. When spinal bones shift out of their proper position, they put pressure on the delicate nerves exiting the spinal cord. This is called a subluxation, and it disrupts the signals your brain sends to the rest of your body.</p>
              <p>Neurologically-based chiropractic focuses on finding and correcting these subluxations with precision. Dr. Courtney uses specific spinal analysis, palpation, and diagnostic imaging to locate exactly where interference exists, then delivers targeted adjustments to restore proper alignment and nerve function.</p>
              <p>The result is not just less pain — it is a body that works better. Patients often report improvements in areas they never expected: better sleep, more energy, stronger immunity, and clearer thinking.</p>
              <div className="pull-quote" style={{ marginTop: 24 }}>
                <p>&ldquo;We don&rsquo;t chase symptoms. We find the cause, correct the structure, and let the body do what it was designed to do — heal.&rdquo;</p>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>How chiropractic adjustments help.</h2>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Common conditions we help with.</h2>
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
            <p className="eyebrow">Your Visit</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>What to expect at your first visit.</h2>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>How adjustments fit the 5 Essentials.</h2>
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
              Chiropractic adjustments are the <strong>Core Chiropractic</strong> essential &mdash; the foundation of the MaxLiving 5 Essentials framework. A properly aligned spine and clear nervous system amplify the benefits of every other essential: nutrition absorbs better, exercise is safer and more effective, stress management becomes easier, and your body can detoxify more efficiently.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="page-section page-section--white">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 48px" }} className="reveal">
            <p className="eyebrow">FAQ</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Questions about chiropractic adjustments.</h2>
          </div>
          <FAQ items={faqItems} centered />
        </div>
      </section>

      {/* Related Services */}
      <section className="page-section page-section--green">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 40px" }} className="reveal">
            <p className="eyebrow">Related Services</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 8 }}>Expand your care.</h2>
          </div>
          <div className="related-grid reveal">
            <div className="related-card">
              <h3>Advanced Spinal Correction</h3>
              <p>For patients who need structural rehabilitation beyond standard adjustments. Progressive correction programs that reshape spinal curvature over time.</p>
              <Link href="/advanced-spinal-correction-dripping-springs">Learn More &rarr;</Link>
            </div>
            <div className="related-card">
              <h3>Massage Therapy</h3>
              <p>Therapeutic massage works synergistically with adjustments — releasing muscle tension so your spine holds its correction longer and heals faster.</p>
              <Link href="/massage-therapy-dripping-springs">Learn More &rarr;</Link>
            </div>
            <div className="related-card">
              <h3>Nutritional Guidance</h3>
              <p>Anti-inflammatory nutrition supports your body&rsquo;s healing process and complements the structural corrections achieved through chiropractic care.</p>
              <Link href="/nutritional-guidance-dripping-springs">Learn More &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />
      <ConversionCTA
        headline="Your health transformation"
        highlightedText="starts with your spine."
        description="Schedule your chiropractic evaluation with Dr. Courtney today. Call (512) 503-3833."
      />
    </main>
  );
}
