"use client";

import { useState, FormEvent } from "react";

const BASIN_ENDPOINT = process.env.NEXT_PUBLIC_BASIN_FORM_ID
  ? `https://usebasin.com/f/${process.env.NEXT_PUBLIC_BASIN_FORM_ID}`
  : "";

export default function HomeForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!BASIN_ENDPOINT) {
      setSubmitted(true);
      return;
    }

    try {
      const res = await fetch(BASIN_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setError("Something went wrong. Please call (512) 503-3833.");
      }
    } catch {
      setError("Something went wrong. Please call (512) 503-3833.");
    }
  }

  return (
    <div className="form-section__card reveal" style={{ transitionDelay: ".15s" }}>
      <div className="form__offer">
        <p className="form__offer-label">New Patient Special</p>
        <p className="form__offer-price">Call for Details</p>
        <p className="form__offer-desc">Consultation + Exam + First Adjustment</p>
      </div>
      <form onSubmit={handleSubmit} autoComplete="on">
        <div className="form__row">
          <div className="form__group">
            <label className="form__label" htmlFor="fname">First Name</label>
            <input className="form__input" type="text" id="fname" name="fname" required />
          </div>
          <div className="form__group">
            <label className="form__label" htmlFor="lname">Last Name</label>
            <input className="form__input" type="text" id="lname" name="lname" required />
          </div>
        </div>
        <div className="form__group">
          <label className="form__label" htmlFor="phone">Phone</label>
          <input className="form__input phone-input" type="tel" id="phone" name="phone" required />
        </div>
        <div className="form__group">
          <label className="form__label" htmlFor="email">Email</label>
          <input className="form__input" type="email" id="email" name="email" required />
        </div>
        <div className="form__group">
          <label className="form__label" htmlFor="reason">What brings you in?</label>
          <select className="form__select" id="reason" name="reason" defaultValue="">
            <option value="">Select a reason...</option>
            <option>Back / Neck Pain</option>
            <option>Headaches / Migraines</option>
            <option>Pregnancy / Prenatal</option>
            <option>Pediatric / Child</option>
            <option>Gut Health</option>
            <option>General Wellness</option>
            <option>Other</option>
          </select>
        </div>
        <button
          type="submit"
          className="form__submit"
          disabled={submitted}
          style={submitted ? { background: "var(--green)" } : undefined}
        >
          {submitted ? "Thank you! We\u2019ll be in touch." : "Book My Visit \u2192"}
        </button>
        {error && <p className="form__note" style={{ color: "#dc2626" }}>{error}</p>}
        <p className="form__note">ClassPass accepted</p>
      </form>
    </div>
  );
}
