import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div>
            <p className="footer__brand">
              Max<span>Living</span> Dripping Springs
            </p>
            <p className="footer__tagline">
              Restoring Health Through the 5 Essentials.
              <br />
              Dripping Springs Chamber of Commerce Member.
            </p>
            <div className="footer__social">
              <a
                href="https://www.instagram.com/maxlivingdrippingsprings/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/maxlivingdrippingsprings/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24">
                  <path
                    d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer__col">
            <p className="footer__col-title">Services</p>
            <Link href="/prenatal-chiropractic-care-dripping-springs">Prenatal Chiropractic</Link>
            <Link href="/pediatric-chiropractic-care-dripping-springs">Pediatric Chiropractic</Link>
            <Link href="/advanced-spinal-correction-dripping-springs">Spinal Correction</Link>
            <Link href="/massage-therapy-dripping-springs">Massage Therapy</Link>
            <Link href="/nutritional-guidance-dripping-springs">Nutritional Guidance</Link>
          </div>

          <div className="footer__col">
            <p className="footer__col-title">Quick Links</p>
            <Link href="/about">Our Story</Link>
            <Link href="/team">Meet Dr. Courtney</Link>
            <Link href="/#essentials">5 Essentials</Link>
            <Link href="/new-patient">New Patients</Link>
            <Link href="/#faq">FAQ</Link>
          </div>

          <div className="footer__col">
            <p className="footer__col-title">Visit Us</p>
            <p>
              2001 US-290, Suite 107
              <br />
              Dripping Springs, TX 78620
            </p>
            <a href="tel:5125033833">(512) 503-3833</a>
            <a href="mailto:info@maxlivingdrippingsprings.com">info@maxlivingdrippingsprings.com</a>
            <p style={{ marginTop: 12, fontSize: 12, lineHeight: 1.6 }}>
              Mon: 7:15 AM&ndash;2:00 PM
              <br />
              Tue: 3:00&ndash;6:00 PM
              <br />
              Wed: 7:15 AM&ndash;2:00 PM
              <br />
              Thu: 3:00&ndash;6:00 PM
              <br />
              Fri: 7:15 AM&ndash;12:00 PM
              <br />
              Sat&ndash;Sun: Closed
            </p>
          </div>
        </div>

        <div className="footer__bottom">
          &copy; {new Date().getFullYear()} MaxLiving Chiropractic - Dripping Springs. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
