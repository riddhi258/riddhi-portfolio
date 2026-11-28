import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, MapPin,
  Phone, Code2, Terminal, Braces, Database, Globe, Workflow, FileText,
  ExternalLink, Menu, X, Download, Sparkles, CheckCircle2
} from "lucide-react";
import "./styles.css";

const resumePath = "/Resume.pdf";
const projects = [
  {
    number: "01",
    name: "Growmore Immigration",
    type: "PROFESSIONAL PROJECT",
    description: "Migrated the Growmore Immigration website from WordPress to React.js from scratch, building reusable responsive components and production-ready pages.",
    tags: ["React.js", "JavaScript", "SEO", "GitHub Actions"],
    accent: "mint",
    visual: "growmore",
    link: "https://www.growmore.one",
    linkLabel: "Visit website"
  },
  {
    number: "02",
    name: "AI Voice Agent",
    type: "AUTOMATION",
    description: "Integrated an AI-powered voice agent to automate customer interactions and lead generation, with Zapier webhook automation to capture lead details in spreadsheets.",
    tags: ["AI Voice Agent", "Zapier", "Webhooks", "Automation"],
    accent: "violet",
    visual: "voice",
    link: "https://www.growmore.one",
    linkLabel: "Explore Growmore"
  },
  {
    number: "03",
    name: "PDF Extractor",
    type: "INDIVIDUAL PROJECT",
    description: "A deployed PDF extraction application. Open the live Streamlit demo to explore the tool.",
    tags: ["Python", "Streamlit"],
    accent: "orange",
    visual: "pdf",
    link: "https://riddhi258-pdf-extractor-home-nr6y8a.streamlit.app/",
    linkLabel: "Open live demo"
  },
  {
    number: "04",
    name: "Growmore Global Visa",
    type: "PROFESSIONAL PROJECTS",
    description: "Developed and maintained production websites, delivering new features, SEO improvements, UI enhancements and performance optimization.",
    tags: ["React.js", "REST APIs", "SEO", "Performance"],
    accent: "blue",
    visual: "web",
    link: "https://growmoreglobalvisa.com",
    linkLabel: "Visit Growmore global visa"
  },
  {
    number: "05",
    name: "Jobs n Visa",
    type: "PROFESSIONAL PROJECTS",
    description: "A platform focused on international job opportunities and visa pathways, enhanced with responsive UI updates and SEO improvements.",
    tags: ["React.js", "REST APIs", "SEO", "Performance"],
    accent: "mint",
    visual: "migration",
    link: "https://jobsnvisa.com.au/",
    linkLabel: "Visit Jobs n Visa"
  },
  {
    number: "06",
    name: "Debee",
    type: "INTERNSHIP PROJECT",
    description: "Worked on React.js and Next.js applications with server-side rendering, reusable frontend components, backend API integration and performance improvements.",
    tags: ["React.js", "Next.js", "SSR", "APIs"],
    accent: "pink",
    visual: "code",
    link: "https://baby-e-com.vercel.app/",
    linkLabel: "View live project"
  }
];

const skills = [
  { title: "Frontend", items: ["React.js", "Next.js", "JavaScript", "HTML5", "CSS3"], icon: Code2 },
  { title: "Backend", items: ["Node.js", "REST APIs"], icon: Terminal },
  { title: "Database", items: ["MongoDB", "MySQL"], icon: Database },
  { title: "CMS & DevOps", items: ["WordPress", "Git", "GitHub", "GitHub Actions", "CI/CD", "Zapier"], icon: Workflow },
  { title: "SEO & Optimization", items: ["Meta Tags", "Open Graph", "Schema", "XML Sitemap", "Robots.txt", "Core Web Vitals"], icon: Globe },
  { title: "Tools", items: ["VS Code", "Postman"], icon: Braces }
];

const experience = [
  {
    role: "Software Developer",
    company: "Growmore Immigration",
    location: "Ahmedabad",
    date: "Nov 2025 — Present",
    points: [
      "Led the migration of the Growmore Immigration website from WordPress to React.js from scratch.",
      "Built reusable React.js components and responsive, mobile-first interfaces.",
      "Configured GitHub Actions CI/CD pipelines for automated deployment.",
      "Integrated an AI Voice Agent and Zapier webhook automation for lead generation.",
      "Developed dynamic forms, integrated REST APIs and implemented on-page SEO.",
      "Improved Core Web Vitals through lazy loading, image optimization and code splitting."
    ]
  },
  {
    role: "Full Stack Developer Trainee",
    company: "AHASolar",
    location: "",
    date: "Sep 2024 — Jun 2025",
    points: [
      "Developed responsive React.js interfaces and reusable UI components.",
      "Integrated REST APIs and improved performance using lazy loading and code splitting.",
      "Fixed UI issues and worked with designers and backend developers on production-ready features."
    ]
  },
  {
    role: "Full Stack Developer Intern",
    company: "The Special Character",
    location: "",
    date: "Dec 2023 — Jan 2024",
    points: [
      "Worked on Debee using React.js and Next.js with Server-Side Rendering (SSR).",
      "Built reusable frontend components, integrated backend APIs and participated in testing, debugging and deployment.",
      "Improved SEO and initial page-load performance."
    ]
  }
];

function SectionHeading({ eyebrow, title, description }) {
  return <div className="section-heading">
    <div className="eyebrow"><span />{eyebrow}</div>
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </div>;
}

function ProjectVisual({ type }) {
  if (type === "pdf") return <div className="visual visual-pdf"><div className="pdf-sheet"><FileText size={38}/><b>PDF</b><small>EXTRACTOR</small></div><div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/></div>;
  if (type === "voice") return <div className="visual visual-voice"><div className="voice-core"><Sparkles size={28}/></div><div className="wave"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><span className="float-label">AI VOICE</span></div>;
  if (type === "migration") return <div className="visual visual-web" style={{ position: "relative", overflow: "hidden", background: "#123b45" }}><div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, padding: 16, color: "white", background: "linear-gradient(180deg, transparent 20%, rgba(8, 36, 43, 0.82) 100%)", textAlign: "center" }}><Globe size={36}/><strong style={{ letterSpacing: "0.12em", fontSize: 13 }}>HEALTHCARE MIGRATION</strong></div></div>;
  if (type === "web") return <div className="visual visual-web"><div className="browser"><div className="browser-top"><i/><i/><i/></div><div className="browser-line wide"/><div className="browser-line"/><div className="browser-blocks"><i/><i/><i/></div></div></div>;
  if (type === "code") return <div className="visual visual-code"><div className="code-window"><div className="browser-top"><i/><i/><i/></div><p><span>const</span> developer = {"{"}</p><p className="indent">build: <b>"great ideas"</b>,</p><p className="indent">learn: <b>true</b></p><p>{"}"}</p></div></div>;
  return <div className="visual visual-grow"><div className="grow-mark">G<span>.</span></div><div className="grow-lines"><i/><i/><i/></div><span className="float-label">DIGITAL EXPERIENCE</span></div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [["About", "#about"], ["Experience", "#experience"], ["Skills", "#skills"], ["Projects", "#projects"], ["Contact", "#contact"]];

  return <div className="app-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="site-header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">R<span>.</span></span><span>RIDDHI UPADHYAY<small>SOFTWARE DEVELOPER</small></span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse"/> OPEN TO OPPORTUNITIES</div>
          <p className="hero-kicker">HELLO, I'M RIDDHI</p>
          <h1>Building digital<br/>experiences with<br/><em>purpose & precision.</em></h1>
          <p className="hero-description">I'm a Software Developer focused on creating responsive web applications, useful digital products and smooth user experiences.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-quiet" href={resumePath} download>Download resume <Download size={16}/></a>
          </div>
          <div className="hero-socials">
            <a href="https://github.com/riddhi258" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
            <a href="mailto:upadhyayriddhi445@gmail.com"><Mail size={17}/> Email</a>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-grid"/>
          <div className="art-ring ring-a"/><div className="art-ring ring-b"/>
          <div className="code-card">
            <div className="code-card-top"><span><i/><i/><i/></span><small>developer.js</small><Braces size={15}/></div>
            <div className="code-content">
              <p><span className="line-no">01</span><b className="syntax-purple">const</b> <b className="syntax-green">developer</b> = {"{"}</p>
              <p><span className="line-no">02</span>&nbsp; name: <b className="syntax-orange">'Riddhi'</b>,</p>
              <p><span className="line-no">03</span>&nbsp; role: <b className="syntax-orange">'Full Stack'</b>,</p>
              <p><span className="line-no">04</span>&nbsp; passion: <b className="syntax-orange">'Building'</b>,</p>
              <p><span className="line-no">05</span>&nbsp; learning: <b className="syntax-blue">true</b>,</p>
              <p><span className="line-no">06</span>&nbsp; coffee: <b className="syntax-blue">true</b></p>
              <p><span className="line-no">07</span>{"}"};</p>
            </div>
            <div className="code-card-bottom"><span className="status-dot"/> READY TO BUILD <span>UTF-8</span></div>
          </div>
          <div className="floating-chip chip-react"><span>⚛</span> React.js</div>
          <div className="floating-chip chip-node"><span>⬡</span> Node.js</div>
          <div className="hero-stamp"><b>1.2+</b><span>YEARS OF<br/>EXPERIENCE</span></div>
          <div className="art-caption">DESIGN · DEVELOP · DEPLOY</div>
        </div>
        <a href="#about" className="scroll-cue"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
      </section>

      <section className="about section-wrap section-block" id="about">
        <div className="about-side"><SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Turning ideas<br/>into <em>reality.</em></>} /></div>
        <div className="about-content">
          <p className="about-lead">I'm Riddhi Upadhyay, a Software Developer based in Ahmedabad, Gujarat.</p>
          <p>With 1.2+ years of experience, I build modern web applications using React.js, Next.js, JavaScript and Node.js. My work includes migrating websites from WordPress to React, creating reusable interfaces, integrating APIs, setting up CI/CD workflows and improving technical SEO.</p>
          <p>I enjoy learning by building, solving practical problems and turning complex requirements into clean, user-friendly experiences.</p>
          <div className="about-facts">
            <div><span>BASED IN</span><b><MapPin size={15}/> Ahmedabad, India</b></div>
            <div><span>EDUCATION</span><b>B.Tech · Computer Science</b></div>
            <div><span>CGPA</span><b>7.94 / 10</b></div>
          </div>
        </div>
      </section>

      <section className="experience section-wrap section-block" id="experience">
        <SectionHeading eyebrow="WHERE I'VE WORKED" title={<>Experience that<br/><em>moves things forward.</em></>} description="My professional journey across web development, frontend engineering and full-stack projects."/>
        <div className="timeline">
          {experience.map((job, i) => <article className="timeline-item" key={job.company}>
            <div className="timeline-marker">{String(i + 1).padStart(2, "0")}</div>
            <div className="timeline-main">
              <div className="timeline-top"><div><h3>{job.role}</h3><h4>{job.company}{job.location && <span> · {job.location}</span>}</h4></div><time>{job.date}</time></div>
              <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
            </div>
          </article>)}
        </div>
      </section>

      <section className="skills section-wrap section-block" id="skills">
        <SectionHeading eyebrow="MY TOOLKIT" title={<>Technologies I work <em>with.</em></>} description="A practical toolkit for building, integrating and optimizing web experiences."/>
        <div className="skills-grid">
          {skills.map(({title, items, icon: Icon}) => <article className="skill-card" key={title}>
            <div className="skill-icon"><Icon size={20}/></div><h3>{title}</h3>
            <div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div>
          </article>)}
        </div>
      </section>

      <section className="projects section-wrap section-block" id="projects">
        <div className="projects-heading"><SectionHeading eyebrow="SELECTED WORK" title={<>Things I've <em>built.</em></>} description="A selection of professional work and an individual project."/></div>
        <div className="project-grid">
          {projects.map(project => <article className={`project-card ${project.accent}`} key={project.number}>
            <div className="project-art"><ProjectVisual type={project.visual}/><span className="project-number">{project.number}</span></div>
            <div className="project-info">
              <div className="project-type">{project.type}</div><h3>{project.name}</h3><p>{project.description}</p>
              <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              <a href={project.link} target="_blank" rel="noreferrer" className="project-link">{project.linkLabel} <ArrowUpRight size={16}/></a>
            </div>
          </article>)}
        </div>
      </section>

      <section className="education section-wrap section-block">
        <div className="education-card">
          <div><div className="eyebrow"><span/> EDUCATION & CERTIFICATIONS</div><h2>Always learning.<br/><em>Always growing.</em></h2></div>
          <div className="education-details">
            <div className="education-entry"><span>2025</span><div><h3>B.Tech — Computer Science and Engineering</h3><p>LDRP Institute of Technology and Research · Gandhinagar</p><b>7.94 CGPA</b></div></div>
            <div className="education-entry"><span>2024</span><div><h3>Programming in Java</h3><p>NPTEL · IIT Kharagpur</p></div></div>
            <div className="education-entry"><span>—</span><div><h3>Materialize CSS & HTML Bootcamp</h3><p>DevTown</p></div></div>
          </div>
        </div>
      </section>

      <section className="contact section-wrap section-block" id="contact">
        <div className="contact-panel">
          <div className="eyebrow"><span/> HAVE A PROJECT IN MIND?</div>
          <h2>Let's build<br/><em>something great.</em></h2>
          <p>I'm interested in meaningful opportunities and projects where I can contribute, learn and grow.</p>
          <a className="button button-primary" href="mailto:upadhyayriddhi445@gmail.com">Get in touch <ArrowUpRight size={17}/></a>
          <div className="contact-details">
            <a href="mailto:upadhyayriddhi445@gmail.com"><Mail size={17}/> upadhyayriddhi445@gmail.com</a>
            <a href="tel:+919327754285"><Phone size={17}/> +91 93277 54285</a>
            <span><MapPin size={17}/> Ahmedabad, Gujarat, India</span>
          </div>
        </div>
      </section>
    </main>

    <footer className="site-footer section-wrap">
      <a className="brand" href="#home"><span className="brand-mark">R<span>.</span></span><span>RIDDHI UPADHYAY<small>SOFTWARE DEVELOPER</small></span></a>
      <p>Designed & built with care. © {new Date().getFullYear()} Riddhi Upadhyay.</p>
      <div><a href="https://github.com/riddhi258" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a><a href="mailto:upadhyayriddhi445@gmail.com" aria-label="Email"><Mail size={18}/></a></div>
    </footer>
  </div>;
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App/></React.StrictMode>);
