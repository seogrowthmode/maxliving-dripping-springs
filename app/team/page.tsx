import type { Metadata } from "next";
import Link from "next/link";
import ConversionCTA from "@/components/ConversionCTA";
import TrustStrip from "@/components/TrustStrip";

export const metadata: Metadata = {
  title: "Meet Dr. Courtney Lampkin | MaxLiving Chiropractic Dripping Springs",
  description:
    "Meet Dr. Courtney Lampkin, D.C. — chiropractor in Dripping Springs, TX. Webster Technique certified, Life University graduate, specializing in prenatal and pediatric chiropractic care.",
};

export default function TeamPage() {
  return (
    <main>
      {/* Doctor Editorial */}
      <section className="page-section page-section--white" style={{ paddingTop: 140 }}>
        <div className="container">
          <div className="doctor-editorial__photo reveal">
            <img
              src="/images/dr-courtney.jpg"
              alt="Dr. Courtney Lampkin, D.C. — Chiropractor in Dripping Springs, TX"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <div className="doctor-editorial__text reveal">
            <h1 className="doctor-editorial__name">Dr. Courtney Lampkin, D.C.</h1>
            <p className="doctor-editorial__creds">
              Belhaven University 2017 &middot; Life University D.C. 2021 &middot; Webster Technique ICPA &middot; MaxLiving Certified
            </p>
            <p className="doctor-editorial__bio">
              Dr. Courtney&rsquo;s own health transformation &mdash; from surgery at age 3 and years of medications to a life completely changed by chiropractic &mdash; is why she chose this path.
            </p>
            <p className="doctor-editorial__bio">
              She specializes in prenatal and pediatric care because she believes every family deserves the same transformation she experienced. Webster Technique certified through the ICPA, she provides expert care for pregnant moms, babies, children, and families across the Texas Hill Country.
            </p>
          </div>
        </div>
      </section>

      {/* Credentials Grid */}
      <section className="page-section page-section--green">
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: 48 }}>
            <p className="eyebrow">Credentials &amp; Training</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2 }}>
              Education meets <span className="text-green">passion.</span>
            </h2>
          </div>
          <div className="benefits-grid reveal">
            {[
              { title: "Life University", desc: "Doctor of Chiropractic, Class of 2021. Trained in principled, neurologically-based chiropractic care." },
              { title: "Webster Technique", desc: "ICPA certified in the Webster Technique for prenatal chiropractic \u2014 supporting healthy pregnancies and optimal delivery." },
              { title: "Belhaven University", desc: "Bachelor\u2019s degree, 2017. A strong academic foundation before pursuing her chiropractic calling." },
              { title: "MaxLiving Certified", desc: "Trained in the MaxLiving 5 Essentials framework \u2014 a whole-body approach to health beyond just adjustments." },
            ].map((item) => (
              <div key={item.title} className="benefit-card">
                <div className="benefit-card__icon">
                  <svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Origin Narrative */}
      <section className="page-section page-section--white">
        <div className="container">
          <div className="split split--55-45 reveal">
            <div className="split__content">
              <p className="eyebrow">Her Story</p>
              <h2>From patient to <span className="text-green">healer.</span></h2>
              <p>
                At an early age, Dr. Courtney became very sick, leading to her first surgery at just 3 years old. Multiple daily medications for extreme low back pain, neck pain, and weight gain became her reality.
              </p>
              <p>
                Then her parents met a chiropractor who changed everything. Her nervous system began functioning properly. She was able to stop the medications her doctor said she&rsquo;d need forever.
              </p>
              <p>
                That experience lit a fire. Dr. Courtney dedicated her career to giving every family the same chance at transformation she received.
              </p>
              <div className="pull-quote">
                <p>&ldquo;I&rsquo;m on a mission to help every daughter, mother, father, brother, sister, and friend take back their health.&rdquo;</p>
                <cite>&mdash; Dr. Courtney Lampkin</cite>
              </div>
            </div>
            <div className="split__img" style={{ overflow: "hidden" }}>
              <img src="/images/cta-secondary.png" alt="Dr. Courtney consulting with a patient" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </div>
        </div>
      </section>

      {/* Outside the Clinic */}
      <section className="page-section page-section--dark">
        <div className="container">
          <div className="split split--45-55 reveal">
            <div className="split__img" style={{ overflow: "hidden" }}>
              <img src="/images/clinic-cta.jpg" alt="MaxLiving Chiropractic Dripping Springs waiting room" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div className="split__content">
              <p className="eyebrow" style={{ color: "rgba(255,255,255,.5)" }}>Outside the Clinic</p>
              <h2 style={{ color: "var(--text-light)" }}>More than a <span className="text-green">chiropractor.</span></h2>
              <p>
                When she&rsquo;s not in the clinic, you&rsquo;ll find Dr. Courtney with family, on a run, reading, or creating healthy recipes in her Hill Country kitchen.
              </p>
              <p>
                She&rsquo;s an active member of the Dripping Springs community and passionate about helping families live their healthiest lives.
              </p>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />
      <ConversionCTA
        headline="Ready to meet"
        highlightedText="Dr. Courtney?"
        description="Schedule your first visit and experience the MaxLiving difference."
      />
    </main>
  );
}
