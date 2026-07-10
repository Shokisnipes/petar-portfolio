import './App.css'

function App() {
  return (
    <div className="page">

      {/* ===== Hero ===== */}
      <header className="hero">
        <p className="eyebrow">Vancouver, BC</p>
        <h1>Petar Lazic</h1>
        <p className="tagline">Junior Full-Stack Developer</p>
        <p className="intro">
          I build software across the stack — from multiplayer game systems
          in C# to web apps with JavaScript, TypeScript, and Node.js.
          Currently completing the Computer Systems Technology diploma at BCIT.
        </p>
        <div className="links">
          <a href="https://github.com/Shokisnipes" target="_blank" rel="noreferrer">GitHub</a>
          <a href="mailto:petarnis525@gmail.com">Email</a>
        </div>
      </header>

      {/* ===== Projects ===== */}
      <section className="section">
        <h2>Projects</h2>
        <div className="project-grid">
          <article className="card">
            <h3>BenchBall</h3>
            <p className="stack">S&box · C#</p>
            <p>
              A multiplayer dodgeball/basketball hybrid with full-team
              elimination and a live in-match revival system. Built on a
              rigidbody physics player controller for Gang Beasts–style movement.
            </p>
          </article>

          <article className="card">
            <h3>Co-op Survival Horror</h3>
            <p className="stack">S&box · C#</p>
            <p>
              A stealth-based co-op prototype where players stay hidden while
              a monster stalks a shared city environment.
            </p>
          </article>
        </div>
      </section>

      {/* ===== Skills ===== */}
      <section className="section">
        <h2>Skills</h2>
        <ul className="skills">
          <li>JavaScript</li>
          <li>TypeScript</li>
          <li>React</li>
          <li>Node.js</li>
          <li>C#</li>
          <li>Java</li>
          <li>Python</li>
          <li>C</li>
          <li>SQL</li>
          <li>Git</li>
        </ul>
      </section>

      {/* ===== Contact ===== */}
      <footer className="section contact">
        <h2>Get in touch</h2>
        <p><a href="mailto:petarnis525@gmail.com">petarnis525@gmail.com</a></p>
      </footer>

    </div>
  )
}

export default App