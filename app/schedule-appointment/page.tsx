import type { Metadata } from "next";
import AppointmentForm from "@/components/AppointmentForm";
import TrustStrip from "@/components/TrustStrip";

export const metadata: Metadata = {
  title: "Schedule Your Visit | MaxLiving Chiropractic - Dripping Springs TX",
  description:
    "Book your appointment at MaxLiving Chiropractic in Dripping Springs. Dr. Courtney Lampkin specializes in prenatal, pediatric, and family chiropractic care.",
};

export default function SchedulePage() {
  return (
    <main>
      {/* Hero-like top */}
      <section className="page-section page-section--white schedule-top">
        <div className="container">
          <div className="schedule-top__inner reveal">
            <p className="eyebrow">Schedule Your Visit</p>
            <h1>
              <span style={{ fontWeight: 400 }}>Book your</span>
              <br />
              <span style={{ fontWeight: 800, fontSize: 48, color: "var(--green)" }}>appointment.</span>
            </h1>
            <p className="sub">
              Take the first step toward your family&rsquo;s health transformation. Dr. Courtney is ready to help.
            </p>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="page-section page-section--green" id="booking-form" style={{ padding: "80px 0" }}>
        <div className="container">
          <div className="reveal" style={{ maxWidth: 520, margin: "0 auto" }}>
            <AppointmentForm showHeader />
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* Bottom Info */}
      <section className="page-section page-section--white">
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", maxWidth: 600, margin: "0 auto" }}>
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>Prefer to call?</h3>
            <a href="tel:5125033833" style={{ display: "inline-block", fontSize: 28, fontWeight: 800, color: "var(--green)" }}>
              (512) 503-3833
            </a>
            <p style={{ fontSize: 15, color: "var(--text-secondary)", marginTop: 12, lineHeight: 1.6 }}>
              2001 US-290, Suite 107, Dripping Springs, TX 78620
            </p>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", marginTop: 16, lineHeight: 1.8 }}>
              Mon: 7:15 AM&ndash;2:00 PM &middot; Tue: 3:00&ndash;6:00 PM &middot; Wed: 7:15 AM&ndash;2:00 PM
              <br />
              Thu: 3:00&ndash;6:00 PM &middot; Fri: 7:15 AM&ndash;12:00 PM &middot; Sat&ndash;Sun: Closed
            </p>
          </div>
        </div>
      </section>

      {/* Questions CTA */}
      <section className="conversion-cta">
        <div className="container reveal">
          <h2>Questions?</h2>
          <p>We&rsquo;re happy to help.</p>
          <div className="conversion-cta__btns">
            <a href="tel:5125033833" className="btn btn--green">Call Us</a>
            <a href="mailto:info@maxlivingdrippingsprings.com" className="btn btn--outline-light">Email Us</a>
          </div>
        </div>
      </section>
    </main>
  );
}
