"use client";

import { useState, FormEvent } from "react";

const BASIN_ENDPOINT = process.env.NEXT_PUBLIC_BASIN_FORM_ID
  ? `https://usebasin.com/f/${process.env.NEXT_PUBLIC_BASIN_FORM_ID}`
  : "";

export default function AppointmentForm({ showHeader = true }: { showHeader?: boolean }) {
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
    <div className="form-card">
      {showHeader && (
        <div className="form-card__header">
          <p className="form-card__label">New Patient Special</p>
          <p className="form-card__price">Call for Details</p>
          <p className="form-card__includes">Consultation + Exam + First Adjustment</p>
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="fname">First Name</label>
            <input type="text" id="fname" name="fname" className="form-input" placeholder="First name" required />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="lname">Last Name</label>
            <input type="text" id="lname" name="lname" className="form-input" placeholder="Last name" required />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="phone">Phone</label>
          <input type="tel" id="phone" name="phone" className="form-input" placeholder="(512) 000-0000" required />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="email">Email</label>
          <input type="email" id="email" name="email" className="form-input" placeholder="you@example.com" required />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="reason">Reason for Visit</label>
          <select id="reason" name="reason" className="form-select" required defaultValue="">
            <option value="" disabled>Select a reason...</option>
            <option value="back-neck">Back / Neck Pain</option>
            <option value="headaches">Headaches / Migraines</option>
            <option value="prenatal">Pregnancy / Prenatal</option>
            <option value="pediatric">Pediatric / Child</option>
            <option value="gut-health">Gut Health</option>
            <option value="wellness">General Wellness</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="day">Preferred Day</label>
          <select id="day" name="day" className="form-select" required defaultValue="">
            <option value="" disabled>Select a day...</option>
            <option value="monday">Monday</option>
            <option value="tuesday">Tuesday</option>
            <option value="wednesday">Wednesday</option>
            <option value="thursday">Thursday</option>
            <option value="friday">Friday</option>
          </select>
        </div>
        <button
          type="submit"
          className="form-submit"
          disabled={submitted}
          style={submitted ? { background: "var(--green)" } : undefined}
        >
          {submitted ? "Thank you! We'll be in touch." : "Book My Visit \u2192"}
        </button>
        {error && <p className="form-note" style={{ color: "#dc2626" }}>{error}</p>}
        <p className="form-note">ClassPass accepted &middot; Most insurance plans welcome</p>
      </form>
    </div>
  );
}
