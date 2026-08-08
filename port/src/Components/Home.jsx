import { Link } from "react-router-dom";
import "./Home.css";
import './Navbar.jsx'

function Home() {

  const showMessage = () => {
    confirm("Thank You For Visiting My Portfolio!");
  };

  return (
    <div className="container">
        
      {/* Header */}
      <header className="header">
        <h1 className="logo">Portfolio</h1>

        <nav className="nav">
          <Link to="/">
            <button>Home</button>
          </Link>


          <Link to="/about">
            <button>About</button>
          </Link>

          <Link to="/project">
            <button>Project</button>
          </Link>

          <Link to="/skills">
            <button>Skills</button>
          </Link>

          <Link to="/contact">
            <button>Contact</button>
          </Link>

          
        </nav>
      </header>

      {/* Main Section */}
      <div className="main">

        {/* Left Content */}
        <div className="left">
          <h2>Hi, I'm Ashish Gupta</h2>

          <h3>Full Stack Python Developer</h3>

          <p>
            I am a passionate Full Stack Developer with knowledge of
            React, Django, MySQL, HTML, CSS, and JavaScript.
            I love building modern and responsive web applications.
          </p>

          <div className="buttons">

            <button onClick={showMessage}>
              Hire Me
            </button>

            <a href="/pythons.pdf" download>
              <button>Download CV</button>
            </a>

          </div>
        </div>

        {/* Right Image */}
        <div className="right">
          <img
            src="https://miro.medium.com/v2/1*yw0TnheAGN-LPneDaTlaxw.gif"
            alt="profile"
          />
        </div>

      </div>
    </div>
  );
}

export default Home;