import type { Metadata } from "next";
import Link from "next/link";
import FAQ from "@/components/FAQ";
import ConversionCTA from "@/components/ConversionCTA";
import TrustStrip from "@/components/TrustStrip";

export const metadata: Metadata = {
  title: "New Patient Info | MaxLiving Chiropractic - Dripping Springs TX",
  description:
    "Everything new patients need to know about their first visit to MaxLiving Chiropractic in Dripping Springs. New patient special includes consultation, exam, and first adjustment.",
};

const faqItems = [
  { question: "How long is the first visit?", answer: "Plan for about 45\u201360 minutes. This gives Dr. Courtney time for a thorough consultation, examination, X-rays if needed, and your first adjustment." },
  { question: "Do I need a referral?", answer: "No referral is needed. You can book directly by calling (512) 503-3833 or using our online form." },
  { question: "What should I wear?", answer: "Wear comfortable, loose-fitting clothing that allows for movement. We want you to be relaxed during your visit." },
  { question: "Is chiropractic safe for children?", answer: "Absolutely. Dr. Courtney has specialized pediatric training. Adjustments for children are extremely gentle \u2014 about the pressure you\u2019d use to check a ripe tomato." },
  { question: "Do you accept my insurance?", answer: "We accept many insurance plans and are listed on ClassPass. Contact our office at (512) 503-3833 to verify your specific coverage." },
];

export default function NewPatientPage() {
  return (
    <main>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="page-hero__text reveal">
            <p className="page-hero__breadcrumb">
              <Link href="/">Home</Link> &rsaquo; New Patients
            </p>
            <h1 className="page-hero__headline">
              <span style={{ fontWeight: 400 }}>Your first visit</span>
              <br />
              <span className="text-green" style={{ fontWeight: 800 }}>made easy.</span>
            </h1>
            <p className="page-hero__sub">
              We know visiting a new office can feel overwhelming. Here&rsquo;s exactly what to expect.
            </p>
          </div>
          <div className="page-hero__photo reveal" style={{ transitionDelay: ".15s", background: "linear-gradient(135deg,#b8d4c8 0%,#8ab89e 40%,#5a8f6e 100%)" }} />
        </div>
      </section>

      {/* Process Steps */}
      <section className="page-section page-section--white">
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: 48 }}>
            <p className="eyebrow">What to Expect</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>
              Three simple steps to <span className="text-green">better health.</span>
            </h2>
          </div>
          <div className="process-steps reveal" style={{ margin: "0 auto" }}>
            {[
              { num: "1", title: "Book Your Visit", desc: "Call (512) 503-3833 or use our online form. ClassPass accepted. Pick the time that works for your family." },
              { num: "2", title: "Your Assessment", desc: "X-rays, full exam, and nervous system evaluation. Dr. Courtney finds the root cause \u2014 not just the symptoms." },
              { num: "3", title: "Your 5 Essentials Plan", desc: "A whole-body plan: chiropractic + nutrition + mindset + exercise + detox. Personalized to your body and your family." },
            ].map((step) => (
              <div key={step.num} className="process-step">
                <div className="process-step__num">{step.num}</div>
                <div className="process-step__content">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Patient Offer */}
      <section className="page-section page-section--dark">
        <div className="container">
          <div className="reveal" style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
            <p className="eyebrow" style={{ color: "rgba(255,255,255,.5)" }}>New Patient Special</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, color: "var(--text-light)", marginBottom: 16 }}>
              <span style={{ color: "var(--gold)", fontSize: 48 }}>Call for Details</span>
            </h2>
            <p style={{ fontSize: 16, color: "rgba(245,245,240,.7)", marginBottom: 8 }}>
              Consultation + Exam + First Adjustment
            </p>
            <p style={{ fontSize: 14, color: "rgba(245,245,240,.5)", marginBottom: 32 }}>
              ClassPass accepted &middot; Most insurance plans welcome
            </p>
            <Link href="/schedule-appointment" className="btn btn--green">
              Book My Visit &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Dr. Courtney's Promise */}
      <section className="page-section page-section--white">
        <div className="container">
          <div className="split split--45-55 reveal">
            <div className="split__img" style={{ overflow: "hidden" }}><img src="/images/cta-secondary.png" alt="Dr. Courtney Lampkin with a patient" style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div>
            <div className="split__content">
              <p className="eyebrow">Dr. Courtney&rsquo;s Promise</p>
              <h2>You&rsquo;ll never feel like <span className="text-green">just a number.</span></h2>
              <p>
                Every patient gets a personalized plan built on the 5 Essentials. Dr. Courtney takes time to listen, understand your history, and create a care plan designed specifically for you and your family.
              </p>
              <p>
                Whether you&rsquo;re a pregnant mom, a parent with a colicky baby, or someone dealing with chronic pain &mdash; you&rsquo;ll be seen, heard, and cared for.
              </p>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* FAQ */}
      <section className="page-section page-section--green">
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: 48 }}>
            <p className="eyebrow">New Patient FAQ</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>
              Common questions from <span className="text-green">new patients.</span>
            </h2>
          </div>
          <FAQ items={faqItems} centered />
        </div>
      </section>

      <ConversionCTA
        headline="Ready to start your"
        highlightedText="health transformation?"
      />
    </main>
  );
}
