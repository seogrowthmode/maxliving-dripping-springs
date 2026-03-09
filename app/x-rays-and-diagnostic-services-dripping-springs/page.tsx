import type { Metadata } from "next";
import Link from "next/link";
import FAQ from "@/components/FAQ";
import ConversionCTA from "@/components/ConversionCTA";
import TrustStrip from "@/components/TrustStrip";

export const metadata: Metadata = {
  title: "X-rays & Diagnostic Services Dripping Springs TX | MaxLiving",
  description:
    "On-site digital X-ray imaging and diagnostic services at MaxLiving Chiropractic in Dripping Springs. Dr. Courtney Lampkin uses evidence-based spinal assessment to guide every care plan.",
};

const benefits = [
  { title: "Accuracy", desc: "Digital X-rays reveal the exact position, curvature, and condition of every vertebra. Dr. Courtney can identify misalignments, degeneration, and structural issues that a physical exam alone cannot detect.", icon: "star" },
  { title: "Targeted Care", desc: "When Dr. Courtney can see precisely what is happening in your spine, she can deliver adjustments with greater specificity. Your care plan is built on objective evidence, not guesswork.", icon: "shield" },
  { title: "Progress Tracking", desc: "Follow-up imaging at key milestones shows exactly how your spine is responding to care. Comparing before-and-after X-rays gives you visible proof of structural improvement over time.", icon: "activity" },
  { title: "Peace of Mind", desc: "Seeing your own spine helps you understand your condition in a way that words cannot. Many patients say that viewing their X-rays was the moment their health journey truly clicked.", icon: "heart" },
];

const conditions = [
  "Spinal Misalignment", "Disc Issues", "Scoliosis", "Degenerative Changes",
  "Post-Injury Assessment", "Postural Analysis", "Structural Abnormalities",
  "Chronic Pain Evaluation",
];

const steps = [
  { num: "1", title: "Consultation & History", desc: "Before any imaging, Dr. Courtney conducts a thorough conversation about your symptoms, health history, prior injuries, and goals. This context helps her determine exactly which views are needed and what to look for on your films." },
  { num: "2", title: "Digital X-Ray Imaging", desc: "Using on-site digital X-ray equipment, Dr. Courtney captures the specific views needed to evaluate your spinal alignment, disc spacing, curvature, and any structural concerns. Digital imaging produces high-resolution results with significantly lower radiation than traditional film." },
  { num: "3", title: "Findings Review", desc: "Dr. Courtney reviews your X-rays with you side by side, pointing out areas of concern and explaining what each finding means for your health. This conversation becomes the foundation for building your personalized care plan based on objective evidence." },
];

const faqItems = [
  { question: "Are X-rays necessary before starting chiropractic care?", answer: "Not every patient requires X-rays, but Dr. Courtney recommends diagnostic imaging when your history, symptoms, or examination findings indicate that structural information would significantly improve the accuracy and safety of your care. X-rays are especially valuable for patients with chronic pain, trauma history, suspected scoliosis, or degenerative conditions." },
  { question: "How much radiation exposure do digital X-rays produce?", answer: "Digital X-rays produce significantly less radiation than traditional film X-rays — typically 50 to 80 percent less. The exposure from a standard spinal X-ray series is comparable to the amount of background radiation you receive naturally over a few days. Dr. Courtney follows strict protocols to minimize exposure while obtaining the diagnostic information needed." },
  { question: "Will my insurance cover X-rays at your office?", answer: "Many insurance plans cover diagnostic X-rays when medically indicated. Dr. Courtney's team will verify your coverage and explain any out-of-pocket costs before imaging is performed. If you are uninsured or have questions about fees, the team is happy to discuss pricing upfront so there are no surprises." },
  { question: "How long does the X-ray process take?", answer: "The imaging itself takes approximately 10 to 15 minutes depending on the number of views needed. Digital technology means images are available for review almost immediately — there is no waiting for film development. Most patients have their consultation, imaging, and findings review completed within a single visit." },
  { question: "Will I need follow-up X-rays during my care?", answer: "Progress imaging is recommended at specific milestones in your care plan — typically after the initial corrective phase — to objectively measure structural changes. Comparing your initial films to follow-up images provides both you and Dr. Courtney with visible evidence of how your spine is responding to care, and it helps guide any adjustments to your ongoing plan." },
];

const icons = {
  heart: <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>,
  star: <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>,
  shield: <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
  activity: <svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>,
};

export default function XRaysDiagnosticServicesPage() {
  return (
    <main>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="page-hero__text reveal">
            <p className="page-hero__breadcrumb">
              <Link href="/">Home</Link> &rsaquo; Services &rsaquo; X-rays &amp; Diagnostics
            </p>
            <h1 className="page-hero__headline">
              <span style={{ fontWeight: 400 }}>X-rays &amp;</span>
              <br />
              <span className="text-green" style={{ fontWeight: 800 }}>Diagnostics</span>
            </h1>
            <p className="page-hero__sub">
              On-site digital X-ray imaging in Dripping Springs. Dr. Courtney uses evidence-based spinal assessment to see exactly what is happening before building your care plan.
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
              <h2>See the full picture before care begins.</h2>
              <p>Your symptoms tell part of the story. Your X-rays tell the rest. At MaxLiving Chiropractic in Dripping Springs, Dr. Courtney Lampkin uses on-site digital X-ray imaging to look beyond what hands can feel and eyes can see, revealing the structural reality of your spine before any adjustment is made.</p>
              <p>Digital imaging provides high-resolution views of spinal alignment, disc spacing, joint integrity, and curvature — the information Dr. Courtney needs to design a care plan that targets your specific structural issues with precision rather than assumption.</p>
              <p>This evidence-based approach means your adjustments are more accurate, your care plan is more targeted, and your progress can be measured objectively over time. It is the difference between treating symptoms and correcting the cause.</p>
            </div>
            <div className="split__img" style={{ background: "linear-gradient(135deg,#E6F7ED,#c8dfc4,#d4c5b0)" }} />
          </div>
        </div>
      </section>

      {/* See Your Spine */}
      <section className="page-section page-section--green">
        <div className="container">
          <p className="eyebrow reveal">See Your Spine</p>
          <h2 className="reveal" style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 40 }}>What X-rays reveal that symptoms cannot.</h2>
          <div className="split split--45-55 reveal">
            <div className="split__img" style={{ background: "linear-gradient(135deg,#d4ddd0,#c4d4be,#b8caa8)" }} />
            <div className="split__content">
              <p>Pain is a signal, not a diagnosis. Two patients can present with identical symptoms — headaches, low back pain, neck stiffness — and have completely different structural causes. Without imaging, care becomes educated guessing. With imaging, it becomes precise intervention.</p>
              <p>Digital X-rays allow Dr. Courtney to identify subluxations that are not palpable, measure spinal curvatures down to the degree, detect early-stage degenerative changes before they become advanced, and assess disc spacing that indicates compression or inflammation.</p>
              <p>For patients who have tried chiropractic before without lasting results, imaging often reveals the missing piece — a structural issue that was never identified and therefore never properly addressed.</p>
              <div className="pull-quote" style={{ marginTop: 24 }}>
                <p>&ldquo;When patients see their own spine on screen, they understand their condition instantly. That understanding changes how they engage with their care — it becomes their mission, not just their appointment.&rdquo;</p>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Why diagnostic imaging matters.</h2>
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
            <p className="eyebrow">What We Evaluate</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Conditions and concerns we assess with imaging.</h2>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>What to expect during your diagnostic visit.</h2>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Diagnostics power the 5 Essentials.</h2>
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
              Diagnostic imaging is the starting point for the <strong>Core Chiropractic</strong> essential. Before Dr. Courtney can deliver precise, targeted adjustments, she needs to see the structural reality of your spine. X-ray findings inform not only your adjustment protocol but also your exercise recommendations, nutritional priorities, and the overall trajectory of your personalized care plan across all five essentials.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="page-section page-section--white">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 48px" }} className="reveal">
            <p className="eyebrow">FAQ</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Questions about X-rays and diagnostics.</h2>
          </div>
          <FAQ items={faqItems} centered />
        </div>
      </section>

      {/* Related Services */}
      <section className="page-section page-section--green">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 40px" }} className="reveal">
            <p className="eyebrow">Related Services</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 8 }}>From diagnosis to correction.</h2>
          </div>
          <div className="related-grid reveal">
            <div className="related-card">
              <h3>Advanced Spinal Correction</h3>
              <p>Once imaging reveals the structural issues, Dr. Courtney applies advanced correction techniques to systematically restore proper spinal alignment and curvature over time.</p>
              <Link href="/advanced-spinal-correction-dripping-springs">Learn More &rarr;</Link>
            </div>
            <div className="related-card">
              <h3>Chiropractic Adjustments</h3>
              <p>Precise, specific adjustments guided by your X-ray findings target the exact vertebrae and segments that need correction — no guesswork involved.</p>
              <Link href="/chiropractic-adjustments-dripping-springs">Learn More &rarr;</Link>
            </div>
            <div className="related-card">
              <h3>Personalized Care Plans</h3>
              <p>Your diagnostic findings become the blueprint for a comprehensive care plan built on the 5 Essentials framework, tailored to your unique structural needs.</p>
              <Link href="/personalized-care-plans-dripping-springs">Learn More &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />
      <ConversionCTA
        headline="See your spine"
        highlightedText="clearly."
        description="Call (512) 503-3833 or schedule your diagnostic assessment with Dr. Courtney today."
      />
    </main>
  );
}
