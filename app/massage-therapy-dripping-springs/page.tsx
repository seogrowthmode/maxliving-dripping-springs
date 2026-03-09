import type { Metadata } from "next";
import Link from "next/link";
import FAQ from "@/components/FAQ";
import ConversionCTA from "@/components/ConversionCTA";
import TrustStrip from "@/components/TrustStrip";

export const metadata: Metadata = {
  title: "Massage Therapy Dripping Springs TX | MaxLiving Chiropractic",
  description:
    "Therapeutic massage therapy in Dripping Springs TX at MaxLiving Chiropractic. Complementing chiropractic adjustments with targeted muscle work for faster healing and lasting relief.",
};

const benefits = [
  { title: "Muscle Release", desc: "Therapeutic massage targets the deep muscle tension and trigger points that contribute to spinal misalignment. By releasing chronically tight muscles, massage allows your chiropractic adjustments to hold longer and produce better results.", icon: "heart" },
  { title: "Pain Reduction", desc: "Massage therapy reduces pain through multiple mechanisms — decreasing muscle spasm, improving blood flow to damaged tissues, and triggering the release of endorphins. Many patients experience immediate relief following their session.", icon: "star" },
  { title: "Stress Relief", desc: "Chronic stress drives muscle tension, elevates cortisol, and suppresses immune function. Regular massage activates your parasympathetic nervous system, bringing your body out of fight-or-flight mode and into a state of rest and recovery.", icon: "shield" },
  { title: "Faster Recovery", desc: "Whether recovering from an injury, surgery, or an intense workout, massage therapy accelerates healing by increasing circulation, reducing inflammation, and improving lymphatic drainage to clear metabolic waste from tissues.", icon: "activity" },
];

const conditions = [
  "Muscle Tension", "Chronic Pain", "Stress", "Headaches",
  "Sports Injuries", "Prenatal Discomfort", "Poor Circulation",
  "Fibromyalgia", "TMJ", "Insomnia",
];

const steps = [
  { num: "1", title: "Intake & Assessment", desc: "Your massage therapist reviews your health history, current concerns, and goals for the session. If you are also receiving chiropractic care, your therapist coordinates with Dr. Courtney to target the areas that will best support your adjustment plan." },
  { num: "2", title: "Targeted Therapy", desc: "Using a combination of techniques — deep tissue, myofascial release, trigger point therapy, and Swedish massage — your therapist works on the specific muscles and regions identified during assessment. Every session is tailored, never a one-size-fits-all routine." },
  { num: "3", title: "Integrated Follow-Up", desc: "After your session, your therapist provides home care recommendations including stretches and self-care techniques. For patients receiving both massage and chiropractic, sessions are strategically scheduled to maximize the benefit of each treatment." },
];

const faqItems = [
  { question: "How does massage complement chiropractic care?", answer: "Muscles and spine work as an integrated system. Tight, spasming muscles can pull vertebrae out of alignment, and misaligned vertebrae can cause muscles to tighten in compensation. Massage releases the muscular component while chiropractic addresses the skeletal component. Together, they create a more complete and lasting correction than either treatment alone." },
  { question: "What types of massage do you offer?", answer: "Our massage therapists are trained in multiple modalities including deep tissue massage, Swedish massage, myofascial release, trigger point therapy, and prenatal massage. The technique used depends on your specific condition, preferences, and treatment goals. Many sessions incorporate a blend of modalities for optimal results." },
  { question: "Do you offer prenatal massage?", answer: "Yes. Our therapists are trained in prenatal massage techniques that are safe and comfortable for expectant mothers. Prenatal massage helps relieve the muscle tension, swelling, and discomfort that often accompany pregnancy. Many of our prenatal chiropractic patients add massage therapy to their care plan for comprehensive support." },
  { question: "How often should I get a massage?", answer: "Frequency depends on your condition and goals. Patients managing chronic pain or recovering from injury may benefit from weekly sessions initially. Those using massage for general wellness and stress management often do well with bi-weekly or monthly visits. If you are combining massage with chiropractic corrective care, your therapist and Dr. Courtney will coordinate an optimal schedule." },
  { question: "Should I get my massage before or after my adjustment?", answer: "In most cases, receiving massage before your chiropractic adjustment is ideal. When muscles are relaxed, the adjustment is easier to deliver and the correction tends to hold better. However, some patients benefit from post-adjustment massage to help the muscles adapt to the new spinal position. Dr. Courtney and your therapist will determine the best sequence for your situation." },
];

const icons = {
  heart: <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>,
  star: <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>,
  shield: <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
  activity: <svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>,
};

export default function MassageTherapyPage() {
  return (
    <main>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="page-hero__text reveal">
            <p className="page-hero__breadcrumb">
              <Link href="/">Home</Link> &rsaquo; Services &rsaquo; Massage Therapy
            </p>
            <h1 className="page-hero__headline">
              <span style={{ fontWeight: 400 }}>Massage</span>
              <br />
              <span className="text-green" style={{ fontWeight: 800 }}>Therapy</span>
            </h1>
            <p className="page-hero__sub">
              Therapeutic massage that works hand-in-hand with chiropractic care. Targeted muscle work that accelerates healing, reduces pain, and helps your adjustments hold longer.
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
              <h2>Where chiropractic meets muscle therapy.</h2>
              <p>Your spine does not exist in isolation. It is supported, moved, and stabilized by layers of muscle, fascia, and connective tissue. When those soft tissues are chronically tight, inflamed, or damaged, they pull on your skeletal structure — contributing to misalignment and making it harder for your adjustments to hold.</p>
              <p>Massage therapy at MaxLiving Dripping Springs is not a spa experience — it is clinical, targeted therapy designed to complement your chiropractic care. Our therapists work directly with Dr. Courtney to identify the muscle groups that need attention and coordinate treatment for maximum impact.</p>
              <p>Whether you are managing chronic pain, recovering from an injury, navigating pregnancy, or simply want to reduce stress and improve your overall well-being, therapeutic massage is a powerful addition to your care plan.</p>
            </div>
            <div className="split__img" style={{ background: "linear-gradient(135deg,#E6F7ED,#c8dfc4,#d4c5b0)" }} />
          </div>
        </div>
      </section>

      {/* Chiropractic + Massage */}
      <section className="page-section page-section--green">
        <div className="container">
          <p className="eyebrow reveal">Better Together</p>
          <h2 className="reveal" style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 40 }}>Chiropractic + massage: amplified results.</h2>
          <div className="split split--45-55 reveal">
            <div className="split__img" style={{ background: "linear-gradient(135deg,#d4ddd0,#c4d4be,#b8caa8)" }} />
            <div className="split__content">
              <p>Chiropractic adjustments correct skeletal alignment and restore nerve function. Massage therapy releases the muscular tension that resists those corrections. When combined, the two therapies create a synergistic effect that neither can achieve alone.</p>
              <p>Think of it this way: if tight muscles are constantly pulling your vertebrae back out of alignment, your adjustment is fighting against muscular resistance. Release that tension first, and the adjustment is more effective. Let the muscles adapt to the new position after, and the correction holds longer.</p>
              <p>Research supports what we see clinically every day — patients who combine chiropractic and massage therapy experience faster pain relief, better functional outcomes, and more durable results than those using either therapy in isolation.</p>
              <div className="pull-quote" style={{ marginTop: 24 }}>
                <p>&ldquo;Massage and chiropractic are two halves of the same equation. One addresses the bones, the other addresses the muscles. Together, they change everything.&rdquo;</p>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>How massage therapy helps you heal.</h2>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Common conditions massage therapy helps with.</h2>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>What to expect at your massage session.</h2>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>How massage fits the 5 Essentials.</h2>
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
              Massage therapy directly supports the <strong>Core Chiropractic</strong> essential by preparing muscles for adjustment and helping corrections hold. It also powerfully addresses the <strong>Mindset</strong> essential through deep stress reduction. When your body exits fight-or-flight mode during a massage session, cortisol drops, sleep improves, and your nervous system shifts into the healing state it needs to recover.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="page-section page-section--white">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 48px" }} className="reveal">
            <p className="eyebrow">FAQ</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Questions about massage therapy.</h2>
          </div>
          <FAQ items={faqItems} centered />
        </div>
      </section>

      {/* Related Services */}
      <section className="page-section page-section--green">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 40px" }} className="reveal">
            <p className="eyebrow">Related Services</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 8 }}>Complement your massage care.</h2>
          </div>
          <div className="related-grid reveal">
            <div className="related-card">
              <h3>Chiropractic Adjustments</h3>
              <p>The foundation of your care. Combining regular adjustments with massage therapy creates a comprehensive approach to structural health and pain relief.</p>
              <Link href="/chiropractic-adjustments-dripping-springs">Learn More &rarr;</Link>
            </div>
            <div className="related-card">
              <h3>Prenatal Chiropractic</h3>
              <p>Expecting mothers benefit from both prenatal massage and Webster Technique chiropractic care. Together, they provide comprehensive comfort and support throughout pregnancy.</p>
              <Link href="/prenatal-chiropractic-care-dripping-springs">Learn More &rarr;</Link>
            </div>
            <div className="related-card">
              <h3>Nutritional Guidance</h3>
              <p>Anti-inflammatory nutrition reduces the muscle inflammation and systemic stress that drive chronic tension. Nutrition and massage together address pain from the inside out.</p>
              <Link href="/nutritional-guidance-dripping-springs">Learn More &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />
      <ConversionCTA
        headline="Relief and recovery"
        highlightedText="start here."
        description="Book your massage therapy session at MaxLiving Dripping Springs. Call (512) 503-3833."
      />
    </main>
  );
}
