import { Link } from "react-router-dom";
import { ArrowLeft, Gem } from "lucide-react";

function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-decoration not-found-decoration-one" />
      <div className="not-found-decoration not-found-decoration-two" />

      <div className="not-found-content">
        <div className="not-found-icon">
          <Gem size={30} />
        </div>

        <span className="eyebrow">OOPS! WRONG PLAYLIST</span>

        <h1>
          404<span>.</span>
        </h1>

        <h2>This page is not in our land.</h2>

        <p>
          Looks like this moment got lost somewhere. Let's take you back to the
          Going Seventeen Land.
        </p>

        <Link to="/" className="not-found-button">
          <ArrowLeft size={17} />
          Back to Home
        </Link>
      </div>

      <div className="not-found-footer">Made with love for CARATs</div>
    </main>
  );
}

export default NotFound;
