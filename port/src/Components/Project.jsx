import "./Project.css";
import Navbar from "./Navbar";

function Project() {
  return (
    <div className="project-container">
           <Navbar />
      <h1 className="project-title">
        My <span>Projects</span>
      </h1>

      <div className="project-box">

        {/* Project 1 */}
        <div className="project-card">
          <img
            src="https://slidemodel.com/wp-content/uploads/21550-01-portfolio-presentation-template-16x9-1.jpg"
            alt="project"
          />

          <h2>Portfolio Website</h2>

          <p>
            A modern responsive portfolio website created
            using React JS and CSS.
          </p>
          <a href="https://ashish-react-portfolio.netlify.app/">
            <button>View Project</button>
          </a>
          
        </div>

        {/* Project 2 */}
        <div className="project-card">
          <img
            src="https://d6xcmfyh68wv8.cloudfront.net/learn-content/uploads/2023/11/Employee-Management-System.png"
            alt="project"
          />

          

          <h2>Employee Management</h2>

          <p>
            Employee management system using Django,
            MySQL, and React frontend.
          </p>

          <a href="https://github.com/ashish9630/Employee-management">
          <button>View Project</button>
          </a>

          
        </div>

        {/* Project 3 */}
        <div className="project-card">
          <img
            src="https://img.magnific.com/free-vector/retro-neon-quiz-game-show-illustration_1308-181748.jpg"
            alt="project"
          />

          <h2>Quiz Application</h2>

          <p>
            Online quiz app with authentication,
            timer, and score tracking system.
          </p>

          <a href="https://github.com/ashish9630/Todo-App">
          <button>View Project</button>
          </a>

          
        </div>

      </div>

    </div>
  );
}

export default Project;