export default function HeroMarquee() {
  const text = "CREATECO CREATIVE AGENCY";

  return (
    <div className="hero-marquee">
      <div className="hero-marquee-track">
        {[...Array(8)].map((_, index) => (
          <div className="hero-marquee-item" key={index}>
            <span>{text}</span>
            <span className="hero-marquee-star">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
