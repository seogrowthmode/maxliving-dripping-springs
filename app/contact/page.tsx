import type { Metadata } from "next";
import Link from "next/link";
import ConversionCTA from "@/components/ConversionCTA";

export const metadata: Metadata = {
  title: "Contact Us | MaxLiving Chiropractic - Dripping Springs TX",
  description:
    "Contact MaxLiving Chiropractic in Dripping Springs. Located on US-290, serving families across the Texas Hill Country. Call (512) 503-3833 or send us a message.",
};

export default function ContactPage() {
  return (
    <main>
      {/* Page Hero */}
      <section className="page-hero" style={{ minHeight: "35vh" }}>
        <div className="container page-hero__inner">
          <div className="page-hero__text reveal">
            <p className="page-hero__breadcrumb">
              <Link href="/">Home</Link> &rsaquo; Contact
            </p>
            <h1 className="page-hero__headline">
              <span style={{ fontWeight: 400 }}>Get in</span>
              <br />
              <span className="text-green" style={{ fontWeight: 800 }}>touch.</span>
            </h1>
            <p className="page-hero__sub">
              On US-290 in Dripping Springs. Serving families across the Texas Hill Country.
            </p>
          </div>
          <div className="page-hero__photo reveal" style={{ transitionDelay: ".15s", background: "linear-gradient(135deg,#b8d4c8 0%,#8ab89e 40%,#5a8f6e 100%)" }} />
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="page-section page-section--white">
        <div className="container">
          <div className="split split--50-50 reveal">
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-item__icon">
                  <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                </div>
                <div>
                  <p className="contact-item__label">Address</p>
                  <p className="contact-item__value">2001 US-290, Suite 107<br />Dripping Springs, TX 78620</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item__icon">
                  <svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                </div>
                <div>
                  <p className="contact-item__label">Phone</p>
                  <p className="contact-item__value"><a href="tel:5125033833">(512) 503-3833</a></p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item__icon">
                  <svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                </div>
                <div>
                  <p className="contact-item__label">Email</p>
                  <p className="contact-item__value"><a href="mailto:info@maxlivingdrippingsprings.com">info@maxlivingdrippingsprings.com</a></p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item__icon">
                  <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                </div>
                <div>
                  <p className="contact-item__label">Hours</p>
                  <p className="contact-item__value">
                    Mon: 7:15 AM&ndash;2:00 PM<br />
                    Tue: 3:00&ndash;6:00 PM<br />
                    Wed: 7:15 AM&ndash;2:00 PM<br />
                    Thu: 3:00&ndash;6:00 PM<br />
                    Fri: 7:15 AM&ndash;12:00 PM<br />
                    Sat&ndash;Sun: Closed
                  </p>
                </div>
              </div>
            </div>

            <div className="form-card">
              <h3>Send Us a Message</h3>
              <form>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="first-name">First Name</label>
                    <input type="text" id="first-name" className="form-input" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="last-name">Last Name</label>
                    <input type="text" id="last-name" className="form-input" required />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="c-phone">Phone</label>
                  <input type="tel" id="c-phone" className="form-input" placeholder="(512) 555-0000" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="c-email">Email</label>
                  <input type="email" id="c-email" className="form-input" required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea id="message" className="form-textarea" placeholder="How can we help you?" />
                </div>
                <button type="submit" className="form-submit">Send Message &rarr;</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="page-section page-section--green">
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: 40 }}>
            <p className="eyebrow">Find Us</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 20 }}>
              Located on US-290 in <span className="text-green">Dripping Springs.</span>
            </h2>
          </div>
          <div className="map-wrap reveal">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3450!2d-98.0869!3d30.1902!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDExJzI0LjciTiA5OMKwMDUnMTIuOCJX!5e0!3m2!1sen!2sus!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="MaxLiving Chiropractic Dripping Springs location"
            />
          </div>
          <p className="reveal" style={{ textAlign: "center", marginTop: 24, fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.7 }}>
            Serving Dripping Springs, Austin, Bee Cave, Lakeway, Oak Hill, Wimberley, Buda, Kyle &mdash; the Texas Hill Country.
          </p>
        </div>
      </section>

      {/* Service Area */}
      <section className="page-section page-section--white">
        <div className="container" style={{ textAlign: "center" }}>
          <div className="reveal">
            <p className="eyebrow">Service Area</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 32 }}>
              Proudly serving the <span className="text-green">Hill Country.</span>
            </h2>
          </div>
          <div className="condition-tags reveal" style={{ justifyContent: "center" }}>
            {["Dripping Springs", "Austin", "Bee Cave", "Lakeway", "Oak Hill", "Wimberley", "Buda", "Kyle", "Cedar Park", "Round Rock"].map((city) => (
              <span key={city} className="condition-tag">{city}</span>
            ))}
          </div>
        </div>
      </section>

      <ConversionCTA
        headline="Ready to visit?"
        highlightedText="We're here for you."
      />
    </main>
  );
}
