import "./App.css";

function App() {
  return (
    <div className="container">
<nav className="navbar">
  <a href="#home">Home</a>
  <a href="#about">About</a>
  <a href="#skills">Skills</a>
  <a href="#projects">Projects</a>
  <a href="#contact">Contact</a>
</nav>
      <div className="hero">
        <h1>Malik Mullar</h1>
        <h2>Young Developer</h2>
        <p>
          I am a young developer passionate about creating
          useful software and learning new technologies.
        </p>
      </div>

      <div className="section">
        <h2>About Me</h2>
        <p>
          I am learning software development and building
          projects using different programming technologies.
        </p>
      </div>

      <div className="section">
        <h2>My Skills</h2>

        <div className="skills">
          <span>HTML</span>
          <span>CSS</span>
          <span>Python</span>
          <span>Java</span>
          <span>React</span>
        </div>
      </div>

      <div className="section">
        <h2>My Projects</h2>

        <div className="project">
          <h3>Calculator</h3>
          <p>A calculator project created while learning programming.</p>
        </div>

        <div className="project">
          <h3>Prayer Reminder</h3>
          <p>
            A project that reminds users to switch their phones
            to silent mode when they are near a mosque.
          </p>
        </div>
      </div>

      <div className="section">
        <h2>Contact Me</h2>
        <p>Email: malikmullar105@gmail.com</p>
      </div>

    </div>
  );
}

export default App;