import "./App.css";
import { projects } from "./content/projects";
import { ProjectCard } from "./components/ProjectCard";
import { ResearchSection } from "./components/ResearchSection";

const PROFILE = "https://github.com/ronrob90";
const EMAIL = "RonaldR052390@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/ronald-roberts-418037152/";

export default function App() {
  return (
    <div className="page">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="header">
        <div className="container nav">
          <a className="logo" href="#top" aria-label="Ronald Roberts home">
            RR
          </a>
          <nav className="navlinks" aria-label="Main navigation">
            <a href="#research">Research</a>
            <a href="#projects">Projects</a>
            <a href="/research/resume.html">Résumé</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>
      <main id="main" className="container">
        <section className="hero" id="top">
          <div>
            <p className="eyebrow">Wilmington, Delaware</p>
            <h1>Ronald Roberts</h1>
            <p className="subtitle">Independent financial risk researcher | Software developer</p>
            <p className="lead">
              I explore financial stability, macroeconomics, emerging technology and model risk. My
              work combines research questions, evidence review, scenario analysis and software
              development, with a focus on data integrity and transparent assumptions.
            </p>
            <div className="ctaRow">
              <a className="btn primary" href="#research">
                Explore my research
              </a>
              <a className="btn" href="#projects">
                View technical projects
              </a>
              <a className="btn" href="/research/resume.pdf" download>
                Download résumé (PDF)
              </a>
            </div>
            <div className="hero-links">
              <a href="/research/resume.html">View résumé</a>
              <a href={PROFILE}>GitHub</a>
              <a href={LINKEDIN}>LinkedIn</a>
            </div>
          </div>
          <div className="card hero-feature">
            <p className="eyebrow">Featured experimental research</p>
            <h2>Post-quantum cryptography and financial stability</h2>
            <p className="cardText">
              A preliminary signature benchmark and synthetic liquidity stress model explore the
              operational implications of cryptographic migration.
            </p>
            <a className="text-link" href="#post-quantum">
              Explore the benchmark →
            </a>
          </div>
        </section>
        <ResearchSection />
        <section id="projects" className="section">
          <div className="sectionHead">
            <h2>Selected projects</h2>
            <p className="muted">The problem, the implementation, and the work still ahead.</p>
          </div>
          <div className="grid">
            {projects.map((project) => (
              <ProjectCard project={project} key={project.id} />
            ))}
          </div>
        </section>
        <section id="contact" className="section">
          <h2>Let’s connect</h2>
          <div className="card">
            <p className="text">
              Have a question about a project or an idea for a collaboration? Get in touch.
            </p>
            <div className="linksRow project-links">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <a href={PROFILE}>GitHub →</a>
              <a href={LINKEDIN}>LinkedIn →</a>
            </div>
          </div>
        </section>
        <footer className="footer">
          <p>© {new Date().getFullYear()} Ronald Roberts</p>
          <p className="research-disclaimer">
            Research published on this website is independent, informational in nature, and does not
            constitute investment advice. Findings have not undergone formal academic peer review.
          </p>
        </footer>
      </main>
    </div>
  );
}
