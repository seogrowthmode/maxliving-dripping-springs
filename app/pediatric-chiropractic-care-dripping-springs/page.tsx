import type { Metadata } from "next";
import Link from "next/link";
import FAQ from "@/components/FAQ";
import ConversionCTA from "@/components/ConversionCTA";
import TrustStrip from "@/components/TrustStrip";

export const metadata: Metadata = {
  title: "Pediatric Chiropractic Care Dripping Springs TX | MaxLiving",
  description:
    "Gentle pediatric chiropractic care in Dripping Springs TX. Dr. Courtney Lampkin is ICPA trained, providing safe adjustments for infants, children, and adolescents to support healthy development.",
};

const benefits = [
  { title: "Gentle & Safe", desc: "Pediatric adjustments use incredibly light pressure — about the same you would use to check a ripe tomato. Dr. Courtney's ICPA training ensures every adjustment is age-appropriate and comfortable for your child.", icon: "heart" },
  { title: "Healthy Development", desc: "A properly functioning nervous system is critical during the rapid growth stages of childhood. Removing spinal interference supports your child's neurological, immune, and musculoskeletal development.", icon: "star" },
  { title: "Better Sleep & Focus", desc: "Many parents report improvements in sleep quality, attention span, and overall behavior after their children begin chiropractic care. A clear nervous system helps the brain and body communicate without interference.", icon: "shield" },
  { title: "Immune Support", desc: "The nervous system directly regulates immune function. By reducing subluxations and restoring proper nerve flow, chiropractic care supports your child's natural ability to fight off illness and stay healthy.", icon: "activity" },
];

const conditions = [
  "Colic", "Ear Infections", "Growing Pains", "Sleep Issues",
  "ADHD/Focus", "Scoliosis", "Bedwetting", "Torticollis",
  "Digestive Issues", "Immune Support",
];

const steps = [
  { num: "1", title: "Kid-Friendly Consultation", desc: "Dr. Courtney starts by talking with you and your child in a relaxed, welcoming environment. She reviews birth history, developmental milestones, and any concerns you have — from colic and sleep struggles to posture and focus." },
  { num: "2", title: "Gentle Assessment", desc: "Using light palpation and neurological screening, Dr. Courtney evaluates your child's spine and nervous system function. There are no sudden movements or loud sounds — just careful, confident assessment tailored to your child's age." },
  { num: "3", title: "Personalized Care Plan", desc: "Based on her findings, Dr. Courtney creates a care plan specific to your child's needs and stage of development. She explains everything clearly so both you and your child feel confident and comfortable moving forward." },
];

const faqItems = [
  { question: "Is chiropractic safe for babies and children?", answer: "Absolutely. Pediatric chiropractic adjustments are extremely gentle. For infants, the pressure applied is comparable to what you would use to test the ripeness of a tomato. Dr. Courtney has received specialized training through the ICPA (International Chiropractic Pediatric Association) to care for children from birth through adolescence." },
  { question: "At what age can a child start chiropractic care?", answer: "Children can be checked from the day they are born. The birth process itself — even uncomplicated deliveries — can introduce stress to a newborn's spine and nervous system. Many parents bring their baby in for a wellness check within the first weeks of life to ensure proper alignment and nerve function from the start." },
  { question: "How can chiropractic help with colic or ear infections?", answer: "Colic and recurrent ear infections are often linked to nervous system interference in the upper cervical spine. When the top vertebrae are misaligned, they can affect the nerves that control digestion and inner ear drainage. Gentle adjustments restore proper nerve flow, allowing the body to function and heal as it should." },
  { question: "Will my child need to come in frequently?", answer: "Every child's care plan is different. Initially, Dr. Courtney may recommend a short series of visits to address any existing issues. Once your child's spine and nervous system are functioning well, many families transition to periodic wellness visits — similar to regular dental checkups — to maintain healthy development." },
  { question: "How does pediatric chiropractic differ from adult adjustments?", answer: "Pediatric adjustments are significantly lighter and use different techniques than adult care. Dr. Courtney adapts her approach based on the child's age, size, and developmental stage. Infants receive fingertip-pressure adjustments, while older children may receive slightly more force — but always far less than a typical adult adjustment." },
];

const icons = {
  heart: <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>,
  star: <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>,
  shield: <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
  activity: <svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>,
};

export default function PediatricChiropracticPage() {
  return (
    <main>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="page-hero__text reveal">
            <p className="page-hero__breadcrumb">
              <Link href="/">Home</Link> &rsaquo; Services &rsaquo; Pediatric Chiropractic
            </p>
            <h1 className="page-hero__headline">
              <span style={{ fontWeight: 400 }}>Pediatric</span>
              <br />
              <span className="text-green" style={{ fontWeight: 800 }}>Chiropractic</span>
            </h1>
            <p className="page-hero__sub">
              Gentle, ICPA-trained chiropractic care for infants, children, and adolescents in Dripping Springs. Dr. Courtney helps your child&rsquo;s nervous system thrive from day one.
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
              <h2>Helping kids grow healthier, from the inside out.</h2>
              <p>Children are not small adults. Their bodies are rapidly developing, forming the neurological and structural foundation that will carry them through life. Spinal misalignments — even subtle ones — can interfere with the nervous system&rsquo;s ability to coordinate growth, immune response, digestion, sleep, and focus.</p>
              <p>Pediatric chiropractic care at MaxLiving Dripping Springs focuses on detecting and correcting these interferences early, before they become chronic problems. Dr. Courtney uses extremely gentle techniques that are safe for newborns through teenagers.</p>
              <p>Dr. Courtney is trained through the <strong>International Chiropractic Pediatric Association (ICPA)</strong>, giving her specialized expertise in the unique needs of growing spines and developing nervous systems.</p>
            </div>
            <div className="split__img" style={{ background: "linear-gradient(135deg,#E6F7ED,#c8dfc4,#d4c5b0)" }} />
          </div>
        </div>
      </section>

      {/* Gentle Adjustments for Kids */}
      <section className="page-section page-section--green">
        <div className="container">
          <p className="eyebrow reveal">Our Approach</p>
          <h2 className="reveal" style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 40 }}>Incredibly gentle adjustments for growing bodies.</h2>
          <div className="split split--45-55 reveal">
            <div className="split__img" style={{ background: "linear-gradient(135deg,#d4ddd0,#c4d4be,#b8caa8)" }} />
            <div className="split__content">
              <p>The number one question parents ask is &ldquo;how much pressure do you use?&rdquo; For infants, the answer is about the same amount of pressure you would use to check the ripeness of a tomato. It&rsquo;s that light. There is no twisting, cracking, or forceful manipulation.</p>
              <p>As children grow, techniques are adapted to their age and size — always remaining gentle and age-appropriate. Dr. Courtney&rsquo;s goal is never to force the spine into position but to guide the body toward proper alignment so the nervous system can do its job without interference.</p>
              <p>Many children actually enjoy their visits. The adjustments feel good, the environment is welcoming, and Dr. Courtney takes time to make sure every child feels safe and comfortable.</p>
              <div className="pull-quote" style={{ marginTop: 24 }}>
                <p>&ldquo;Kids don&rsquo;t need to be in pain to benefit from chiropractic. A clear nervous system supports everything — sleep, focus, immunity, and healthy development.&rdquo;</p>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Why parents choose pediatric chiropractic.</h2>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Common childhood concerns we help with.</h2>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>What to expect at your child&rsquo;s visit.</h2>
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
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>How pediatric care fits the 5 Essentials.</h2>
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
              Pediatric chiropractic is the <strong>Core Chiropractic</strong> essential applied to your child&rsquo;s developing body. But Dr. Courtney&rsquo;s care extends beyond the adjustment table. She guides families on age-appropriate nutrition to fuel growth, mindset practices that build resilience, safe movement and exercise habits, and reducing toxin exposure during the most critical years of development.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="page-section page-section--white">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 48px" }} className="reveal">
            <p className="eyebrow">FAQ</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>Questions about pediatric chiropractic.</h2>
          </div>
          <FAQ items={faqItems} centered />
        </div>
      </section>

      {/* Related Services */}
      <section className="page-section page-section--green">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 40px" }} className="reveal">
            <p className="eyebrow">Related Services</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 8 }}>Continue your family&rsquo;s care.</h2>
          </div>
          <div className="related-grid reveal">
            <div className="related-card">
              <h3>Prenatal Chiropractic</h3>
              <p>Supporting moms from conception through delivery with Webster Technique certified care. A healthy pregnancy sets the stage for a healthy baby.</p>
              <Link href="/prenatal-chiropractic-care-dripping-springs">Learn More &rarr;</Link>
            </div>
            <div className="related-card">
              <h3>Chiropractic Adjustments</h3>
              <p>Neurologically-based chiropractic care for the whole family. Parents who get adjusted alongside their kids often see the best results for everyone.</p>
              <Link href="/chiropractic-adjustments-dripping-springs">Learn More &rarr;</Link>
            </div>
            <div className="related-card">
              <h3>Nutritional Guidance</h3>
              <p>Fuel your child&rsquo;s growth with personalized nutrition strategies. Dr. Courtney helps families build healthy eating habits that support development and immunity.</p>
              <Link href="/nutritional-guidance-dripping-springs">Learn More &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />
      <ConversionCTA
        headline="Give your child a"
        highlightedText="healthier start."
        description="Schedule a pediatric consultation with Dr. Courtney today. Call (512) 503-3833."
      />
    </main>
  );
}
