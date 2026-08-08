import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="header">

      {/* Logo */}
      <h1 className="logo">Portfolio</h1>

      {/* Navigation */}
      <nav className="nav">

        <Link to="/">
          <button>Home</button>
        </Link>

        <Link to="/about">
          <button>About</button>
        </Link>

        <Link to="/skills">
          <button>Skills</button>
        </Link>

        <Link to="/project">
          <button>Project</button>
        </Link>

        <Link to="/contact">
          <button>Contact</button>
        </Link>

      </nav>

    </header>
  );
}

export default Navbar;