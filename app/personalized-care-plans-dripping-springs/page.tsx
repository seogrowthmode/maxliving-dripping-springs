import type { Metadata } from "next";
import Link from "next/link";
import FAQ from "@/components/FAQ";
import ConversionCTA from "@/components/ConversionCTA";
import TrustStrip from "@/components/TrustStrip";

export const metadata: Metadata = {
  title: "Personalized Care Plans Dripping Springs TX | MaxLiving Chiropractic",
  description:
    "Individualized care plans built on the 5 Essentials framework at MaxLiving Chiropractic in Dripping Springs. Dr. Courtney Lampkin creates whole-body wellness strategies for every patient.",
};

const benefits = [
  { title: "Whole-Body Approach", desc: "Your care plan addresses every dimension of health — spinal alignment, nutrition, mindset, movement, and toxin reduction — so nothing gets overlooked and your body can heal comprehensively.", icon: "heart" },
  { title: "Measurable Progress", desc: "Every plan includes clear milestones and objective checkpoints. You'll see exactly how your body is responding through follow-up assessments, re-exams, and progress imaging when appropriate.", icon: "star" },
  { title: "Adaptive Strategy", desc: "Life changes, and so does your care plan. Dr. Courtney continuously adjusts your protocol based on how you respond, ensuring your plan evolves with your health journey.", icon: "shield" },
  { title: "Family Integration", desc: "The 5 Essentials framework scales to your entire household. Dr. Courtney regularly designs coordinated care plans for couples, parents and children, and multi-generational families.", icon: "activity" },
];

const conditions = [
  "Chronic Pain", "Weight Issues", "Low Energy", "Stress/Anxiety",
  "Digestive Problems", "Sleep Disorders", "Hormonal Imbalance",
  "Autoimmune Conditions", "Family Wellness", "Preventive Care",
];

const steps = [
  { num: "1", title: "Comprehensive Assessment", desc: "Your journey begins with an in-depth consultation, spinal examination, and diagnostic imaging when indicated. Dr. Courtney evaluates your spine, nervous system, lifestyle habits, nutritional status, and health history to build a complete picture of where you are today." },
  { num: "2", title: "Custom Plan Design", desc: "Using findings from your assessment, Dr. Courtney maps out a care plan structured around all five essentials. This includes adjustment frequency, nutritional recommendations, exercise protocols, mindset strategies, and toxin reduction steps — all tailored to your unique needs and goals." },
  { num: "3", title: "Ongoing Optimization", desc: "Your plan is a living document. Through regular progress evaluations, re-examinations, and honest conversation, Dr. Courtney refines your protocol so you continue advancing toward optimal health month after month." },
];

const faqItems = [
  { question: "What makes a personalized care plan different from a standard treatment plan?", answer: "A standard treatment plan typically focuses on a single symptom or condition. Dr. Courtney's personalized care plans are built on the 5 Essentials framework, which means they address your spinal health, nutrition, mental wellness, exercise habits, and toxic load simultaneously. The result is a comprehensive strategy designed around your body, your goals, and your lifestyle — not a generic protocol applied to every patient." },
  { question: "How long does a typical care plan last?", answer: "Plan duration depends on your assessment findings and health goals. Initial corrective phases often span 8 to 12 weeks with more frequent visits, transitioning into a stabilization phase and eventually wellness maintenance. Dr. Courtney reviews your progress at scheduled checkpoints and adjusts the timeline based on objective measurements and how your body responds." },
  { question: "Can my whole family be on care plans together?", answer: "Absolutely. Dr. Courtney frequently works with entire families — from infants to grandparents — designing coordinated care plans that fit each family member's age, health status, and goals. Family plans often share nutritional and lifestyle strategies while maintaining individualized adjustment and exercise protocols for each person." },
  { question: "Do I need to follow every part of the plan, or just the adjustments?", answer: "Chiropractic adjustments are the foundation, but the 5 Essentials work together synergistically. Patients who follow all five components consistently see faster, more lasting results. That said, Dr. Courtney meets you where you are. Your plan is designed to be realistic and achievable, and you can build on each essential at your own pace." },
  { question: "How much does a personalized care plan cost?", answer: "Plan costs vary based on the complexity of your case, recommended visit frequency, and any additional diagnostics needed. Dr. Courtney's team will walk you through all fees during your initial consultation so there are no surprises. Many patients find that addressing the root cause through a structured plan is far more cost-effective than managing symptoms indefinitely." },
];

const icons = {
  heart: <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>,
  star: <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>,
  shield: <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
  activity: <svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>,
};

export default function PersonalizedCarePlansPage() {
  return (
    <main>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="page-hero__text reveal">
            <p className="page-hero__breadcrumb">
              <Link href="/">Home</Link> &rsaquo; Services &rsaquo; Personalized Care Plans
            </p>
            <h1 className="page-hero__headline">
              <span style={{ fontWeight: 400 }}>Personalized</span>
              <br />
              <span className="text-green" style={{ fontWeight: 800 }}>Care Plans</span>
            </h1>
            <p className="page-hero__sub">
              No two bodies are the same. Dr. Courtney builds individualized care plans around the 5 Essentials framework so every patient in Dripping Springs gets a strategy designed for their life, their goals, and their health.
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
              <h2>Your health deserves more than a generic protocol.</h2>
              <p>Most healthcare follows a one-size-fits-all model: identify a symptom, prescribe a standard response, and hope for the best. At MaxLiving Chiropractic in Dripping Springs, Dr. Courtney Lampkin takes a fundamentally different approach. Every patient receives a care plan built from the ground up around their unique assessment findings, health history, lifestyle, and goals.</p>
              <p>This is not a cookie-cutter adjustment schedule. Your personalized care plan integrates all five of the MaxLiving essentials — Core Chiropractic, Nutrition, Mindset, Oxygen &amp; Exercise, and Minimize Toxins — into a cohesive strategy that addresses the root causes of your health challenges rather than masking symptoms.</p>
              <p>Whether you are managing chronic pain, recovering from injury, optimizing athletic performance, or simply building a foundation for long-term family wellness, your plan is designed to meet you exactly where you are and move you toward where you want to be.</p>
            </div>
            <div className="split__img" style={{ background: "linear-gradient(135deg,#E6F7ED,#c8dfc4,#d4c5b0)" }} />
          </div>
        </div>
      </section>

      {/* The 5 Essentials Framework */}
      <section className="page-section page-section--green">
        <div className="container">
          <p className="eyebrow reveal">The 5 Essentials Framework</p>
          <h2 className="reveal" style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 40 }}>Five pillars. One integrated plan.</h2>
          <div className="split split--45-55 reveal">
            <div className="split__img" style={{ background: "linear-gradient(135deg,#d4ddd0,#c4d4be,#b8caa8)" }} />
            <div className="split__content">
              <p>The 5 Essentials are not five separate programs — they are five interconnected dimensions of health that work together as a single system. When one essential is neglected, the others cannot produce their full effect. When all five are addressed in coordination, the results compound.</p>
              <p><strong>Core Chiropractic</strong> restores the structural and neurological foundation. <strong>Nutrition</strong> provides the raw materials your body needs to rebuild and regulate. <strong>Mindset</strong> reduces the stress response that undermines healing. <strong>Oxygen &amp; Exercise</strong> strengthens the body and improves cellular function. <strong>Minimize Toxins</strong> removes the barriers that slow recovery and create chronic inflammation.</p>
              <p>Dr. Courtney weaves all five into every care plan, calibrating the emphasis based on what your body needs most. The result is a plan that does not just relieve symptoms — it transforms how your body functions at a foundational level.</p>
              <div className="pull-quote" style={{ marginTop: 24 }}>
                <p>&ldquo;When patients commit to all five essentials, the changes go beyond pain relief. They experience a shift in energy, clarity, and resilience that they didn&rsquo;t know was possible.&rdquo;</p>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Why personalized care plans work.</h2>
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
            <p className="eyebrow">Areas We Address</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Health goals we build plans around.</h2>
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
            <p className="eyebrow">Your Journey</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>How your personalized plan comes together.</h2>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>All five essentials. One unified plan.</h2>
          </div>
          <div className="mini-stepper reveal">
            {["Core Chiropractic", "Nutrition", "Mindset", "Oxygen & Exercise", "Minimize Toxins"].map((label, i) => (
              <div key={label} className={`mini-stepper__step active`}>
                <div className="mini-stepper__dot">{i + 1}</div>
                <span className="mini-stepper__label">{label}</span>
              </div>
            ))}
          </div>
          <div className="reveal" style={{ maxWidth: 740, margin: "32px auto 0", textAlign: "center" }}>
            <p style={{ fontSize: 16, color: "var(--text-secondary)", lineHeight: 1.7 }}>
              Personalized care plans are the thread that ties all five essentials together. <strong>Core Chiropractic</strong> restores your nervous system foundation. <strong>Nutrition</strong> fuels cellular repair and hormonal balance. <strong>Mindset</strong> strategies lower cortisol and build mental resilience. <strong>Oxygen &amp; Exercise</strong> protocols strengthen your body between visits. And <strong>Minimize Toxins</strong> guidance reduces the chemical burden that silently undermines your health. Your plan coordinates all five into a single, actionable roadmap.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="page-section page-section--white">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 48px" }} className="reveal">
            <p className="eyebrow">FAQ</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Questions about personalized care plans.</h2>
          </div>
          <FAQ items={faqItems} centered />
        </div>
      </section>

      {/* Related Services */}
      <section className="page-section page-section--green">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 40px" }} className="reveal">
            <p className="eyebrow">Related Services</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 8 }}>Explore your plan&rsquo;s building blocks.</h2>
          </div>
          <div className="related-grid reveal">
            <div className="related-card">
              <h3>Chiropractic Adjustments</h3>
              <p>The Core Chiropractic essential begins with precise, specific adjustments that restore nervous system function and spinal alignment — the foundation of every care plan.</p>
              <Link href="/chiropractic-adjustments-dripping-springs">Learn More &rarr;</Link>
            </div>
            <div className="related-card">
              <h3>Nutritional Guidance</h3>
              <p>Evidence-based nutritional strategies tailored to your assessment findings help fuel healing, reduce inflammation, and support every system in your body.</p>
              <Link href="/nutritional-guidance-dripping-springs">Learn More &rarr;</Link>
            </div>
            <div className="related-card">
              <h3>Corrective Exercises</h3>
              <p>Custom exercise protocols strengthen the muscles that support your spine, accelerate correction, and give you tools to actively participate in your healing every day.</p>
              <Link href="/corrective-exercises-dripping-springs">Learn More &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />
      <ConversionCTA
        headline="Your personalized plan"
        highlightedText="starts here."
        description="Call (512) 503-3833 or schedule your comprehensive assessment with Dr. Courtney today."
      />
    </main>
  );
}
