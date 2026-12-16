import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  Code2,
  ExternalLink,
  Github,
  Globe2,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MoveUpRight,
  Phone,
  X,
} from "lucide-react";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Selected work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { label: "GitHub", href: "https://github.com/BoiMycoo", icon: Github },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/olawale-olagoke-597773346/",
    icon: Linkedin,
  },
  { label: "X", href: "https://x.com/BoiMycoo", icon: MoveUpRight },
];

const skills = [
  { category: "Languages", items: "JavaScript (ES6+), TypeScript (TSX), HTML5, CSS3, SCSS" },
  { category: "Frameworks", items: "React.js, Next.js, Tailwind CSS, Bootstrap" },
  { category: "Tools", items: "Git, GitHub, Vite, VS Code" },
  { category: "Technology & data", items: "PocketBase, Appwrite Cloud, Firebase (Firestore, Auth)" },
  { category: "Cloud hosting", items: "Vercel, Netlify" },
];

const experience = [
  {
    role: "Frontend Developer",
    company: "DOTS Enterprises",
    date: "Jan 2026 — Present",
    location: "Oyo State, Nigeria",
    highlights: [
      <>Collaborate with a joint frontend team on the <strong>DOTS Loan Admin Dashboard</strong>, using React.js and SCSS to build modular views, loan record tables, and dynamic status filters.</>,
      <>Independently develop and deploy the public <strong>DOTS Loan Landing Page</strong> and corporate web portals, with a focus on responsive UX, SEO, and fast load times.</>,
      <>Configure Git version-control pipelines and automated build workflows with Vite, deploying on Vercel and Netlify.</>,
    ],
  },
  {
    role: "Web Developer & Systems Lead",
    company: "StorePro & Retail Solutions",
    date: "Jun 2025 — Present",
    location: "Oyo State, Nigeria",
    highlights: [
      <>Engineer <strong>StorePro</strong>, a retail inventory and point-of-sale web application, with React.js and TypeScript to track stock levels, transactions, and daily profit margins.</>,
      <>Manage database migrations, transitioning legacy Firestore instances to PocketBase and Appwrite Cloud.</>,
      <>Implement strict type safety, real-time data synchronization, and role-based client controls for operational data.</>,
    ],
  },
  {
    role: "Web Instructor & Technical Intern",
    company: "JAARC (SWES)",
    date: "Apr 2026 — Jun 2026",
    location: "Ogbomoso, Oyo State",
    highlights: [
      <>Delivered hands-on training in HTML5, CSS3, and modern JavaScript, emphasizing responsive UI and semantic standards.</>,
      <>Mentored students on team Git/GitHub workflows while maintaining internal web and digital assets.</>,
    ],
  },
];

const projects = [
  {
    number: "01",
    name: "DOTS Loan Admin Dashboard",
    type: "FRONTEND DEVELOPER · JOINT TEAM",
    focus: "Loan operations dashboard",
    description: "Built reusable admin views, searchable loan tables, dynamic status filters, and confirmation dialogs with custom SCSS layouts.",
    outcome: "Delivers clearer loan-record review and status tracking workflows for the internal team.",
    stack: "React.js · SCSS · JavaScript (ES6+) · Vite",
    href: null,
  },
  {
    number: "02",
    name: "StorePro",
    type: "WEB DEVELOPER & SYSTEMS LEAD",
    focus: "Retail inventory & point of sale",
    description: "Developing an application to track inventory, transactions, and daily profit margins, with cloud-backed data and role-based controls.",
    outcome: "Combines stock and sales tracking with real-time synchronization and managed data migrations.",
    stack: "React.js · TypeScript · PocketBase · Appwrite Cloud",
    href: null,
  },
  {
    number: "03",
    name: "Online Raffle Draw",
    type: "FRONTEND DEVELOPER · JOINT PROJECT",
    focus: "Raffle registration & ticket tracking",
    description: "Co-developed registration, participant ticket tracking, and verification flows for an online raffle application.",
    outcome: "Keeps ticket and verification data synchronized in real time with Firebase Firestore.",
    stack: "Next.js · TypeScript · Tailwind CSS · Firebase",
    href: null,
  },
  {
    number: "04",
    name: "DOTS Loan Landing Page",
    type: "FRONTEND DEVELOPER · INDEPENDENT",
    focus: "Public landing page & corporate portals",
    description: "Designed and developed public-facing pages with responsive layouts, SEO, and performance in mind.",
    outcome: "Live public website and corporate web pages for DOTS Loan.",
    stack: "Next.js · Tailwind CSS · TypeScript",
    href: "https://dots-webapp-production.up.railway.app/",
  },
  {
    number: "05",
    name: "Naija Lumia",
    type: "LIVE WEBSITE · DIGITAL MEDIA & TECHNOLOGY",
    focus: "Media, technology & services",
    description: "Developed a media and technology platform with service portfolios and rich media.",
    outcome: "Responsive public website with a focus on mobile performance.",
    stack: "HTML5 · CSS3 · Tailwind CSS · JavaScript (ES6+)",
    href: "https://naijalumia.com/",
  },
  {
    number: "06",
    name: "The Netpod",
    type: "LIVE WEBSITE · WORDPRESS",
    focus: "Digital news publication",
    description: "Built a WordPress news destination for discovering daily updates.",
    outcome: "A published news website available to readers online.",
    stack: "WordPress",
    href: "https://thenetpod.com",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>(".reveal");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries, currentObserver) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              currentObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -35px 0px" },
      );

      revealItems.forEach((item) => observer.observe(item));
      return () => observer.disconnect();
    }
  }, []);

  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
        progressRef.current?.style.setProperty("transform", `scaleX(${progress})`);
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setFormMessage("Please complete each field before sending.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
    window.location.href = `mailto:theolawaleolagoke@gmail.com?subject=${subject}&body=${body}`;
    setFormMessage("Your email app is opening with your message.");
    event.currentTarget.reset();
  }

  return (
    <div className="min-h-screen overflow-hidden bg-ink text-white">
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Olawale Olagoke, home">
          <span className="brand-mark">O<span>.</span></span>
          <span className="brand-name">Olawale Olagoke</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={`navigation ${menuOpen ? "navigation-open" : ""}`} aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-copy hero-enter">
            <p className="eyebrow"><span className="status-dot" /> AVAILABLE FOR SELECT PROJECTS</p>
            <h1>
              Building web apps
              <br />
              &amp; admin tools with <span>care.</span>
            </h1>
            <div className="hero-bottom">
              <p className="hero-description">
                I&apos;m Olawale — a frontend developer creating responsive web apps, dashboards, and useful digital experiences.
              </p>
              <a className="round-link" href="#work" aria-label="Explore selected work">
                <ArrowDown size={19} />
              </a>
            </div>
            <div className="hero-actions">
              <a className="hero-action-primary" href="#work">Explore my work <ArrowUpRight size={16} /></a>
              <a className="hero-action-secondary" href="#contact">Contact me <ArrowRight size={16} /></a>
            </div>
            <div className="hero-meta">
              <span><MapPin size={14} /> Ogbomoso, Nigeria</span>
              <span className="meta-divider" />
              <span>Web developer &amp; WordPress builder</span>
            </div>
          </div>
          <div className="hero-visual hero-enter hero-enter-delayed">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="portrait-frame">
              <img src={`${import.meta.env.BASE_URL}asset/DSC_4357.jpg`} alt="Olawale Olagoke" />
            </div>
            <div className="hero-sticker">
              <Asterisk size={19} />
              <span>DESIGN<br />&amp; BUILD</span>
            </div>
            <div className="hero-caption">
              <span>01 / 06</span>
              <span>MAKING THE INTERNET A LITTLE BETTER</span>
            </div>
          </div>
          <div className="hero-index" aria-hidden="true">PORTFOLIO — {new Date().getFullYear()}</div>
        </section>

        <section className="intro section-shell" id="about">
          <div className="section-kicker reveal"><span>01</span><span>THE PERSON BEHIND THE PIXELS</span></div>
          <div className="intro-content reveal">
            <h2>
              Good websites should feel <span>effortless.</span> Getting there takes care.
            </h2>
            <div className="intro-detail">
              <p>
                I&apos;m Olawale Olagoke, a frontend and web developer focused on responsive, scalable applications.
                I work with React, Next.js, TypeScript, and modern styling tools, connecting polished interfaces to
                services like Firebase, PocketBase, and Appwrite Cloud.
              </p>
              <p>
                I care about the full development lifecycle: translating requirements into modular, accessible
                interfaces, then making sure they perform well across browsers and devices.
              </p>
              <a className="text-link" href="#contact">A little more about working together <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <div className="skills-row">
            <div className="skills-label"><Code2 size={16} /><span>SKILLS &amp; TOOLKIT</span></div>
            <div className="skills-list">
              {skills.map((skill) => (
                <div className="skill-group reveal" key={skill.category}>
                  <h3>{skill.category}</h3>
                  <p>{skill.items}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="experience-section section-shell" id="experience">
          <div className="section-kicker reveal"><span>02</span><span>WHERE I&apos;VE PUT THE WORK IN</span></div>
          <div className="work-heading experience-heading reveal">
            <h2>Experience <span>&amp; impact</span></h2>
            <p>Building useful products, strengthening teams, and sharing what I know.</p>
          </div>
          <div className="experience-list">
            {experience.map((position) => (
              <article className="experience-item reveal" key={position.company}>
                <div className="experience-company">
                  <h3>{position.company}</h3>
                  <p>{position.role}</p>
                </div>
                <div className="experience-details">
                  <div className="experience-meta"><span>{position.date}</span><span>{position.location}</span></div>
                  <ul>
                    {position.highlights.map((highlight, index) => <li key={index}>{highlight}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="section-shell">
            <div className="section-kicker reveal"><span>03</span><span>A FEW THINGS I&apos;VE MADE</span></div>
            <div className="work-heading reveal">
              <h2>Selected <span>work</span></h2>
              <p>Selected product work and live websites—what each project focused on, what I built, and the result.</p>
            </div>
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card reveal" key={project.number}>
                  <div className="project-info">
                    <span className="project-number">{project.number}</span>
                    <div className="project-copy">
                      <p className="project-type">{project.type}</p>
                      <h3>{project.name}</h3>
                      <p className="project-focus">{project.focus}</p>
                      <p className="project-description">{project.description}</p>
                      <p className="project-outcome"><span>DELIVERED</span>{project.outcome}</p>
                      <p className="project-stack">{project.stack}</p>
                    </div>
                    {project.href ? (
                      <a
                        className="project-link"
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Visit ${project.name} (opens in a new tab)`}
                      >
                        <ExternalLink size={17} />
                      </a>
                    ) : (
                      <span className="private-project" aria-label="Private project">PRIVATE</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
            <div className="work-footnote reveal"><span>MORE GOOD THINGS ARE IN THE WORKS</span><ArrowDownRight size={17} /></div>
          </div>
        </section>

        <section className="contact-section section-shell" id="contact">
          <div className="section-kicker reveal"><span>04</span><span>HAVE A GOOD ONE IN MIND?</span></div>
          <div className="contact-layout reveal">
            <div className="contact-copy">
              <h2>Let&apos;s make<br />something <span>matter.</span></h2>
              <p>Have a project, collaboration, or just want to say hello? My inbox is open.</p>
              <a className="email-link" href="mailto:theolawaleolagoke@gmail.com">
                <Mail size={17} /> theolawaleolagoke@gmail.com <ArrowUpRight size={16} />
              </a>
              <div className="contact-details">
                <span><MapPin size={15} /> Ogbomoso, Nigeria</span>
                <a href="tel:+2347039929737"><Phone size={15} /> +234 703 992 9737</a>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <label>
                <span>Your name</span>
                <input name="name" type="text" placeholder="How should I address you?" autoComplete="name" required />
              </label>
              <label>
                <span>Email address</span>
                <input name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
              </label>
              <label>
                <span>A little about your project</span>
                <textarea name="message" rows={4} placeholder="Tell me what you're thinking..." required />
              </label>
              <button className="submit-button" type="submit">Start a conversation <ArrowRight size={17} /></button>
              <p className="form-message" aria-live="polite">{formMessage}</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top section-shell reveal">
          <a className="brand" href="#home" aria-label="Back to top">
            <span className="brand-mark">O<span>.</span></span>
            <span className="brand-name">Olawale Olagoke</span>
          </a>
          <p>Thoughtful websites.<br />Good people. Better internet.</p>
          <div className="footer-socials">
            {socials.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`${label} (opens in a new tab)`}>
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
        <div className="footer-bottom section-shell">
          <span>© {new Date().getFullYear()} Olawale Olagoke</span>
          <a href="#home"><Globe2 size={14} /> MADE ON EARTH, FOR THE WEB</a>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
