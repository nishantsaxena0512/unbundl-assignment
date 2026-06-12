import "../css/hero.css";
import bannerImage from "../assets/banner.png";

export default function Hero() {
  return (
    <section className="hero_banner">
      <div className="container">
        <div className="hero_content">
          <div className="hero_left">
            <h1>Invisible Aligners for a dream smile</h1>

            <p>
              Book a Scan and avail a free
              <br />
              Orthodontist Consult
              <span> worth ₹1500</span>
            </p>
          </div>

          <div className="hero_right">
            <img src={bannerImage} alt="Smile Girl" />
          </div>
        </div>
      </div>
    </section>
  );
}