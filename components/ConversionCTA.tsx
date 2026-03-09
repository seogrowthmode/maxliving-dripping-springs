import Link from "next/link";

export default function ConversionCTA({
  headline = "Ready to feel your best?",
  highlightedText = "Let\u2019s get started.",
  description = "Take the first step toward a healthier, medication-free future.",
}: {
  headline?: string;
  highlightedText?: string;
  description?: string;
}) {
  return (
    <section className="conversion-cta">
      <div className="container reveal">
        <h2>
          {headline}
          <br />
          <span className="text-green">{highlightedText}</span>
        </h2>
        <p>{description}</p>
        <div className="conversion-cta__btns">
          <Link href="/schedule-appointment" className="btn btn--green">
            Schedule Your Visit &rarr;
          </Link>
          <a href="tel:5125033833" className="btn btn--outline-light">
            Call (512) 503-3833
          </a>
        </div>
      </div>
    </section>
  );
}
