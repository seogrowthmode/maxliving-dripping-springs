"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header({ transparent = false }: { transparent?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <nav className={`nav ${transparent ? "nav--transparent" : ""} ${scrolled ? "scrolled" : ""}`} id="nav">
        <div className="container nav__inner">
          <Link href="/" className="nav__brand">
            Max<span>Living</span> Dripping Springs
          </Link>
          <div className="nav__links">
            <Link href="/about">About</Link>
            <Link href="/#services">Services</Link>
            <Link href="/#essentials">5 Essentials</Link>
            <Link href="/team">Dr. Courtney</Link>
            <Link href="/#faq">FAQ</Link>
          </div>
          <div className="nav__right">
            <a href="tel:5125033833" className="nav__phone">(512) 503-3833</a>
            <Link href="/schedule-appointment" className="btn btn--green nav__cta">
              Schedule Your Visit
            </Link>
          </div>
          <button
            className="nav__hamburger"
            aria-label="Menu"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div className={`nav__mobile ${mobileOpen ? "open" : ""}`}>
        <button
          onClick={() => setMobileOpen(false)}
          style={{ position: "absolute", top: 24, right: 24, fontSize: 28, color: "var(--dark)" }}
          aria-label="Close menu"
        >
          &times;
        </button>
        <Link href="/" onClick={() => setMobileOpen(false)}>Home</Link>
        <Link href="/about" onClick={() => setMobileOpen(false)}>About</Link>
        <Link href="/team" onClick={() => setMobileOpen(false)}>Dr. Courtney</Link>
        <Link href="/new-patient" onClick={() => setMobileOpen(false)}>New Patients</Link>
        <Link href="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>
        <a href="tel:5125033833" onClick={() => setMobileOpen(false)}>(512) 503-3833</a>
        <Link href="/schedule-appointment" className="btn btn--green" onClick={() => setMobileOpen(false)}>
          Schedule Your Visit
        </Link>
      </div>
    </>
  );
}
