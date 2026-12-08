import './App.css'

function App() {
  return (
    <div className="page">

      {/* ===== Hero ===== */}
      <header className="hero">
        <p className="eyebrow">Vancouver, BC</p>
        <h1>Petar Lazic</h1>
        <p className="tagline">Computer Systems Technology Student, BCIT</p>
        <p className="intro">
          BCIT Computer Systems Technology student with 5+ years in
          high-volume restaurants. I build practical tools with AI-assisted
          development and can explain how they work.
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
            <h3>Tip-Out Tracker</h3>
            <p className="stack">Web app · PWA</p>
            <p>
              A phone-first web app for restaurant shift cashouts. Scan the
              system cashout print, pick a role (server, shift leader or
              bartender), and it applies the venue's tip-out rates and checks
              expected tips against what you receive, with checks on the money
              math. I specified and directed the build with AI-assisted
              development.
            </p>
            <p>
              <a href="https://extraordinary-frangollo-69fba7.netlify.app" target="_blank" rel="noreferrer">
                Open the app
              </a>
            </p>
          </article>
        </div>
      </section>

      {/* ===== Skills ===== */}
      <section className="section">
        <h2>Skills</h2>
        <ul className="skills">
          {['Java','Python','C','C#','JavaScript','SQL','Git & GitHub'].map(x => <li key={x}>{x}</li>)}
        </ul>
        <h3 className="learning">Currently learning</h3>
        <ul className="skills">
          {['TypeScript','React','Vite','Node.js'].map(x => <li key={x}>{x}</li>)}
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