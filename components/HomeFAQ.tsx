"use client";

import { useState } from "react";

const faqItems = [
  {
    q: "What\u2019s included in a new patient visit?",
    a: "Your first visit includes a comprehensive consultation, examination, X-rays if needed, and your first adjustment. Dr. Courtney takes time to understand your full health history and creates a personalized care plan based on the 5 Essentials.",
  },
  {
    q: "Is chiropractic safe during pregnancy?",
    a: "Absolutely. Dr. Courtney is Webster Technique certified through the ICPA, specifically trained for prenatal care. Chiropractic during pregnancy can help with comfort, pelvic alignment, and optimal baby positioning for delivery.",
  },
  {
    q: "What is the Webster Technique?",
    a: "The Webster Technique is a specific chiropractic analysis and adjustment for pregnant women. It reduces interference to the nervous system and balances pelvic muscles and ligaments, which can improve comfort and support optimal fetal positioning.",
  },
  {
    q: "Do you treat babies and children?",
    a: "Yes! Dr. Courtney has advanced training in pediatric chiropractic. Adjustments for children are extremely gentle \u2014 about the pressure you\u2019d use to check a ripe tomato. We help with colic, latch issues, ear infections, sensory challenges, immune support, and development.",
  },
  {
    q: "What are the 5 Essentials?",
    a: "The MaxLiving 5 Essentials are: Core Chiropractic, Nutrition, Mindset, Oxygen & Exercise, and Minimizing Toxins. Instead of treating symptoms, we address all five areas to help your body heal and thrive the way it was designed to.",
  },
  {
    q: "Can chiropractic help with gut health, anxiety, or sleep?",
    a: "Yes. Your nervous system controls every function in your body, including digestion, mood regulation, and sleep. By restoring proper nervous system function through chiropractic care \u2014 combined with nutrition, mindset, and detox \u2014 many patients see dramatic improvements in these areas.",
  },
  {
    q: "Do you accept insurance? ClassPass?",
    a: "We accept many insurance plans and are listed on ClassPass. Contact our office at (512) 503-3833 to verify your specific coverage. We also offer affordable care plans for those without insurance.",
  },
  {
    q: "What makes this practice different?",
    a: "Dr. Courtney\u2019s own health transformation drives everything we do. This isn\u2019t a quick-fix practice \u2014 it\u2019s a whole-body, whole-family approach through the 5 Essentials. She specializes in prenatal and pediatric care with Webster Technique certification, and every patient gets a personalized plan, not a one-size-fits-all protocol.",
  },
];

export default function HomeFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="faq__list">
      {faqItems.map((item, i) => (
        <div key={i} className={`faq__item ${openIndex === i ? "open" : ""}`}>
          <button
            className="faq__question"
            aria-expanded={openIndex === i}
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            <span>{item.q}</span>
            <span className="faq__icon">
              <svg viewBox="0 0 24 24">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </span>
          </button>
          <div className="faq__answer">
            <p>{item.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
