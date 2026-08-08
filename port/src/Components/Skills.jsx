import "./Skills.css";
import Navbar from "./Navbar";

function Skills() {
  return (
    <div className="skills-container">
        <Navbar />
      <h1 className="skills-title">
        My <span>Skills</span>
      </h1>

      <div className="skills-box">


                <div className="skill-card">
          <h2>HTML</h2>
          <p>
            Strong knowledge of semantic HTML for building
            structured and responsive web pages.
          </p>
          </div>

          <div className="skill-card">
          <h2>CSS</h2>
          <p>
            Skilled in CSS for responsive layouts,
            animations, flexbox, and grid design.
          </p>
          </div>

          <div className="skill-card">
          <h2>JavaScript</h2>
          <p>
            Good understanding of JavaScript ES6 concepts,
            DOM manipulation, and API integration.
          </p>
          </div>

          <div className="skill-card">
          <h2>Bootstrap</h2>
          <p>
            Experience in creating responsive and mobile-friendly
            websites quickly using Bootstrap framework components.
          </p>
          </div>

          <div className="skill-card">
          <h2>React JS</h2>
          <p>
            Experience in building reusable components,
            routing, hooks, and dynamic UI in React.
          </p>
          </div>

          <div className="skill-card">
          <h2>MySQL</h2>
          <p>
            Knowledge of database management,
            queries, joins, and CRUD operations.
          </p>
          </div>

          <div className="skill-card">
          <h2>Python</h2>
          <p>
            Strong knowledge of Python programming including
            OOPs concepts, functions, modules, and file handling.
          </p>
          </div>

          <div className="skill-card">
          <h2>Django</h2>
          <p>
            Backend development using Django framework,
            REST API, authentication, and MySQL database.
          </p>
          </div>

          <div className="skill-card">
          <h2>Flask</h2>
          <p>
            Experience in developing lightweight web applications
            and APIs using Flask Python framework.
          </p>
          </div>

      </div>

    </div>
  );
}

export default Skills;