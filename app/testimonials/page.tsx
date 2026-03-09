import type { Metadata } from "next";
import Link from "next/link";
import ConversionCTA from "@/components/ConversionCTA";
import TrustStrip from "@/components/TrustStrip";

export const metadata: Metadata = {
  title: "Testimonials | MaxLiving Chiropractic - Dripping Springs TX",
  description:
    "Read real testimonials from Hill Country families whose health has been transformed at MaxLiving Chiropractic in Dripping Springs through the 5 Essentials.",
};

const featuredReviews = [
  { quote: "Dr. Courtney changed our entire family\u2019s approach to health. My pregnancy was so much more comfortable, and now our baby sees her too. The 5 Essentials have become part of our daily life.", author: "Sarah M.", tag: "Prenatal & Pediatric" },
  { quote: "I came in with chronic migraines I\u2019d had for 15 years. After 8 weeks on my care plan, they were gone. Not reduced \u2014 gone. I wish I\u2019d found this place sooner.", author: "James T.", tag: "Migraine Recovery" },
  { quote: "The 5 Essentials approach is what sets this apart from every other chiropractor I\u2019ve tried. It\u2019s not just cracking your back \u2014 it\u2019s nutrition, mindset, everything. Our whole family is healthier.", author: "The Martinez Family", tag: "Whole-Family Wellness" },
];

const moreReviews = [
  { text: "I was skeptical about chiropractic for my infant, but Dr. Courtney was so gentle and knowledgeable. My son\u2019s colic improved dramatically within two weeks.", author: "Lauren K.", tag: "Pediatric" },
  { text: "After my second pregnancy, I had terrible sciatica. Dr. Courtney got me back to running in 6 weeks. She genuinely cares about her patients.", author: "Michelle R.", tag: "Prenatal" },
  { text: "The nutrition guidance alone was worth it. Combined with adjustments, I\u2019ve lost 30 pounds and have more energy than I\u2019ve had in years.", author: "David H.", tag: "Nutrition & Wellness" },
  { text: "I love that this isn\u2019t just about pain relief. Dr. Courtney helped me understand how my nervous system affects everything \u2014 sleep, digestion, mood. Life-changing.", author: "Amanda S.", tag: "Nervous System" },
  { text: "My whole family comes here now \u2014 me, my husband, and our three kids. It\u2019s become part of our wellness routine. The office is so warm and welcoming.", author: "The Johnson Family", tag: "Family Care" },
  { text: "I was on daily medications for anxiety and gut issues. Six months into my 5 Essentials plan, I\u2019m off everything. My medical doctor is amazed.", author: "Rachel P.", tag: "Gut Health & Anxiety" },
];

export default function TestimonialsPage() {
  return (
    <main>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <div className="page-hero__text reveal">
            <p className="page-hero__breadcrumb">
              <Link href="/">Home</Link> &rsaquo; Testimonials
            </p>
            <h1 className="page-hero__headline">
              <span style={{ fontWeight: 400 }}>Real families.</span>
              <br />
              <span className="text-green" style={{ fontWeight: 800 }}>Real results.</span>
            </h1>
            <p className="page-hero__sub">
              Hear from Hill Country families whose health has been transformed through the 5 Essentials.
            </p>
          </div>
          <div className="page-hero__photo reveal" style={{ transitionDelay: ".15s", background: "linear-gradient(135deg,#b8d4c8 0%,#8ab89e 40%,#5a8f6e 100%)" }} />
        </div>
      </section>

      {/* Featured Reviews */}
      <section className="page-section page-section--white">
        <div className="container">
          <div className="reveal" style={{ textAlign: "center" }}>
            <p className="eyebrow">Featured Stories</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 20, textAlign: "center" }}>
              What our patients are saying.
            </h2>
          </div>
          <div className="featured-reviews">
            {featuredReviews.map((review, i) => (
              <div key={i} className="featured-card reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="featured-card__stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <p className="featured-card__quote">&ldquo;{review.quote}&rdquo;</p>
                <p className="featured-card__author">{review.author}</p>
                <span className="masonry__tag">{review.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* More Reviews Masonry */}
      <section className="page-section page-section--green">
        <div className="container">
          <div className="reveal" style={{ textAlign: "center", marginBottom: 48 }}>
            <p className="eyebrow">More Stories</p>
          </div>
          <div className="masonry reveal">
            {moreReviews.map((review, i) => (
              <div key={i} className="masonry__item">
                <div className="masonry__stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <p className="masonry__text">&ldquo;{review.text}&rdquo;</p>
                <p className="masonry__author">{review.author}</p>
                <span className="masonry__tag">{review.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Share Your Story */}
      <section className="page-section page-section--white">
        <div className="container">
          <div className="reveal" style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
            <p className="eyebrow">Your Turn</p>
            <h2 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 20, textAlign: "center" }}>
              Share your experience.
            </h2>
            <p style={{ fontSize: 16, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 28 }}>
              Have you experienced a health transformation at MaxLiving Dripping Springs? We&rsquo;d love to hear your story.
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
              <a href="https://www.google.com/maps/place/MaxLiving+Chiropractic+-+Dripping+Springs/" target="_blank" rel="noopener noreferrer" className="btn btn--green">Leave a Google Review &rarr;</a>
              <a href="https://www.instagram.com/maxlivingdrippingsprings/" target="_blank" rel="noopener noreferrer" className="btn btn--outline">Share on Instagram</a>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />
      <ConversionCTA
        headline="Ready to write your own"
        highlightedText="transformation story?"
      />
    </main>
  );
}
