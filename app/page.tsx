import Link from "next/link";
import EssentialsStepper from "@/components/EssentialsStepper";
import HomeFAQ from "@/components/HomeFAQ";
import HomeForm from "@/components/HomeForm";

const CheckIcon = () => (
  <svg viewBox="0 0 24 24">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default function Home() {
  return (
    <main>
      {/* ═══════ HERO ═══════ */}
      <section className="hero" id="hero">
        <div className="container hero__inner">
          <div className="hero__text reveal">
            <p className="eyebrow">Chiropractor in Dripping Springs, TX</p>
            <h1 className="hero__headline">
              <span className="line1">Your body already</span>
              <span className="line2">knows how to heal.</span>
              <span className="line3">Let&rsquo;s help it.</span>
            </h1>
            <p className="hero__sub">
              Dr. Courtney Lampkin &mdash; whose own life was transformed by chiropractic &mdash; helps
              families in the Hill Country reclaim their health through the 5 Essentials. Prenatal.
              Pediatric. Whole-family wellness.
            </p>
            <div className="hero__ctas">
              <Link href="/schedule-appointment" className="btn btn--green">
                Schedule Your Visit &rarr;
              </Link>
              <a href="#origin" className="btn btn--outline">
                Learn Dr. Courtney&rsquo;s Story
              </a>
            </div>
            <div className="hero__trust">
              <span>&#9733;&#9733;&#9733;&#9733;&#9733;</span>
              <em>MaxLiving</em> &middot; Webster Technique Certified &middot; Prenatal &amp; Pediatric
              &middot; Hill Country
            </div>
          </div>
          <div className="hero__photo reveal" style={{ transitionDelay: ".2s" }}>
            <div
              className="hero__photo-img"
              role="img"
              aria-label="Dr. Courtney Lampkin in her bright, airy Dripping Springs clinic with warm natural light"
            />
          </div>
        </div>
      </section>

      {/* ═══════ FORM SECTION ═══════ */}
      <section className="form-section" id="form-section">
        <div className="container form-section__inner">
          <div className="form-section__content reveal">
            <h2>Your first step toward a healthier family.</h2>
            <p>
              Dr. Courtney creates a personalized plan built on the 5 Essentials &mdash; not a
              one-size-fits-all approach. Every body is different.
            </p>
            <div className="trust-checks">
              <div className="trust-check">
                <div className="trust-check__icon"><CheckIcon /></div>
                Webster Technique certified for prenatal care
              </div>
              <div className="trust-check">
                <div className="trust-check__icon"><CheckIcon /></div>
                Gentle pediatric adjustments from infancy
              </div>
              <div className="trust-check">
                <div className="trust-check__icon"><CheckIcon /></div>
                MaxLiving 5 Essentials whole-body approach
              </div>
            </div>
          </div>
          <HomeForm />
        </div>
      </section>

      {/* ═══════ ORIGIN STORY ═══════ */}
      <section className="origin" id="origin">
        <div className="container">
          <div className="origin__header reveal">
            <p className="eyebrow">Why I Do This</p>
            <h2 className="origin__headline">
              Surgery at three. Medications for life.
              <br />
              <span className="transform">Then everything changed.</span>
            </h2>
          </div>
          <div className="origin__stages">
            <div className="origin__stage reveal">
              <div className="origin__stage-num">1</div>
              <h3 className="origin__stage-title">The Struggle</h3>
              <p className="origin__stage-text">
                At an early age I became very sick, leading me to have my first surgery at just 3
                years old. My health continued to worsen &mdash; multiple daily medications for extreme
                low back pain, neck pain, and weight gain.
              </p>
            </div>
            <div className="origin__stage reveal" style={{ transitionDelay: ".15s" }}>
              <div className="origin__stage-num">2</div>
              <h3 className="origin__stage-title">The Transformation</h3>
              <p className="origin__stage-text">
                My parents met a chiropractor who said he could help. My nervous system began to
                function better. I was able to stop taking the medications my doctor told me I would
                need for the rest of my life.
              </p>
            </div>
            <div className="origin__stage reveal" style={{ transitionDelay: ".3s" }}>
              <div className="origin__stage-num">3</div>
              <h3 className="origin__stage-title">The Mission</h3>
              <p className="origin__stage-text">
                That is why I&rsquo;m on a mission to help every daughter, mother, father, brother,
                sister, and friend take back their health.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ EMPATHY ═══════ */}
      <section className="empathy" id="empathy">
        <div className="container">
          <div className="empathy__header reveal">
            <p className="eyebrow">We Hear This Every Day</p>
            <h2 className="empathy__headline">
              You&rsquo;re not alone
              <br />
              <strong>in this.</strong>
            </h2>
          </div>
          <div className="empathy__grid">
            {[
              "I\u2019ve been living on Advil for years.",
              "My baby won\u2019t latch and I don\u2019t know why.",
              "I\u2019m 32 weeks pregnant and my back is killing me.",
              "My kid\u2019s been diagnosed with sensory issues and I feel lost.",
              "I\u2019m so tired of being tired.",
              "My doctor says there\u2019s nothing wrong \u2014 but I know something is.",
            ].map((quote, i) => (
              <div
                key={i}
                className="empathy__card reveal"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className="empathy__quote-mark">&ldquo;</div>
                <p>{quote}</p>
              </div>
            ))}
          </div>
          <div className="empathy__footer reveal">
            <p>
              <strong>Dr. Courtney has heard every one of these.</strong> And she has answers.
            </p>
            <Link href="/schedule-appointment" className="btn btn--green">
              Tell Us What&rsquo;s Going On &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════ SERVICES ═══════ */}
      <section className="services" id="services">
        <div className="container">
          <div className="services__header reveal">
            <p className="eyebrow">How We Help</p>
            <h2 className="services__headline">
              Care built around
              <br />
              <strong>your whole family.</strong>
            </h2>
          </div>
          <div className="services__track">
            {[
              {
                title: "Prenatal Chiropractic",
                desc: "Webster Technique certified (ICPA). Supporting healthy pregnancy and optimal delivery for Hill Country moms.",
                href: "/prenatal-chiropractic-care-dripping-springs",
                bg: "linear-gradient(135deg,#b5d6c0 0%,#8fbc9f 100%)",
                featured: true,
              },
              {
                title: "Pediatric Chiropractic",
                desc: "Gentle care for babies, children, and teens. Colic, latch issues, sensory, immune, and development support.",
                href: "/pediatric-chiropractic-care-dripping-springs",
                bg: "linear-gradient(135deg,#d4c5b0 0%,#c9b896 100%)",
              },
              {
                title: "Spinal Correction",
                desc: "Advanced correction programs for back pain, neck pain, headaches, sciatica. Root cause, not symptom management.",
                href: "/advanced-spinal-correction-dripping-springs",
                bg: "linear-gradient(135deg,#a3bfcf 0%,#8ba8bc 100%)",
              },
              {
                title: "Massage Therapy",
                desc: "Therapeutic massage to complement your chiropractic care. Relaxation, recovery, and total body wellness.",
                href: "/massage-therapy-dripping-springs",
                bg: "linear-gradient(135deg,#d9cdb5 0%,#c4b89e 100%)",
              },
            ].map((card, i) => (
              <div
                key={card.title}
                className={`services__card ${card.featured ? "services__card--featured" : ""} reveal`}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="services__card-img">
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      background: card.bg,
                    }}
                    role="img"
                    aria-label={card.title}
                  />
                </div>
                <div className="services__card-body">
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                  <Link href={card.href} className="services__card-link">
                    Learn More &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <p className="services__more reveal">
            <strong>Plus:</strong> Nutritional Guidance &middot; Corrective Exercises &middot; Detox
            Programs &middot; X-rays &amp; Diagnostics
          </p>
        </div>
      </section>

      {/* ═══════ 5 ESSENTIALS ═══════ */}
      <section className="essentials diagonal-top" id="essentials">
        <div className="container">
          <div className="essentials__header reveal">
            <p className="eyebrow eyebrow--light">The MaxLiving Difference</p>
            <h2 className="essentials__headline">
              Five essentials.
              <br />
              <strong>One extraordinary life.</strong>
            </h2>
          </div>
          <EssentialsStepper />
          <p className="essentials__note reveal">
            <strong>Dr. Courtney</strong> builds every care plan on all 5 Essentials &mdash; not just
            adjustments.
          </p>
        </div>
      </section>

      {/* ═══════ STATEMENT ═══════ */}
      <section className="statement">
        <div className="statement__bg" />
        <div className="container statement__content reveal">
          <p className="statement__line">Less hospital visits.</p>
          <p className="statement__line statement__line--alt">More intentional time with loved ones.</p>
          <p className="statement__line">Less physical dependence.</p>
          <p className="statement__line statement__line--alt">More lifelong athletes.</p>
          <p className="statement__line">Less mental health challenges.</p>
          <p className="statement__line statement__line--big">More joy.</p>
        </div>
      </section>

      {/* ═══════ RESULTS ═══════ */}
      <section className="results" id="results">
        <div className="container results__inner">
          <div className="results__content reveal">
            <p className="eyebrow">Real Results</p>
            <h2>
              This is what
              <br />
              <strong>transformation looks like.</strong>
            </h2>
            <div className="results__list">
              {[
                "Pregnant moms experience comfortable pregnancies and smoother deliveries",
                "Babies with colic and latch issues find relief through gentle adjustments",
                "Chronic pain patients stop taking the medications they thought they needed forever",
                "Families build health habits through the 5 Essentials that last generations",
              ].map((text, i) => (
                <div key={i} className="results__item">
                  <div className="results__check"><CheckIcon /></div>
                  <p>{text}</p>
                </div>
              ))}
            </div>
            <Link href="/schedule-appointment" className="btn btn--green">
              Schedule Your Visit &rarr;
            </Link>
          </div>
          <div className="results__photo reveal" style={{ transitionDelay: ".2s" }}>
            <div
              style={{
                width: "100%",
                height: "100%",
                background: "linear-gradient(135deg,#d4c5b0 0%,#c9b896 50%,#b8a67e 100%)",
                borderRadius: "var(--r-xl)",
                minHeight: 400,
              }}
              role="img"
              aria-label="Happy family in Texas Hill Country"
            />
          </div>
        </div>
      </section>

      {/* ═══════ STATS ═══════ */}
      <section className="stats">
        <div className="stats__inner">
          {[
            { value: "MaxLiving", label: "Health Center" },
            { value: "Webster Certified", label: "ICPA Prenatal" },
            { value: "All Ages", label: "Newborns to Seniors" },
            { value: "5 Essentials", label: "Whole-Body Approach" },
          ].map((stat, i) => (
            <div key={i} className="stats__item reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
              <p className="stats__value">{stat.value}</p>
              <p className="stats__label">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════ DOCTOR ═══════ */}
      <section className="doctor" id="doctor">
        <div className="container">
          <p className="eyebrow reveal" style={{ textAlign: "center" }}>
            Meet Your Doctor
          </p>
          <div className="doctor__photo reveal">
            <img
              src="/images/dr-courtney.jpg"
              alt="Dr. Courtney Lampkin, D.C. — Chiropractor in Dripping Springs, TX"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <div className="doctor__text reveal">
            <h2 className="doctor__name">Dr. Courtney Lampkin, D.C.</h2>
            <p className="doctor__creds">
              Belhaven University 2017 &middot; Life University D.C. 2021 &middot; Webster Technique
              ICPA &middot; MaxLiving Certified
            </p>
            <p className="doctor__bio">
              Dr. Courtney&rsquo;s own health transformation &mdash; from surgery at age 3 and years
              of medications to a life completely changed by chiropractic &mdash; is why she chose this
              path. She specializes in prenatal and pediatric care because she believes every family
              deserves the same transformation she experienced.
            </p>
            <p className="doctor__personal">
              When she&rsquo;s not in the clinic, you&rsquo;ll find her with family, on a run,
              reading, or creating healthy recipes in her Hill Country kitchen.
            </p>
            <Link href="/about" className="btn btn--green">
              Read Her Full Story &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════ TESTIMONIALS ═══════ */}
      <section className="testimonials" id="testimonials">
        <div className="container">
          <div className="testimonials__header reveal">
            <p className="eyebrow">Patient Stories</p>
            <h2 className="testimonials__headline">
              Real families.
              <br />
              <strong>Real transformations.</strong>
            </h2>
          </div>
          <div className="testimonials__grid">
            {[
              {
                text: "\u201CDr. Courtney changed our entire family\u2019s approach to health. My pregnancy was so much more comfortable, and now our baby sees her too.\u201D",
                author: "Hill Country Mom",
                meta: "Prenatal & Pediatric Patient",
              },
              {
                text: "\u201CI came in with chronic migraines I\u2019d had for 15 years. After 8 weeks, they were gone. Not reduced \u2014 gone. I wish I\u2019d found this place sooner.\u201D",
                author: "Dripping Springs Patient",
                meta: "Migraine Recovery",
              },
              {
                text: "\u201CThe 5 Essentials approach is what sets this apart. It\u2019s not just cracking your back \u2014 it\u2019s nutrition, mindset, everything. Our whole family is healthier.\u201D",
                author: "Austin Family",
                meta: "Whole-Family Wellness",
              },
            ].map((review, i) => (
              <div key={i} className="testi-card reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="testi-card__stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <p className="testi-card__text">{review.text}</p>
                <p className="testi-card__author">{review.author}</p>
                <p className="testi-card__meta">{review.meta}</p>
              </div>
            ))}
          </div>
          <p className="testimonials__footer reveal">
            Join the families transforming their health in Dripping Springs.
          </p>
        </div>
      </section>

      {/* ═══════ PROCESS ═══════ */}
      <section className="process" id="process">
        <div className="container">
          <div className="process__header reveal">
            <p className="eyebrow">Getting Started</p>
            <h2 className="process__headline">
              Your first visit is
              <br />
              <strong>the hardest step. We make it easy.</strong>
            </h2>
          </div>
          <div className="process__steps">
            {[
              {
                num: "01",
                title: "Book Your Visit",
                desc: "Call (512) 503-3833 or use our online form. ClassPass also accepted. Pick the time that works for your family.",
              },
              {
                num: "02",
                title: "Your Assessment",
                desc: "X-rays, full exam, and nervous system evaluation. Dr. Courtney finds the root cause \u2014 not just the symptoms.",
              },
              {
                num: "03",
                title: "Your 5 Essentials Plan",
                desc: "A whole-body plan: chiropractic + nutrition + mindset + exercise + detox. Personalized to your body and your family.",
              },
            ].map((step, i) => (
              <div key={i} className="process__step reveal" style={{ transitionDelay: `${i * 0.12}s` }}>
                <div className="process__num">{step.num}</div>
                <div className="process__step-content">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ FAQ ═══════ */}
      <section className="faq" id="faq">
        <div className="container">
          <div className="faq__header reveal">
            <p className="eyebrow">Common Questions</p>
            <h2 className="faq__headline">Frequently Asked Questions</h2>
          </div>
          <HomeFAQ />
        </div>
      </section>

      {/* ═══════ FINAL CTA ═══════ */}
      <section className="final-cta">
        <div className="final-cta__bg" />
        <div className="container final-cta__content reveal">
          <h2 className="final-cta__headline">
            Your family&rsquo;s health
            <br />
            <strong>transformation starts here.</strong>
          </h2>
          <div className="final-cta__ctas">
            <Link href="/schedule-appointment" className="btn btn--green">
              Schedule My Visit &rarr;
            </Link>
            <a href="tel:5125033833" className="btn btn--outline-light">
              Call (512) 503-3833
            </a>
          </div>
          <p className="final-cta__areas">
            Dripping Springs &middot; Austin &middot; Bee Cave &middot; Lakeway &middot; Oak Hill
            &middot; Wimberley &middot; Hill Country
          </p>
        </div>
      </section>
    </main>
  );
}
