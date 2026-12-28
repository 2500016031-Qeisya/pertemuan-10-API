import { Link } from "react-router-dom";
import { ArrowRight, Play, Clapperboard } from "lucide-react";
import { getImage } from "../services/tmdb";

function Hero({ show }) {
  const backdrop = show?.backdrop_path
    ? getImage(show.backdrop_path, "original")
    : null;

  return (
    <section className="home-hero">
      <div className="hero-decoration hero-decoration-one" />
      <div className="hero-decoration hero-decoration-two" />

      <div className="hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">A LITTLE PLACE FOR CARATS</span>

          <h1>
            Welcome to
            <br />
            <span>Going Seventeen</span>
          </h1>

          <p>
            A cozy archive of laughter, chaos, games, and unforgettable moments
            with SEVENTEEN.
          </p>

          <Link to="/going-seventeen" className="hero-button">
            <Play size={17} fill="currentColor" />
            Explore Episodes
            <ArrowRight size={17} />
          </Link>

          <div className="hero-note">
            <span className="hero-note-dot" />
            Your favorite moments, all in one place
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-frame">
            {backdrop ? (
              <img src={backdrop} alt="Going Seventeen" />
            ) : (
              <div className="hero-image-placeholder">
                <Clapperboard size={46} />
                <span>GOING SEVENTEEN</span>
              </div>
            )}
          </div>

          <div className="hero-floating-card">
            <span className="floating-icon">
              <Clapperboard size={20} />
            </span>

            <div>
              <strong>GOING SEVENTEEN</strong>
              <small>Since 2017 · Variety Show</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
