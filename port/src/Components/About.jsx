import "./About.css";
import Navbar from "./Navbar";
import { useState } from "react";

function About() {

  const [showMessage, setShowMessage] = useState(false);

  return (
    <div className="about-container">

      <Navbar />

      {/* Left Image */}
      <div className="about-left">
        <img
          src="https://miro.medium.com/v2/1*yw0TnheAGN-LPneDaTlaxw.gif"
          alt="about"
        />
      </div>

      {/* Right Content */}
      <div className="about-right">

        <h2>About Me</h2>

        <h3>
          Full Stack <span>Python Developer</span>
        </h3>

        <p>
          I am a passionate Full Stack Developer with expertise in
          React, Django, MySQL, HTML, CSS, and JavaScript.
          I enjoy creating responsive and modern web applications
          with clean UI and powerful backend functionality.
        </p>

        <button onClick={() => setShowMessage(true)}>
          Read More
        </button>

        {/* Custom Message Box */}
        {
          showMessage && (
            <div className="message-box">

              <h2>More About Me</h2>

              <p>
                I am a passionate and self-motivated Full Stack Python Developer
                with expertise in React JS, Django, MySQL, HTML, CSS, and JavaScript.

                I have completed multiple projects including portfolio websites,
                employee management systems, quiz applications, and image upload systems.

                My goal is to become a successful software engineer and contribute
                to innovative and impactful projects in the IT industry.
              </p>

              <button onClick={() => setShowMessage(false)}>
                Close
              </button>

            </div>
          )
        }

      </div>

    </div>
  );
}

export default About;