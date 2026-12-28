import { NavLink } from "react-router-dom";
import { Gem } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="brand">
        <span className="brand-icon">
          <Gem size={21} />
        </span>
        <span>
          SEVENTEEN<span className="brand-highlight"> Land</span>
        </span>
      </NavLink>

      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/going-seventeen">Episodes</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
