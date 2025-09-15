// Filename: Projects.jsx
// Student Name: [Joseph Giunta]
// StudentID: [301421797]
// Date: [09/15/2025]

function Projects() {
    return (
      <div className="page">
        <h1>Projects</h1>
  
        <div className="project">
          <img src="/project1.jpg" alt="Trading Algorithim" />
          <p><strong>Project 1:</strong> Trading algorithm that I set up cloud environments for.</p>
        </div>
  
        <div className="project">
          <img src="/project2.jpg" alt="Server Project" />
          <p><strong>Project 2:</strong> Ran bare metal servers remotely.</p>
        </div>
  
        <div className="project">
          <img src="/project3.jpg" alt="Data Tracking app" />
          <p><strong>Project 3:</strong> Small data tracking application for server metrics.</p>
        </div>
      </div>
    );
  }
  
  export default Projects;  