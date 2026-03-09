"use client";

import { useState } from "react";

const essentials = [
  { num: 1, title: "Core Chiropractic", desc: "Principled care restoring nervous system function." },
  { num: 2, title: "Nutrition", desc: "Personalized guidance to fuel healing." },
  { num: 3, title: "Mindset", desc: "Mental wellness. Stress reduction. Mind-body connection." },
  { num: 4, title: "Oxygen & Exercise", desc: "Movement and oxygen to strengthen and rebuild." },
  { num: 5, title: "Minimize Toxins", desc: "Reduce toxic burden from environment and diet." },
];

export default function EssentialsStepper() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="stepper reveal">
      {essentials.map((step, i) => (
        <div
          key={step.num}
          className={`stepper__step ${i === activeStep ? "active" : ""}`}
          onMouseEnter={() => setActiveStep(i)}
        >
          <div className="stepper__circle">{step.num}</div>
          <h3 className="stepper__title">{step.title}</h3>
          <p className="stepper__desc">{step.desc}</p>
        </div>
      ))}
    </div>
  );
}
