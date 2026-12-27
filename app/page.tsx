import { ArrowDown, ArrowUpRight, BadgeCheck, Mail } from "lucide-react";
import { projects } from "@/data/projects";
import BrandIntro from "./components/BrandIntro";
import ContactForm from "./components/ContactForm";
import CredlyBadges from "./components/CredlyBadges";
import DataScienceMark from "./components/DataScienceMark";
import HeroVisual from "./components/HeroVisual";
import ProjectTilt from "./components/ProjectTilt";
import SectionHeading from "./components/SectionHeading";
import SiteMotion from "./components/SiteMotion";
import SiteNavigation from "./components/SiteNavigation";
import SkillsTicker from "./components/SkillsTicker";
import AchievementMarquee from "./components/AchievementMarquee";
import { BrandLogo } from "./components/BrandLogo";

const certifications = [
  { title: "Intro to Modern AI", url: "https://www.credly.com/earner/earned/share/61e38893-a74c-442a-b872-2ea63bb2a979", logo: "/logos/cisco.png" },
  { title: "5-Day AI Agents — Google", url: "https://www.kaggle.com/certification/badges/taufikali7860/105", logo: "/logos/google.png" },
  { title: "Relational Model to MongoDB", url: "https://www.credly.com/earner/earned/share/13851117-2539-4393-bea1-50a6aaff416e", logo: "/logos/mongodb.png" },
  { title: "Codeveda Data Science Internship", url: "/certificates/codeveda-internship.pdf", logo: "/logos/codeveda.png" },
  { title: "Data Science Essentials with Python", url: "https://www.credly.com/earner/earned/share/3c9e104e-dddc-4f64-bed4-3bd290aa074c", logo: "/logos/cisco.png" },
  { title: "Introduction to Applied Data Science with Python", url: "https://lms.simplilearn.com/dashboard/certificate", logo: "/logos/simplilearn.png" },
  { title: "Python Essentials 1", url: "https://www.credly.com/earner/earned/share/84b9acad-a662-4bfd-8244-539028a9d850", logo: "/logos/cisco.png" },
  { title: "Python Essentials 2", url: "https://www.credly.com/earner/earned/share/d04aebb7-7670-4fbd-a371-5646359d2cf6", logo: "/logos/cisco.png" },
  { title: "Apply AI: Analyze Customer Reviews", url: "https://drive.google.com/file/d/1SQ2JG4-2KfYI5XPcHgzq8iBk3UWP-qs7/view", logo: "/logos/cisco.png" },
  { title: "DSA Training Program", url: "https://media.geeksforgeeks.org/certificates/1769154399/1519e08c5fd92082f2ac0cdd7b1692f0.pdf", logo: "/logos/geeksforgeeks.png" },
  { title: "Campus Delegate", url: "/certificates/campus-delegate.jpg", logo: "/logos/internoasis.png" },
  { title: "Professional Networking for Career Growth", url: "/certificates/hp-professional-networking.pdf", logo: "/logos/hp.png" },
  { title: "AI for Business Professionals", url: "/certificates/hp-ai-business.pdf", logo: "/logos/hp.png" },
];

const nptelCertificate = {
  title: "Python for Data Science · IIT Madras",
  url: "https://beta.nptel.ac.in/verify/NOC-7XRT-VBXR-TT529",
  logo: "/logos/nptel.png",
};

const renderLogo = (src?: string) => {
  if (!src) return null;
  const isLightLogo = src.includes("codeveda");
  return (
    <img
      className={`cert-logo${isLightLogo ? " cert-logo--light" : ""}`}
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
    />
  );
};
const capabilities = [
  { index: "01", name: "Machine learning", detail: "Regression · Classification · Evaluation" },
  { index: "02", name: "Data science", detail: "Python · SQL · EDA · Statistics" },
  { index: "03", name: "Applied AI", detail: "AI agents · NLP · Computer vision" },
  { index: "04", name: "Connected systems", detail: "IoT · ESP32 · Firebase" },
];

const toolGroups = [
  { label: "Code", items: ["Python", "SQL", "JavaScript", "HTML", "CSS"] },
  { label: "Machine learning", items: ["Scikit-learn", "Regression", "Classification", "Feature engineering", "Model evaluation"] },
  { label: "Data & libraries", items: ["Pandas", "NumPy", "Matplotlib", "MySQL", "Firebase"] },
  { label: "Tools & concepts", items: ["Git", "GitHub", "Jupyter", "VS Code", "Computer vision", "IoT", "Statistics", "AI"] },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4.25 10h11.5m-4.5-4.5 4.5 4.5-4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.15c-3.22.7-3.9-1.37-3.9-1.37-.53-1.34-1.29-1.69-1.29-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.28-5.27-5.690 0-1.26.44-2.29 1.17-3.1-.12-.29-.51-1.47.11-3.06 0 0 .96-.31 3.13 1.18a10.9 10.9 0 0 1 5.7 0c2.17-1.49 3.13-1.18 3.13-1.18.62 1.59.23 2.77.11 3.06.73.81 1.17 1.84 1.17 3.1 0 4.42-2.71 5.39-5.29 5.68.42.36.79 1.07.79 2.16v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M5.2 7.9H1.6V22h3.6V7.9ZM3.4 2A2.1 2.1 0 1 0 3.4 6.2 2.1 2.1 0 0 0 3.4 2ZM22.4 13.8c0-4.2-2.2-6.2-5.2-6.2-2.4 0-3.5 1.3-4.1 2.2V7.9H9.5V22h3.6v-7c0-1.9.4-3.7 2.7-3.7 2.3 0 2.3 2.1 2.3 3.8V22h3.6l.7-8.2Z" />
    </svg>
  );
}

function ProjectArtwork({ variant }: { variant: string }) {
  if (variant === "agents") {
    return (
      <div className="artwork artwork-agents" aria-hidden="true">
        <div className="agent-orbit orbit-one" />
        <div className="agent-orbit orbit-two" />
        <div className="agent-core">AI</div>
        <span className="agent-node node-health">+</span>
        <span className="agent-node node-learn">✳</span>
        <span className="agent-node node-earth">◎</span>
        <span className="artwork-caption">ONE GOAL. MANY AGENTS.</span>
      </div>
    );
  }

  if (variant === "finger") {
    return (
      <div className="artwork artwork-finger" aria-hidden="true">
        <div className="fingerprint">
          <span /><span /><span /><span /><span /><span /><span />
        </div>
        <div className="scan-line" />
        <span className="finger-label">FINGERPRINT SENSOR</span>
        <span className="finger-time">TIMESTAMPED ENTRY</span>
        <span className="finger-check">✓</span>
      </div>
    );
  }

  return (
    <div className="artwork artwork-climate" aria-hidden="true">
      <div className="climate-sun" />
      <div className="climate-stat"><span>SMART OFFICE</span><strong>Climate</strong><small>Simulated sensor view</small></div>
      <div className="climate-chart">
        {[35, 54, 43, 69, 50, 79, 63, 91, 73, 100, 79, 88].map((height, index) => (
          <i key={index} style={{ height: `${height}%` }} />
        ))}
      </div>
      <span className="climate-foot">ENERGY USE <b>MONITORING</b></span>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <BrandIntro />
      <SiteMotion />
      <SiteNavigation />

      {/* HERO */}
      <section className="hero cinematic-hero section-wrap" id="home">
        <div className="hero-identity">
          <p className="hero-eyebrow">HELLO, I&apos;M</p>
          <h1>TAUFIK ALI</h1>
          <p className="hero-tagline">
            Turning Data Into<br />
            <span>Intelligence.</span>
          </p>
          <p className="hero-location">PUNE, INDIA</p>
          <div className="hero-socials">
            <a href="https://github.com/Taufik7860" target="_blank" rel="noreferrer" aria-label="Taufik Ali on GitHub">
              <span className="social-logo"><GitHubIcon /></span>
              <span>GitHub</span>
              <ArrowUpRight aria-hidden="true" size={12} />
            </a>
            <a href="https://www.linkedin.com/in/taufikali/" target="_blank" rel="noreferrer" aria-label="Taufik Ali on LinkedIn">
              <span className="social-logo"><LinkedInIcon /></span>
              <span>LinkedIn</span>
              <ArrowUpRight aria-hidden="true" size={12} />
            </a>
          </div>
        </div>

        <HeroVisual />

        <aside className="hero-domain" aria-label="Professional domain">
          <p className="hero-eyebrow">EXPLORING</p>
          <h2>DATA SCIENCE<br />&amp; ARTIFICIAL<br /><span>INTELLIGENCE</span></h2>
          <ul className="domain-specializations">
            <li>Machine Learning</li>
            <li>Deep Learning</li>
            <li>Computer Vision</li>
          </ul>
          <a className="resume-link" href="/resume.pdf" download="Taufik-Ali-Resume.pdf">
            DOWNLOAD RESUME <ArrowDown aria-hidden="true" size={15} />
          </a>
        </aside>

        <a className="scroll-cue" href="#about"><ArrowDown aria-hidden="true" size={14} /> SCROLL TO EXPLORE</a>
      </section>

      {/* ABOUT */}
      <section className="intro-band reveal" id="about">
        <div className="section-wrap intro-inner">
          <div className="intro-content">
            <SectionHeading
              number="01"
              title="Curiosity drives innovation."
              subtitle="A little about me"
            />
            <div className="intro-text">
              <p>
                I&apos;m a B.Tech Electronics and Telecommunication Engineering student at the International Institute of Information Technology, Pune, passionate about data science, machine learning, and artificial intelligence.
              </p>
              <p>
                I enjoy analyzing complex datasets, developing predictive models, experimenting with AI systems, and building technology-driven solutions to meaningful problems.
              </p>
              <a className="underlined-link" href="https://www.linkedin.com/in/taufikali/" target="_blank" rel="noreferrer">Connect on LinkedIn <span>↗</span></a>
            </div>
          </div>
          <div className="capability-grid">
            {capabilities.map((item) => (
              <article className="capability" key={item.index}>
                <span className="capability-index">{item.index}</span>
                <h3>{item.name}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WORK */}
      <section className="work-section section-wrap reveal" id="work">
        <SectionHeading
          number="02"
          title="Selected work."
          subtitle="A few ideas brought to life with data, code, and curiosity."
        />
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectTilt className={`project-card project-${project.visual}`} key={project.number}>
              <ProjectArtwork variant={project.visual} />
              <div className="project-info">
                <div className="project-kicker"><span>{project.category}</span><span>{project.number} / 03</span></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <p className="project-details">{project.details}</p>
                <div className="tag-row">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                <div className="project-links">
                  <a href={project.repositoryUrl} target="_blank" rel="noreferrer">
                    View repository <ArrowIcon />
                  </a>
                  {project.demoUrl && (
                    <a href={project.demoUrl} target="_blank" rel="noreferrer">
                      Live demo <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </ProjectTilt>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section className="skills-section reveal" id="skills">
        <div className="section-wrap skills-inner">
          <div className="skills-left">
            <SectionHeading
              number="03"
              title="Good questions. Useful tools."
              subtitle="The tools I use to turn a blank notebook into something real."
            />
          </div>

          <div className="skills-right">
            <div className="skills-ticker-strip">
              <SkillsTicker />
            </div>

            <div className="skill-groups">
              <div className="skill-map-header">
                <span>STACK MAP</span>
                <span>04 CORE SYSTEMS</span>
              </div>
              <div className="skill-visual">
                <div className="skill-core" aria-hidden="true">
                  <span>AI</span>
                  <small>ML</small>
                </div>
                {toolGroups.map((group, index) => (
                  <article className={`skill-group skill-group-${index + 1}`} key={group.label}>
                    <div className="skill-group-top">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <i aria-hidden="true" />
                    </div>
                    <h3>{group.label}</h3>
                    <div className="tag-row">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="journey-section section-wrap reveal" id="journey">
        <SectionHeading
          number="04"
          title="Learning by doing."
          subtitle="Building experience one interesting problem at a time."
        />
        <div className="journey-grid">
          <div className="experience-list">
            <h3 className="column-heading">EXPERIENCE</h3>
            <article className="timeline-item">
              <span className="timeline-dot" />
              <div className="timeline-top"><span>JAN 2026 — FEB 2026</span><span className="timeline-type">INTERNSHIP</span></div>
              <h4>Data Science Intern</h4>
              <p className="timeline-place">Codveda Technologies</p>
              <p>Worked through practical data science tasks spanning preprocessing, exploratory analysis, regression, classification, and NLP. Used Python, Pandas, NumPy, and Scikit-learn to interpret datasets, build predictive models, and evaluate results—strengthening analytical, statistical, and problem-solving skills along the way.</p>
            </article>
            <article className="timeline-item">
              <span className="timeline-dot" />
              <div className="timeline-top"><span>12/2025 – 01/2026</span><span className="timeline-type">CAMPUS ROLE</span></div>
              <h4>Campus Delegate</h4>
              <p className="timeline-place">Internoasis</p>
              <p>Connecting students with internship and placement opportunities, coordinating with student groups and HR teams, and encouraging participation in training programs. The role also develops leadership, communication, and networking skills.</p>
            </article>
          </div>
          <div className="education-list">
            <h3 className="column-heading">EDUCATION</h3>
            <article className="education-card">
              <span className="education-years">2024 — 2028</span>
              <h4>Bachelor of Technology</h4>
              <p>Electronics &amp; Telecommunication Engineering</p>
              <div className="education-rule" />
              <strong>International Institute of Information Technology (I2IT)</strong>
              <span className="education-university">Savitribai Phule Pune University · Pune</span>
              <div className="education-mark">E&amp;TC<span> / 01</span></div>
            </article>
          </div>
        </div>
      </section>

      {/* RECOGNITION */}
      <section className="recognition-section reveal" id="milestones">
        <div className="section-wrap recognition-inner">
          <div className="recognition-title">
            <SectionHeading
              number="05"
              title="Learn. Build. Repeat."
              subtitle="A few milestones that keep me curious and moving forward."
            />
          </div>
          <div className="recognition-content">
            <p className="recognition-overline">02 × HACKATHON RECOGNITION</p>
            <article className="recognition-item">
  <span className="recognition-icon">01</span>
  <div>
    <h3>3rd Place · Smart Kopargaon Hackathon</h3>
    <p>Sanjivani University · 2026</p>
  </div>
</article>
<article className="recognition-item">
  <span className="recognition-icon">02</span>
  <div>
    <h3>Consolation Prize · Engineers&apos; Day &amp; National Concrete Day</h3>
    <p>Anantrao Pawar College of Engineering &amp; Research, Pune · 2026</p>
  </div>
</article>

<AchievementMarquee />
          </div>
        </div>

        <div className="section-wrap certificates">
          <div className="certificates-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> LEARNING IN PUBLIC</p>
            <h3>Certifications <span>↘</span></h3>
          </div>

<div className="certificate-grid">
  {certifications.map((certificate, index) => {
    const number = String(index + 1).padStart(2, "0");
    const content = (
      <>
        <span>{number} / CERTIFICATE</span>
        <h4>{certificate.title}</h4>
        <span className="certificate-seal" aria-hidden="true">
          <BadgeCheck size={18} strokeWidth={2} />
        </span>
        {certificate.url && (
          <span className="certificate-link">View certificate ↗</span>
        )}
        {renderLogo(certificate.logo)}
      </>
    );

    return certificate.url ? (
      <a
        key={certificate.title}
        className="certificate-card certificate-card-link"
        href={certificate.url}
        target="_blank"
        rel="noreferrer"
      >
        {content}
      </a>
    ) : (
      <article key={certificate.title} className="certificate-card">
        {content}
      </article>
    );
  })}

  <a
    className="certificate-card certificate-score certificate-card-link"
    href={nptelCertificate.url || undefined}
    target={nptelCertificate.url ? "_blank" : undefined}
    rel={nptelCertificate.url ? "noreferrer" : undefined}
  >
    <span>{String(certifications.length + 1).padStart(2, "0")} / CERTIFICATE · NPTEL</span>
    <h4>{nptelCertificate.title}</h4>
    <span className="certificate-seal" aria-hidden="true">
      <BadgeCheck size={18} strokeWidth={2} />
    </span>
    <strong>75%</strong>
    {nptelCertificate.url && (
      <span className="certificate-link">View certificate ↗</span>
    )}
    {renderLogo(nptelCertificate.logo)}
  </a>
</div>
          <CredlyBadges />

          <p className="certificate-note">Credential links and certificate images can be added when available.</p>
        </div>
      </section>

      {/* CONTACT */}
      <footer className="contact-section" id="contact">
        <div className="section-wrap contact-inner">
          <div className="contact-grid">
            <div className="contact-copy">
              <SectionHeading
                number="06"
                title="Let's build something intelligent."
                subtitle="Have an idea, collaboration opportunity, or an exciting problem to solve? I'd love to connect."
              />
              <div className="contact-links">
  <a className="cl-card cl-email" href="mailto:taufikali7867@gmail.com">
    <span className="cl-tile" aria-hidden="true"><Mail size={18} strokeWidth={1.8} /></span>
    <span className="cl-body">
      <small>EMAIL</small>
      <strong>taufikali7867@gmail.com</strong>
    </span>
    <span className="cl-arrow" aria-hidden="true"><ArrowUpRight size={16} strokeWidth={2} /></span>
  </a>

  <a className="cl-card cl-linkedin" href="https://www.linkedin.com/in/taufikali/" target="_blank" rel="noreferrer">
    <span className="cl-tile" aria-hidden="true"><LinkedInIcon /></span>
    <span className="cl-body">
      <small>NETWORK</small>
      <strong>LinkedIn</strong>
    </span>
    <span className="cl-arrow" aria-hidden="true"><ArrowUpRight size={16} strokeWidth={2} /></span>
  </a>

  <a className="cl-card cl-github" href="https://github.com/Taufik7860" target="_blank" rel="noreferrer">
    <span className="cl-tile" aria-hidden="true"><GitHubIcon /></span>
    <span className="cl-body">
      <small>CODE</small>
      <strong>GitHub</strong>
    </span>
    <span className="cl-arrow" aria-hidden="true"><ArrowUpRight size={16} strokeWidth={2} /></span>
  </a>
</div>
            </div>
            <ContactForm />
          </div>
          <div className="footer-line">
            <a className="brand-link footer-mark" href="#home" aria-label="Taufik Ali home">
              <BrandLogo />
            </a>
            <span>LEARNING · EXPERIMENTING · BUILDING INTELLIGENCE · © 2026</span>
            <div className="social-icons" aria-label="Social links">
              <a href="https://github.com/Taufik7860" target="_blank" rel="noreferrer" aria-label="Taufik Ali on GitHub">
                <GitHubIcon />
              </a>
              <a href="https://www.linkedin.com/in/taufikali/" target="_blank" rel="noreferrer" aria-label="Taufik Ali on LinkedIn">
                <LinkedInIcon />
              </a>
              <a href="mailto:taufikali7867@gmail.com" aria-label="Email Taufik Ali">
                <Mail aria-hidden="true" />
              </a>
            </div>
            <a href="#home">BACK TO TOP ↑</a>
          </div>
        </div>
      </footer>
    </main>
  );
}