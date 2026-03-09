export default function TrustStrip() {
  const items = [
    "MaxLiving Health Center",
    "Webster Technique ICPA",
    "All Ages Welcome",
    "5 Essentials",
  ];

  return (
    <div className="trust-strip">
      <div className="container trust-strip__inner">
        {items.map((item) => (
          <div key={item} className="trust-strip__item">
            <span className="trust-strip__dot" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
