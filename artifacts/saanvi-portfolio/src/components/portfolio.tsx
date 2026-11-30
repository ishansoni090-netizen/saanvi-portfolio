import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Download,
  ExternalLink,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import {
  achievements,
  certificates,
  education,
  navItems,
  peopleSkills,
  programmingSkills,
  experienceImage,
  profileImage,
  projectImage,
  workshops,
} from '@/data/portfolio';

type PlaceholderProps = {
  path: string;
  label: string;
  className?: string;
  image?: string;
};

export function ImagePlaceholder({ path, label, className = '', image }: PlaceholderProps) {
  const [imageFailed, setImageFailed] = useState(false);

  if (image && !imageFailed) {
    return (
      <div className={`image-placeholder image-filled ${className}`} role="img" aria-label={label} data-testid={`image-${label.toLowerCase().replaceAll(' ', '-')}`}>
        <img src={image} alt={label} loading="lazy" onError={() => setImageFailed(true)} />
        <span className="image-caption">{label}</span>
      </div>
    );
  }

  return (
    <div className={`image-placeholder ${className}`} role="img" aria-label={`${label} placeholder: ${path}`} data-testid={`placeholder-${label.toLowerCase().replaceAll(' ', '-')}`}>
      <span className="placeholder-label">Replaceable image</span>
      <span className="placeholder-path">{path}</span>
    </div>
  );
}

type Certificate = (typeof certificates)[number];

export function CertificateCard({ certificate, onOpen }: { certificate: Certificate; onOpen: (certificate: Certificate) => void }) {
  return (
    <button className="certificate-card" onClick={() => onOpen(certificate)} data-testid={`button-certificate-${certificate.title.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-')}`}>
      <span className="certificate-type">Certificate / credential</span>
      <ImagePlaceholder path={certificate.path} image={certificate.image} label={certificate.title} className="certificate-thumb" />
      <h3>{certificate.title}</h3>
      <span className="certificate-date">{certificate.date}</span>
    </button>
  );
}

function PlaceholderModal({ certificate, onClose }: { certificate: Certificate; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="certificate-modal-title">
        <button ref={closeRef} className="modal-close" onClick={onClose} aria-label="Close certificate preview" data-testid="button-close-certificate">
          <X size={17} />
        </button>
        <ImagePlaceholder path={certificate.path} image={certificate.image} label={certificate.title} className="modal-visual" />
        <p className="section-kicker">Replace when ready</p>
        <h2 id="certificate-modal-title">{certificate.title}</h2>
        <p>{certificate.date} · Certificate image evidence from the uploaded portfolio materials.</p>
      </div>
    </div>
  );
}

export function SectionHeading({ kicker, title, accent, description }: { kicker: string; title: string; accent?: string; description?: string }) {
  return (
    <div className="section-heading">
      <div>
        <p className="section-kicker">{kicker}</p>
        <h2>{title} {accent && <span>{accent}</span>}</h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <header className="site-header">
      <div className="nav-inner">
        <a href="#home" className="brand-mark" onClick={closeMenu} data-testid="link-home">
          <img className="brand-symbol brand-avatar" src={profileImage} alt="Saanvi Singh profile photo" />
          <span className="brand-type">Saanvi Singh</span>
        </a>
        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.slice(0, 5).map(([id, label]) => <a href={`#${id}`} key={id} data-testid={`link-nav-${id}`}>{label}</a>)}
          <a href="/Saanvi-Singh-CV.pdf" download className="nav-cv" data-testid="link-download-cv"><Download size={14} /> CV</a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? 'Close menu' : 'Open menu'} data-testid="button-mobile-menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <nav id="mobile-navigation" className={`mobile-nav ${menuOpen ? 'open' : ''}`} aria-label="Mobile navigation">
        {navItems.map(([id, label]) => <a href={`#${id}`} onClick={closeMenu} key={id} data-testid={`link-mobile-nav-${id}`}>{label}</a>)}
        <a href="/Saanvi-Singh-CV.pdf" download onClick={closeMenu} data-testid="link-mobile-download-cv"><Download size={14} /> Download CV</a>
      </nav>
    </header>
  );
}

export function PortfolioSections() {
  const [openCertificate, setOpenCertificate] = useState<Certificate | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>('.reveal-on-scroll');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <>
      <section className="hero" id="home">
        <div className="section-inner hero-grid">
          <div className="reveal">
            <p className="eyebrow">Biotechnology · Technology · Community</p>
            <h1>Saanvi<br /><em>Singh</em></h1>
            <p className="hero-intro">A B.Tech Biotechnology student exploring the meeting point of biological systems, embedded technology, and meaningful community work.</p>
            <div className="hero-actions">
              <a className="button-primary" href="#projects" data-testid="link-view-projects">View project <ArrowUpRight size={16} /></a>
              <a className="button-secondary" href="#contact" data-testid="link-start-conversation">Start a conversation <ChevronRight size={15} /></a>
            </div>
          </div>
          <div className="hero-about reveal delay-1" aria-label="About Saanvi Singh">
            <p className="hero-about-kicker">About me</p>
            <p className="hero-about-copy">I am Saanvi Singh, a Biotechnology student at Lovely Professional University, Punjab, India.</p>
            <div className="hero-about-line" />
            <p className="hero-about-detail">My work moves between code, instrumentation, and community engagement.</p>
          </div>
          <aside className="hero-side reveal delay-2" aria-label="Profile and current focus">
            <figure className="hero-profile-frame">
              <img className="hero-profile-image" src={profileImage} alt="Saanvi Singh profile portrait" />
              <figcaption className="hero-profile-caption">Saanvi Singh · B.Tech Biotechnology</figcaption>
            </figure>
            <div className="hero-note" aria-label="Current focus">
              <h2>Learning by building.</h2>
              <p>From a real-time heartbeat monitoring system to community health awareness, each experience is a chance to understand the work more closely.</p>
              <div className="hero-note-line" />
              <div className="hero-note-meta"><span>LPU / PUNJAB</span><span>2025—</span></div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section reveal-on-scroll" id="about">
        <div className="section-inner">
          <SectionHeading kicker="01 / about" title="A curious mind," accent="grounded." description="A student profile shaped by technical practice, academic curiosity, and showing up for people." />
          <div className="about-grid">
            <div className="about-copy">
              <p>I am Saanvi Singh, a Biotechnology student at Lovely Professional University, Punjab, India.</p>
              <p>My work so far has moved between code, instrumentation, and community engagement. I enjoy understanding how a system works, testing it carefully, and contributing to the team around it.</p>
              <p>Currently pursuing a Bachelor of Technology in Biotechnology since August 2025, I bring a practical, collaborative approach to every new learning opportunity.</p>
            </div>
            <ul className="fact-list" data-testid="list-profile-facts">
              <li><span>Based in</span><span>Mainpuri, Uttar Pradesh</span></li>
              <li><span>Institution</span><span>Lovely Professional University</span></li>
              <li><span>Current CGPA</span><span>7.00</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-tint reveal-on-scroll" id="skills">
        <div className="section-inner">
          <SectionHeading kicker="02 / toolkit" title="Tools for the" accent="next question." description="A working toolkit spanning programming fundamentals, web basics, office tools, and people-first execution." />
          <div className="skill-grid">
            <div className="skill-panel">
              <h3>Technical skills</h3>
              <div className="skill-tags">{programmingSkills.map((skill) => <span className="skill-tag" key={skill} data-testid={`skill-${skill.toLowerCase().replaceAll(' ', '-')}`}>{skill}</span>)}</div>
            </div>
            <div className="skill-panel">
              <h3>Ways of working</h3>
              <div className="skill-tags">{peopleSkills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section reveal-on-scroll" id="experience">
        <div className="section-inner">
          <SectionHeading kicker="03 / experience" title="Work with" accent="purpose." description="Community Development Project · Mata Kalyan Vikalang Shikshan Sansthan" />
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-dot" />
              <div className="timeline-content">
                <div className="timeline-meta"><span>Community engagement</span><span>40 hours</span></div>
                <h3>Community Development Project</h3>
                <h4>Mata Kalyan Vikalang Shikshan Sansthan</h4>
                <p>Conducted 40 hours of community engagement promoting maternal and child health awareness and supporting youth leadership and skill-development.</p>
                <ul className="bullet-list">
                  <li>Assisted health-awareness campaigns and beneficiary interactions.</li>
                  <li>Supported basic medical-aid activities.</li>
                  <li>Contributed to youth-focused teamwork and leadership programs.</li>
                </ul>
                <ImagePlaceholder path={experienceImage} image={experienceImage} label="Community development project" className="experience-image" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tint reveal-on-scroll" id="projects">
        <div className="section-inner">
          <SectionHeading kicker="04 / selected project" title="One project," accent="close-up." description="A hands-on exploration of embedded systems and biomedical instrumentation in healthcare monitoring." />
          <article className="project-feature" data-testid="card-heartbeat-project">
            <div className="project-visual">
              <div className="project-visual-label">Signal / live readout</div>
              <ImagePlaceholder path={projectImage} image={projectImage} label="Heartbeat monitoring project" className="project-art-placeholder" />
            </div>
            <div className="project-body">
              <p className="section-kicker">November 2025 · Arduino build</p>
              <h3>Arduino-Based Heartbeat Monitoring Project</h3>
              <p>Designed and developed a real-time heartbeat monitoring system using Arduino Uno and a heartbeat sensor. Integrated sensor modules to acquire and process heart rate data, programmed in Arduino IDE using Embedded C, and tested and validated readings.</p>
              <div className="tags">{['Arduino Uno', 'Heartbeat Sensor', 'Arduino IDE', 'Embedded C', 'Biomedical Instrumentation'].map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
              <div className="project-footer"><span>Embedded systems / healthcare monitoring</span><span>01 project</span></div>
            </div>
          </article>
        </div>
      </section>

      <section className="section reveal-on-scroll" id="certifications">
        <div className="section-inner">
          <SectionHeading kicker="05 / credentials" title="Learning, in" accent="progress." description="Certificate areas are intentionally replaceable: click any card to preview its image slot." />
          <div className="certificate-grid" data-testid="grid-certificates">
            {certificates.map((certificate) => <CertificateCard key={certificate.title} certificate={certificate} onOpen={setOpenCertificate} />)}
          </div>
        </div>
      </section>

      <section className="section section-tint reveal-on-scroll" id="achievements">
        <div className="section-inner">
          <SectionHeading kicker="06 / achievements" title="Proud of the" accent="whole record." description="Academic, sporting, and creative moments that reflect persistence beyond a single classroom." />
          <div className="achievement-grid">
            {achievements.map((item, index) => (
              <article className={`achievement-card ${index === 0 ? 'featured' : ''}`} key={item.title} data-testid={`card-achievement-${index}`}>
                <div className="achievement-number">0{index + 1} / RESULT</div>
                <ImagePlaceholder path={item.path} image={item.image} label={item.title} className="achievement-placeholder" />
                <div>
                  <h3>{item.detail}<br />{item.title}</h3>
                  <p>{item.place}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section reveal-on-scroll" id="workshops">
        <div className="section-inner">
          <SectionHeading kicker="07 / event experience" title="In the room," accent="with others." description="Event experience, separate from certifications: coordination, participation, and making shared work move." />
          <div className="workshop-list" data-testid="list-workshops">
            {workshops.map((item, index) => (
              <article className="workshop-row" key={item.title} data-testid={`row-workshop-${index}`}>
                <div className="workshop-index">0{index + 1}</div>
                <div><h3>{item.title}</h3><p>{item.detail}</p></div>
                <div className="workshop-note">
                  {item.video ? (
                    <div className="research-video" data-testid="video-research-sem">
                      <video controls playsInline preload="metadata" poster={item.videoPoster} aria-label={`Research footage: ${item.title}`}>
                        <source src={item.video} type="video/mp4" />
                        Your browser does not support the research video.
                      </video>
                      <span className="video-caption">Research footage · SEM imaging</span>
                    </div>
                  ) : (
                    <ImagePlaceholder
                      path={item.path}
                      image={item.image}
                      label={item.title}
                      className={item.title.includes('Bio Innovate') ? 'bioinnovate-image' : ''}
                    />
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint reveal-on-scroll" id="education">
        <div className="section-inner">
          <SectionHeading kicker="08 / education" title="The long" accent="foundation." description="An academic path that keeps the fundamentals visible while new interests take shape." />
          <div className="education-grid">
            {education.map((item) => (
              <article className={`education-item ${item.current ? 'current' : ''}`} key={item.school} data-testid={`card-education-${item.qualification.toLowerCase().replaceAll(' ', '-')}`}>
                <div className="education-year">{item.period}</div>
                <h3>{item.qualification}</h3>
                <p>{item.school}</p>
                <div className="education-score">{item.score}<small>{item.current ? 'current academic record' : 'academic record'}</small></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section contact-section reveal-on-scroll" id="contact">
        <div className="section-inner contact-grid">
          <div>
            <p className="section-kicker">09 / contact</p>
            <h2>Let’s make<br /><span>something useful.</span></h2>
            <p className="contact-copy">For internships, research opportunities, placements, hackathons, or academic networking, I would be glad to hear from you.</p>
            <div className="contact-details">
              <a className="contact-detail" href="mailto:saanvising328@gmail.com" data-testid="link-email"><Mail size={15} /> saanvising328@gmail.com</a>
              <a className="contact-detail" href="https://linkedin.com/in/saanvisingh458954" target="_blank" rel="noreferrer" data-testid="link-linkedin"><Linkedin size={15} /> linkedin.com/in/saanvisingh458954 <ExternalLink size={12} /></a>
              <span className="contact-detail" data-testid="text-location"><MapPin size={15} /> Mainpuri, Uttar Pradesh</span>
              <a className="contact-detail" href="tel:+918439602374" data-testid="link-phone"><Phone size={15} /> +91-8439602374</a>
            </div>
          </div>
          <form className="contact-form" onSubmit={submitContact} data-testid="form-contact">
            {submitted && <div className="success-message" role="status" data-testid="status-contact-success"><Check size={15} /> Thanks — your message is ready to be followed up.</div>}
            <div className="form-field"><label htmlFor="contact-name">Name</label><input id="contact-name" name="name" required placeholder="Your name" data-testid="input-contact-name" /></div>
            <div className="form-field"><label htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" required placeholder="you@example.com" data-testid="input-contact-email" /></div>
            <div className="form-field"><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" required placeholder="What would you like to explore?" data-testid="input-contact-message" /></div>
            <button className="button-primary" type="submit" data-testid="button-submit-contact">Send message <ArrowUpRight size={16} /></button>
          </form>
        </div>
      </section>

      {openCertificate && <PlaceholderModal certificate={openCertificate} onClose={() => setOpenCertificate(null)} />}
    </>
  );
}

export function IconKey({ children }: { children: ReactNode }) {
  return <span className="icon-key">{children}</span>;
}