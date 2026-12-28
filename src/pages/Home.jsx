import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { searchTV, getImage } from "../services/tmdb";
import Hero from "../components/Hero";
import { ArrowRight, Clapperboard } from "lucide-react";

function Home() {
  const [show, setShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadShow() {
      try {
        const results = await searchTV("Going Seventeen");

        const match = results.find(
          (item) => item.name?.toLowerCase() === "going seventeen",
        );

        if (!match) {
          throw new Error("Going Seventeen tidak ditemukan di TMDB.");
        }

        setShow(match);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadShow();
  }, []);

  return (
    <main className="home-page">
      <Hero show={show} />

      <section className="home-intro">
        <div className="intro-heading">
          <span className="eyebrow">THE VARIETY SHOW WE LOVE</span>
          <h2>Every episode has a story</h2>
          <p>
            From the earliest episodes to the newest adventures, revisit the
            moments that make Going Seventeen special.
          </p>
        </div>

        <div className="intro-feature">
          <div className="intro-feature-icon">
            <Clapperboard size={25} />
          </div>

          <div className="intro-feature-text">
            <span>THE EPISODE</span>
            <h3>All the fun, one archive</h3>
            <p>
              Browse the original 2017 episodes, 2018 Spin-Off, and the
              following seasons. Find your favorite moments and continue
              watching through YouTube.
            </p>

            <Link to="/going-seventeen">
              Browse the content <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {loading && <p className="home-status">Loading show information...</p>}

        {error && <p className="home-status">{error}</p>}
      </section>

      <section className="home-bottom">
        <span className="eyebrow">MADE FOR CARATS</span>
        <h2>Ready for another round of laughter?</h2>

        <Link to="/going-seventeen" className="bottom-link">
          Find an episode <ArrowRight size={16} />
        </Link>
      </section>

      {show && (
        <div className="home-show-data">
          <img
            src={getImage(show.poster_path)}
            alt={show.name}
            loading="lazy"
          />
        </div>
      )}
    </main>
  );
}

export default Home;
