import type { Metadata } from "next";
import Link from "next/link";
import FAQ from "@/components/FAQ";
import ConversionCTA from "@/components/ConversionCTA";
import TrustStrip from "@/components/TrustStrip";

export const metadata: Metadata = {
  title: "Prenatal Chiropractic Care Dripping Springs TX | Webster Technique | MaxLiving",
  description:
    "Webster Technique certified prenatal chiropractic care in Dripping Springs. Dr. Courtney Lampkin specializes in supporting Hill Country moms from conception through delivery.",
};

const benefits = [
  { title: "Comfort", desc: "Reduced back pain, hip pain, and pelvic pressure through gentle realignment. Many patients report significant relief within their first few visits.", icon: "heart" },
  { title: "Optimal Positioning", desc: "A balanced pelvis supports your baby's ideal position for delivery. The Webster Technique specifically addresses sacral misalignment and ligament tension.", icon: "star" },
  { title: "Easier Delivery", desc: "Proper pelvic alignment can support a smoother labor and delivery. When your pelvis is balanced and nervous system is functioning without interference, your body is better prepared.", icon: "shield" },
  { title: "Whole-Body Wellness", desc: "Dr. Courtney\u2019s 5 Essentials approach goes beyond adjustments, incorporating nutrition, mindset, exercise, and toxin reduction tailored specifically to pregnant mothers.", icon: "activity" },
];

const conditions = [
  "Low Back Pain", "Pelvic Pain", "Sciatica", "Round Ligament Pain",
  "Breech Presentation", "Hip Pain", "Headaches During Pregnancy",
  "Nausea", "Postpartum Recovery", "Nursing Difficulties",
];

const steps = [
  { num: "1", title: "Consultation", desc: "Your first visit begins with a thorough conversation about your pregnancy history, any concerns, and your goals for care. Dr. Courtney takes time to understand your unique situation so she can tailor her approach." },
  { num: "2", title: "Gentle Assessment", desc: "Using specialized techniques designed for pregnant women, Dr. Courtney evaluates your spine, pelvis, and nervous system function, including sacral alignment and ligament tension analysis." },
  { num: "3", title: "Your Care Plan", desc: "Based on her findings, Dr. Courtney creates a personalized care plan incorporating the Webster Technique alongside the 5 Essentials framework. This plan evolves with your pregnancy through each trimester." },
];

const faqItems = [
  { question: "Is chiropractic safe during pregnancy?", answer: "Yes. Chiropractic care during pregnancy is widely recognized as safe and effective. Dr. Courtney is certified in the Webster Technique through the ICPA, meaning she has received specialized training in prenatal adjusting protocols. Her techniques are gentle, low-force, and specifically adapted for pregnant women." },
  { question: "When should I start prenatal chiropractic?", answer: "You can begin chiropractic care at any point during your pregnancy. Many women start in the first trimester to establish a strong foundation. Others come in the second or third trimester when discomfort becomes more pronounced. Ideally, beginning care early allows proactive maintenance of alignment and nervous system function." },
  { question: "What is the Webster Technique?", answer: "The Webster Technique is a specific chiropractic sacral analysis and adjustment developed by the ICPA. It addresses sacral subluxation and resulting nervous system interference and biomechanical imbalance in the pelvis, reducing intrauterine constraint and allowing optimal baby positioning." },
  { question: "Can chiropractic help with breech presentation?", answer: "The Webster Technique restores proper pelvic balance, reduces sacral subluxation, and relieves tension in surrounding muscles and ligaments. When the pelvis is balanced and the uterus is free of constraint, the baby has more room to move into the optimal head-down position on their own." },
  { question: "How often should I come during pregnancy?", answer: "Your care plan is personalized based on your needs, stage of pregnancy, and assessment findings. Most prenatal patients see Dr. Courtney weekly to bi-weekly during the second and third trimesters, with frequency adjusting as they approach their due date." },
];

const icons = {
  heart: <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>,
  star: <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>,
  shield: <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
  activity: <svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>,
};

export default function PrenatalChiropracticPage() {
  return (
    <main>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="page-hero__text reveal">
            <p className="page-hero__breadcrumb">
              <Link href="/">Home</Link> &rsaquo; Services &rsaquo; Prenatal Chiropractic
            </p>
            <h1 className="page-hero__headline">
              <span style={{ fontWeight: 400 }}>Prenatal</span>
              <br />
              <span className="text-green" style={{ fontWeight: 800 }}>Chiropractic</span>
            </h1>
            <p className="page-hero__sub">
              Webster Technique certified care for a healthier, more comfortable pregnancy. Dr. Courtney specializes in supporting Hill Country moms from conception through delivery.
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
              <h2>Supporting your pregnancy, naturally.</h2>
              <p>Pregnancy transforms your body in remarkable ways, but that transformation can come with discomfort, misalignment, and nervous system interference that affects both you and your growing baby. Prenatal chiropractic care focuses on restoring proper nervous system function so your body can adapt to each stage of pregnancy the way it was designed to.</p>
              <p>Through gentle, specific adjustments, Dr. Courtney works to maintain pelvic balance, reduce spinal stress, and support the neurological connection between your brain and every system in your body.</p>
              <p>Dr. Courtney is certified in the <strong>Webster Technique</strong> through the International Chiropractic Pediatric Association (ICPA), a specialized analysis and adjustment protocol designed specifically for pregnant women.</p>
            </div>
            <div className="split__img" style={{ background: "linear-gradient(135deg,#E6F7ED,#c8dfc4,#d4c5b0)" }} />
          </div>
        </div>
      </section>

      {/* Webster Technique */}
      <section className="page-section page-section--green">
        <div className="container">
          <p className="eyebrow reveal">Webster Technique</p>
          <h2 className="reveal" style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 40 }}>What is the Webster Technique?</h2>
          <div className="split split--45-55 reveal">
            <div className="split__img" style={{ background: "linear-gradient(135deg,#d4ddd0,#c4d4be,#b8caa8)" }} />
            <div className="split__content">
              <p>The Webster Technique is a specific chiropractic sacral analysis and diversified adjustment developed by Dr. Larry Webster, founder of the ICPA. It is a precise method for reducing nervous system interference and restoring proper biomechanical function in the pelvis during pregnancy.</p>
              <p>When the sacrum is misaligned, it can create tension in the surrounding muscles and ligaments, restricting the space available for the developing baby and contributing to low back pain, pelvic pressure, and sciatica.</p>
              <p>By restoring balance to the pelvic structures, the Webster Technique supports your body&rsquo;s natural ability to position the baby optimally for delivery.</p>
              <div className="pull-quote" style={{ marginTop: 24 }}>
                <p>&ldquo;Dr. Courtney chose this certification because of her own transformation through chiropractic. Her personal experience makes her uniquely empathetic to the mothers she serves.&rdquo;</p>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>How prenatal chiropractic helps.</h2>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Common pregnancy concerns we help with.</h2>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>What to expect at your prenatal visit.</h2>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>How prenatal care fits the 5 Essentials.</h2>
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
              Prenatal chiropractic is the foundation &mdash; the <strong>Core Chiropractic</strong> essential &mdash; but Dr. Courtney&rsquo;s approach integrates all five. Prenatal nutrition guidance fuels your baby&rsquo;s development. Mindset work reduces stress hormones. Safe, pregnancy-appropriate movement keeps your body strong. And toxin awareness protects your baby during the most vulnerable stages of growth.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="page-section page-section--white">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 48px" }} className="reveal">
            <p className="eyebrow">FAQ</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Questions about prenatal chiropractic.</h2>
          </div>
          <FAQ items={faqItems} centered />
        </div>
      </section>

      {/* Related Services */}
      <section className="page-section page-section--green">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 40px" }} className="reveal">
            <p className="eyebrow">Related Services</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 8 }}>Continue your care.</h2>
          </div>
          <div className="related-grid reveal">
            <div className="related-card">
              <h3>Pediatric Chiropractic</h3>
              <p>From newborn wellness checks to supporting growing spines, Dr. Courtney provides gentle, age-appropriate care for your little one from their very first day.</p>
              <Link href="/pediatric-chiropractic-care-dripping-springs">Learn More &rarr;</Link>
            </div>
            <div className="related-card">
              <h3>Massage Therapy</h3>
              <p>Prenatal massage complements chiropractic care by relieving muscle tension, reducing swelling, and supporting your body&rsquo;s recovery between adjustments.</p>
              <Link href="/massage-therapy-dripping-springs">Learn More &rarr;</Link>
            </div>
            <div className="related-card">
              <h3>Nutritional Guidance</h3>
              <p>Fuel your pregnancy with evidence-based nutrition strategies tailored to each trimester, supporting both your health and your baby&rsquo;s development.</p>
              <Link href="/nutritional-guidance-dripping-springs">Learn More &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />
      <ConversionCTA
        headline="A healthier pregnancy"
        highlightedText="starts here."
        description="Schedule your prenatal consultation with Dr. Courtney today."
      />
    </main>
  );
}
