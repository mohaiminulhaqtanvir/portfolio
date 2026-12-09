/// <reference types="vite/client" />

import {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';
const email = 'mohaiminulhaqtanvir@gmail.com';
const projects = [
  {
    title: 'Government Employee Management System',
    short: 'GEMS',
    org: 'Ministry of Public Administration',
    role: 'Junior Consultant (Software / Apps Developer)',
    period: '2023 – Present',
    type: 'Frontend',
    description: 'Developed React and TypeScript modules for employee records, government orders, reporting and administrative workflows in a microservices environment.',
    tags: ['React', 'TypeScript', 'Bootstrap', 'SCSS'],
    modules: ['Dashboard & Home', 'Employee Management & GO Order', 'Reports & Core System', 'Helpdesk, Support & MyDrive', 'Training & House Allocation', 'Car Loan, ACL & SSB', 'Calendar', 'Leave & Settings (ongoing)'],
  },
  {
    title: 'Bangladesh Ordnance Factory',
    short: 'BOF',
    org: 'IBCS-Primax Software (BD) Ltd',
    role: 'Junior Programmer',
    period: '2020 – 2022',
    type: 'Full Stack',
    description: 'Developed and maintained a monolithic enterprise application with HR, finance, recruitment, visitor management and reporting workflows.',
    tags: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL', 'Jasper Reports'],
    modules: ['Human Resource Management', 'Finance & Recruitment', 'Employee Health', 'Visitor Management', 'ICT', 'Enterprise reports'],
  },
];
const skills=[['Frontend','React, Angular, TypeScript, JavaScript, HTML5, SCSS, Bootstrap'],['Backend & APIs','Java, Spring Boot, Spring MVC, Spring Security, REST APIs, JWT'],['Architecture','Microservices, Monolithic systems, Hibernate, JPA, HQL'],['Data & State','PostgreSQL, MySQL, H2, Redux Toolkit, Context API, React Hooks'],['Engineering Tools','GitHub, GitLab, Postman, Swagger, Jasper Reports'],['Development','IntelliJ IDEA, Eclipse, VS Code, Linux (Ubuntu), Windows']];
const links = ['Projects', 'About', 'Experience', 'Skills', 'Contact'];
const filters = ['All', 'Frontend', 'Full Stack'];
const assetBase = import.meta.env.BASE_URL;

function App() {
  const [dark, setDark] = useState(false);
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState('All');
  const [expanded, setExpanded] = useState<string[]>([]);
  const [copyStatus, setCopyStatus] = useState('');

  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0f1827' : '#f5f7fa');
  }, [dark]);

  useEffect(() => {
    if (!copyStatus) return;
    const timeout = window.setTimeout(() => setCopyStatus(''), 2500);
    return () => window.clearTimeout(timeout);
  }, [copyStatus]);

  function toggleProject(short: string) {
    setExpanded(current => current.includes(short)
      ? current.filter(item => item !== short)
      : [...current, short]);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('Email copied.');
    } catch {
      setCopyStatus('Could not copy the email.');
    }
  }

  return (
    <div className={dark ? 'site dark' : 'site light'}>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <nav className="nav wrap" aria-label="Main navigation">
          <a className="brand" href="#home" aria-label="Mohaiminul Haq home">
            <span className="monogram" aria-hidden="true">MH</span>
            <span>Mohaiminul Haq</span>
          </a>
          <button
            className="menu icon-button"
            type="button"
            onClick={() => setMenu(!menu)}
            aria-expanded={menu}
            aria-controls="navigation-links"
            aria-label={menu ? 'Close navigation' : 'Open navigation'}
          >
            <span aria-hidden="true">{menu ? '×' : '☰'}</span>
          </button>
          <div className={menu ? 'navlinks open' : 'navlinks'} id="navigation-links">
            {links.map(link => (
              <a key={link} onClick={() => setMenu(false)} href={'#' + link.toLowerCase()}>{link}</a>
            ))}
          </div>
          <button className="icon-button theme" type="button" onClick={() => setDark(!dark)} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>
            <span aria-hidden="true">{dark ? '☼' : '☾'}</span>
          </button>
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        <section id="home" className="hero wrap">
          <div className="hero-copy">
            <p className="eyebrow">Software engineer <span className="separator" aria-hidden="true" /> Dhaka, Bangladesh</p>
            <h1>Md. Mohaiminul Haq</h1>
            <p className="intro">I build software for government and enterprise teams, with a focus on React and TypeScript interfaces, Java and Spring Boot services, and the workflows that connect them.</p>
            <div className="actions">
              <a className="btn primary" href="#projects">View projects <span aria-hidden="true">↓</span></a>
              <a className="btn outline" href={assetBase + 'resume.pdf'} download>Download CV <span aria-hidden="true">↓</span></a>
            </div>
            <div className="socials">
              <a href="https://github.com/mohaiminulhaqtanvir" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
              <a href="https://linkedin.com/in/mohaiminul-haq-043138392" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
              <a href={'mailto:' + email}>Email <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <figure className="portrait">
            <div className="portrait-image"><img src={assetBase + 'portrait.jpg'} alt="Md. Mohaiminul Haq" width="1086" height="1249" fetchPriority="high" /></div>
            <figcaption>
              <strong>Junior Consultant</strong>
              <span>{projects[0].org}</span>
            </figcaption>
          </figure>
        </section>

        <div className="stats wrap">
          <dl>
            <div><dt>Years of experience</dt><dd>5+</dd></div>
            <div><dt>Enterprise platforms</dt><dd>2</dd></div>
            <div><dt>Development scope</dt><dd>Full stack</dd></div>
          </dl>
        </div>

        <section className="section wrap" id="projects" aria-labelledby="projects-heading">
          <p className="section-label">Selected work</p>
          <div className="section-head">
            <h2 id="projects-heading">Enterprise projects</h2>
            <div className="filters" role="group" aria-label="Filter projects">
              {filters.map(item => (
                <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>
              ))}
            </div>
          </div>
          <div className="project-grid">
            {projects.filter(project => filter === 'All' || project.type === filter).map(project => {
              const isExpanded = expanded.includes(project.short);
              return (
                <article className="project" key={project.short}>
                  <div className="project-overview">
                    <span className="project-mark">{project.short}</span>
                    <p className="project-meta">{project.type} · {project.period}</p>
                  </div>
                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p className="org">{project.org}</p>
                    <p>{project.description}</p>
                    <div className="chips">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                    <button className="detail" type="button" onClick={() => toggleProject(project.short)} aria-expanded={isExpanded} aria-controls={'modules-' + project.short}>
                      {isExpanded ? 'Hide modules' : 'View contributed modules'} <span aria-hidden="true">{isExpanded ? '−' : '+'}</span>
                    </button>
                    <ul className="modules" id={'modules-' + project.short} hidden={!isExpanded}>
                      {project.modules.map(module => <li key={module}>{module}</li>)}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section wrap" id="about" aria-labelledby="about-heading">
          <div className="about-grid">
            <div>
              <h2 id="about-heading">About me</h2>
            </div>
            <div>
              <p>I work with stakeholders and engineering teams to turn business requirements into reusable interfaces, APIs and workflows. My projects have included both microservices and monolithic applications.</p>
              <p>I also support data migration and user training when teams move to a new system.</p>
              <div className="chips"><span>Enterprise systems</span><span>Government workflows</span><span>System integration</span><span>User training</span></div>
            </div>
          </div>
        </section>

        <section className="section wrap" id="experience" aria-labelledby="experience-heading">
          <h2 id="experience-heading">Professional experience</h2>
          <div className="timeline">
            {projects.map((project, index) => (
              <article key={project.short} className="job">
                <div className="job-date">{project.period}<span>{index === 0 ? 'Current role' : 'Previous role'}</span></div>
                <div>
                  <h3>{project.role}</h3>
                  <p className="org">{project.org}</p>
                  <p className="job-project">{project.type} development · {project.title}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section wrap" id="skills" aria-labelledby="skills-heading">
          <h2 id="skills-heading">Technical skills</h2>
          <div className="skill-grid">
            {skills.map(([name, items]) => (
              <article key={name} className="skill">
                <h3>{name}</h3>
                <div className="chips">{items.split(', ').map(item => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section wrap" aria-labelledby="education-heading">
          <h2 id="education-heading">Education</h2>
          <div className="education">
            <article><p className="project-meta">Sep 2026 – Present</p><h3>M.Sc. in Computer Science &amp; Engineering</h3><p>Daffodil International University</p></article>
            <article><p className="project-meta">2016 – 2020</p><h3>B.Sc. in Software Engineering</h3><p>Daffodil International University · CGPA 3.32 / 4.00</p></article>
          </div>
        </section>

        <section className="section wrap contact-section" id="contact" aria-labelledby="contact-heading">
          <div className="contact">
            <div>
              <h2 id="contact-heading">Contact</h2>
              <p>Get in touch about software engineering roles or enterprise projects.</p>
              <a className="btn primary" href={'mailto:' + email}>Send an email <span aria-hidden="true">↗</span></a>
            </div>
            <dl className="contact-links">
              <div>
                <dt>Email</dt>
                <dd><a href={'mailto:' + email}>{email}</a></dd>
                <dd className="copy"><button type="button" onClick={copyEmail}>Copy email</button><span role="status">{copyStatus}</span></dd>
              </div>
              <div><dt>Phone</dt><dd><a href="tel:+8801636951630">+880 1636 951630</a></dd></div>
              <div><dt>Location</dt><dd>Dhaka, Bangladesh</dd></div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <span>© 2026 Md. Mohaiminul Haq</span>
        <a href="#home">Back to top <span aria-hidden="true">↑</span></a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
