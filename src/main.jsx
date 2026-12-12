import React, { memo, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { projects } from "./projects";
import { Lettering } from "./Lettering";
import "./studio.css";
import "./cover.css";
import "./editorial.css";
import { Gallery } from "./Gallery";

const email = "inaikraaisolutions@gmail.com";

const approach = [
  {
    step: "01",
    title: "Observe the task",
    description:
      "We walk through a typical day with the people who will use the product. For a tutor, that might mean tracing how a paper register becomes a weekly attendance report.",
  },
  {
    step: "02",
    title: "Try a prototype",
    description:
      "We put a working version in their hands early. Can the tutor mark the whole class in one pass? What happens when a student arrives late?",
  },
  {
    step: "03",
    title: "Build and launch",
    description:
      "We connect the register to reports, check who can edit each record and test on the devices tutors use. After launch, we use their feedback to plan the next update.",
  },
];

const services = [
  [
    "Website development",
    "Public websites and browser-based workspaces, from a first landing page to a role-based school dashboard.",
  ],
  [
    "Agentic AI workflows",
    "Multi-step tasks that connect models with tools and give people a clear point to review the result.",
  ],
  [
    "AI applications",
    "Practical interfaces for model-powered tasks such as transcribing audio, searching documents, and drafting replies.",
  ],
  [
    "Mobile applications",
    "Touch-friendly products for capturing information and completing tasks away from a desk.",
  ],
  [
    "Desktop applications",
    "Dedicated workspaces for file-based tasks, repeated actions, and longer sessions at a computer.",
  ],
];

const previewStates = {
  flow: [
    { status: "Incoming message", text: "When is the next science revision class?", source: "Parent inquiry" },
    { status: "Timetable match", text: "Science revision · Friday at 4 pm", source: "Class timetable" },
    { status: "Suggested reply", text: "Hi! The next science revision class is on Friday at 4 pm.", source: "Based on the class timetable" },
    { status: "Staff review", text: "Hi! The next science revision class is on Friday at 4 pm.", source: "Awaiting approval" },
  ],
  speech: [
    {
      title: "Whisper runtime",
      status: "Model initialized · listening on Flask API",
      quote: "“Ready to transcribe audio.”",
      amp: 0.42,
    },
    {
      title: "Audio upload",
      status: "Processing uploaded speech sample…",
      quote: "“The next class starts at…”",
      amp: 0.78,
    },
    {
      title: "Audio transcript",
      status: "JSON response returned · 200 OK",
      quote: "“The next class starts at ten.”",
      amp: 1,
    },
  ],
};

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return true;
    }
    return !("IntersectionObserver" in window);
  });

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  return [ref, visible];
}

function Icon({ name }) {
  const shapes = {
    arrow: <path d="M5 19 19 5M6 5h13v13" />,
    down: <path d="M12 3v18M4 13l8 8 8-8" />,
    replay: <path d="M3 4v6h6M3.5 10A9 9 0 1 1 5 18" />,
    contact: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
    circle: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="m8.5 12 2.3 2.4 4.9-5" />
      </>
    ),
    school: (
      <>
        <path d="m2 9 10-5 10 5-10 5zM6 12v5c4 3 8 3 12 0v-5" />
      </>
    ),
    wave: <path d="M3 10v4m4-9v14m5-18v22m5-18v14m4-9v4" />,
    flow: (
      <>
        <rect x="2" y="9" width="6" height="6" rx="1" />
        <path d="M8 12h4V5h4m-4 7v7h4" />
        <rect x="16" y="2" width="6" height="6" rx="1" />
        <rect x="16" y="16" width="6" height="6" rx="1" />
      </>
    ),
    copy: (
      <>
        <rect x="9" y="9" width="11" height="11" rx="2" />
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
      </>
    ),
    check: <path d="m5 13 4 4L19 7" />,
  };
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shapes[name]}
    </svg>
  );
}

const MemoLettering = memo(Lettering);

function Cover() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const coverRef = useRef(null);
  const lettering = useRef(null);
  const [drawing, setDrawing] = useState(0);

  useEffect(() => {
    const coverEl = coverRef.current;
    const letteringEl = lettering.current;
    if (!coverEl || !letteringEl) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    if (reducedMotion || !finePointer) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frameId = 0;

    function apply(x, y) {
      letteringEl.style.setProperty("--tx", `${(x * 5).toFixed(2)}px`);
      letteringEl.style.setProperty("--ty", `${(y * 4).toFixed(2)}px`);
      letteringEl.style.setProperty("--rx", `${(-y * 3).toFixed(2)}deg`);
      letteringEl.style.setProperty("--ry", `${(x * 3).toFixed(2)}deg`);
      letteringEl.style.setProperty("--lx", `${(x * 3.8).toFixed(2)}px`);
      letteringEl.style.setProperty("--ly", `${(y * 3.2).toFixed(2)}px`);
      letteringEl.style.setProperty("--sx", `${(-x * 16).toFixed(2)}px`);
      letteringEl.style.setProperty("--sy", `${(13 - y * 9).toFixed(2)}px`);
    }

    function step() {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      apply(currentX, currentY);
      if (
        Math.abs(targetX - currentX) > 0.001 ||
        Math.abs(targetY - currentY) > 0.001
      ) {
        frameId = window.requestAnimationFrame(step);
      } else {
        currentX = targetX;
        currentY = targetY;
        apply(currentX, currentY);
        frameId = 0;
      }
    }

    function schedule() {
      if (!frameId) {
        frameId = window.requestAnimationFrame(step);
      }
    }

    function handleMove(event) {
      const rect = coverEl.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
      schedule();
    }

    function handleLeave() {
      targetX = 0;
      targetY = 0;
      schedule();
    }

    coverEl.addEventListener("pointermove", handleMove, { passive: true });
    coverEl.addEventListener("pointerleave", handleLeave);

    return () => {
      coverEl.removeEventListener("pointermove", handleMove);
      coverEl.removeEventListener("pointerleave", handleLeave);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  function replayLettering() {
    lettering.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    setDrawing((turn) => turn + 1);
  }

  return (
    <header className="cover" ref={coverRef}>
      <div
        className="cover-nav"
        onKeyDown={(event) => {
          if (event.key === "Escape" && menuOpen) {
            setMenuOpen(false);
            menuButton.current?.focus();
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
        }}
        onClick={(event) => {
          if (event.target.closest("a")) setMenuOpen(false);
        }}
      >
        <a className="cover-brand" href="#top" aria-label="Inaikra AI Solutions home">
          <img className="lockup" src="/brand/logo.svg" alt="Inaikra" />
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="navigation"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen(!menuOpen)}
          ref={menuButton}
        >
          <span /><span />
        </button>
        <nav id="navigation" data-expanded={menuOpen} aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#expertise">Expertise</a>
          <a href="#solutions">Solutions</a>
        </nav>
        <a className="cover-contact" href="#contact">
          Let’s talk <Icon name="arrow" />
        </a>
      </div>
      <div className="cover-notes">
        <p className="discipline">
          Design &amp;
          <br />
          Engineering
        </p>
        <p className="specialty">
          Web, mobile &amp; desktop
          <br />
          AI applications &amp; agents
        </p>
        <p className="studio-intro">
          Inaikra AI Solutions is a software studio building tools for classrooms, offices and teams in the field.
        </p>
      </div>
      <div className="cover-stage">
        <div className="lettering" ref={lettering} aria-hidden="true">
          <MemoLettering key={drawing} />
        </div>
        <svg className="pointer-art" key={"pointer-" + drawing} aria-hidden="true" viewBox="0 0 100 100" fill="none">
          <defs>
            <linearGradient id="pointer-face" x1="0" y1="0" x2=".84" y2="1">
              <stop stopColor="#a7ccff" />
              <stop offset=".32" stopColor="#527eff" />
              <stop offset=".75" stopColor="#2449ed" />
              <stop offset="1" stopColor="#0c299e" />
            </linearGradient>
            <linearGradient id="pointer-rim" x2=".32" y2="1">
              <stop stopColor="white" />
              <stop offset=".6" stopColor="#809cff" />
              <stop offset="1" stopColor="#2a49c6" />
            </linearGradient>
            <path id="pointer-tip" d="M10 21Q6 6 21 10L84 32Q98 38 85 45L58 55Q55 56 54 60L45 86Q39 98 32 84Z" />
          </defs>
          <use href="#pointer-tip" fill="#1739ae" transform="translate(1 4)" />
          <use href="#pointer-tip" fill="url(#pointer-face)" stroke="url(#pointer-rim)" strokeWidth="2.5" />
          <path d="M14 22Q10 10 24 16L70 32" stroke="white" opacity=".72" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <h1>
          <span>We build</span>
          <span>custom apps</span>
          <span>
            and AI tools<span className="period">.</span>
          </span>
        </h1>
      </div>
      <div className="cover-foot">
        <a className="work-jump" href="#work">
          <Icon name="down" />
          Explore our work
        </a>
        <button type="button" className="replay" onClick={replayLettering}>
          <span key={drawing} className={drawing ? "replay-glyph spin" : "replay-glyph"} aria-hidden="true">
            <Icon name="replay" />
          </span>
          Replay animation
        </button>
        <svg className="orbit" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.45" aria-hidden="true">
          <circle cx="18" cy="18" r="15.5" />
          <g transform="rotate(22 18 18)">
            <ellipse cx="18" cy="18" rx="7.4" ry="15.5" />
            <path d="M2.5 18h31M5.6 8.7Q18 13.2 30.4 8.7M5.6 27.3Q18 22.8 30.4 27.3" />
          </g>
        </svg>
      </div>
    </header>
  );
}

function ProductIllustration({ project, step }) {
  const { id, roles } = project;
  const view = previewStates[id]?.[step] || previewStates[id]?.[0];

  return (
    <div aria-hidden="true" className={"product-art " + id}>
      <div className="screen">
        <div className="chrome">
          <span />
          <span />
          <span />
          <b>{project.roles[step][0]} / {project.tab}</b>
        </div>
        <div className="screen-inner">
          <div className="mini-brand">
            <Icon name={id === "flow" ? "flow" : "wave"} />
            {project.tab}
          </div>
          {id === "flow" ? (
            <>
              <div className="pipeline">
                {roles.map(([role], i) => (
                  <div key={role} className={i <= step ? "active" : ""}>
                    <span>{i < step ? <Icon name="check" /> : i + 1}</span>
                    {role}
                  </div>
                ))}
              </div>
              <div className="message" key={step}>
                <div className="mini-brand">{view.status}</div>
                <p>{view.text}</p>
                <small>{view.source}</small>
              </div>
            </>
          ) : (
            <>
              <div className="screen-title">{view.title}</div>
              <div className="wave">
                {Array.from({ length: 45 }, (_, i) => {
                  const base =
                    12 +
                    84 * Math.abs(Math.sin(i * 0.16 + step * 0.7) * Math.cos(i * 0.77));
                  return (
                    <i
                      key={i}
                      style={{
                        height: Math.round(base * view.amp) + "%",
                        "--bar-delay": (i % 9) * 28 + "ms",
                      }}
                    />
                  );
                })}
              </div>
              <p className="transcript">{view.quote}</p>
              <p className="screen-status">{view.status}</p>
            </>
          )}
        </div>
      </div>
      <span className="sample">Illustrative preview</span>
    </div>
  );
}

function ProjectPanel({ project }) {
  const [step, setStep] = useState(0);
  return (
    <div
      className="feature"
      role="tabpanel"
      id={"panel-" + project.id}
      aria-labelledby={"tab-" + project.id}
      tabIndex="0"
    >
      <ProductIllustration project={project} step={step} />
      <div className="project-copy">
        <p className="meta">
          {project.category} <span>/</span> {project.format}
        </p>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="scope">
          {project.features.map((f) => (
            <span key={f}>{f}</span>
          ))}
        </div>
        <div className="roles">
          <div className="role-label">
            Explore the steps
          </div>
          <div
            className="role-controls"
            role="group"
            aria-label={
              project.id === "flow"
                ? "Workflow steps"
                : "Explore project details"
            }
          >
            {project.roles.map(([label], i) => (
              <button
                type="button"
                key={label}
                aria-pressed={step === i}
                onClick={() => setStep(i)}
              >
                {label}
              </button>
            ))}
          </div>
          <p aria-live="polite">
            <span className="role-line" key={step}>
              {project.roles[step][1]}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Work() {
  const [selected, setSelected] = useState(0);
  const [ref, visible] = useReveal();
  const tabs = useRef([]);

  function navigate(event, i) {
    const positions = {
      ArrowRight: (i + 1) % projects.length,
      ArrowLeft: (i + projects.length - 1) % projects.length,
      Home: 0,
      End: projects.length - 1,
    };
    if (!(event.key in positions)) return;
    event.preventDefault();
    const next = positions[event.key];
    setSelected(next);
    tabs.current[next]?.focus();
  }

  return (
    <section
      ref={ref}
      className={`work reveal ${visible ? "is-visible" : ""}`}
      id="work"
    >
      <div className="wrap">
        <div className="section-heading">
          <h2>
            Selected <em>work.</em>
          </h2>
          <div className="work-pager">
            <span aria-live="polite" aria-atomic="true">
              <strong>0{selected + 1}</strong> / 0{projects.length}
            </span>
            {[-1, 1].map((dir) => (
              <button
                key={dir}
                type="button"
                aria-label={dir < 0 ? "Previous project" : "Next project"}
                onClick={() => setSelected((index) => (index + dir + projects.length) % projects.length)}
              >
                <Icon name="down" />
              </button>
            ))}
          </div>
        </div>
        <div className="tabs" role="tablist" aria-label="Featured projects">
          {projects.map((p, i) => (
            <button
              type="button"
              role="tab"
              key={p.id}
              id={"tab-" + p.id}
              aria-selected={i === selected}
              aria-controls={i === selected ? "panel-" + p.id : undefined}
              tabIndex={i === selected ? 0 : -1}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              onClick={() => setSelected(i)}
              onKeyDown={(e) => navigate(e, i)}
            >
              {p.tab}
            </button>
          ))}
        </div>
        {projects[selected].screens ? (
          <Gallery key={projects[selected].id} project={projects[selected]} visible={visible} />
        ) : (
          <ProjectPanel key={projects[selected].id} project={projects[selected]} />
        )}
      </div>
    </section>
  );
}

function Expertise() {
  const [openItems, setOpenItems] = useState(() => new Set([0]));
  const [ref, visible] = useReveal();

  function toggleItem(index) {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }

  return (
    <section
      ref={ref}
      id="expertise"
      className={`expertise wrap reveal ${visible ? "is-visible" : ""}`}
    >
      <div>
        <p className="eyebrow">
          <i />
          Expertise
        </p>
        <h2>
          What we <em>build.</em>
        </h2>
      </div>
      <div className="service-list">
        {services.map(([name, description], i) => {
          const isOpen = openItems.has(i);
          const triggerId = `service-trigger-${i}`;
          const panelId = `service-panel-${i}`;
          return (
            <div
              className={`service-item ${isOpen ? "is-open" : ""}`}
              style={{ "--order": i }}
              key={name}
            >
              <h3>
                <button
                  type="button"
                  className="service-trigger"
                  id={triggerId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(i)}
                >
                  <span>{name}</span>
                  <span className="service-plus" aria-hidden="true" />
                </button>
              </h3>
              <div
                className="service-panel"
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                aria-hidden={!isOpen}
              >
                <div className="service-panel-inner">
                  <p>{description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Approach() {
  const [ref, visible] = useReveal();

  return (
    <section
      ref={ref}
      id="studio"
      className={`approach reveal ${visible ? "is-visible" : ""}`}
    >
      <div className="wrap">
        <div className="section-heading">
          <h2>
            How we <em>work.</em>
          </h2>
          <p>
            Take a familiar problem from tutoring. How can a teacher record attendance without losing the first few minutes of a lesson?
          </p>
        </div>
        <div className="approach-grid">
          {approach.map(({ step, title, description }) => (
            <article className="approach-card" key={title}>
              <div className="approach-step">
                <span>{step}</span>
                <svg viewBox="0 0 108 64" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  {Array.from({ length: 7 }, (_, i) => {
                    if (step === "01") return <circle key={i} cx={27 + i * 9} cy="32" r="23" />;
                    if (step === "02") return <rect key={i} x={9 + i * 8} y={19 - i * 2.5} rx="4" width="42" height="42" />;
                    return <ellipse key={i} cx="54" cy="32" rx="46" ry="10" transform={`rotate(${(i - 3) * 12} 54 32)`} />;
                  })}
                </svg>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Solutions() {
  const [ref, visible] = useReveal();

  return (
    <section
      ref={ref}
      id="solutions"
      className={`concepts wrap reveal ${visible ? "is-visible" : ""}`}
      aria-labelledby="solutions-title"
    >
      <div className="section-heading">
        <h2 id="solutions-title">
          Our <em>solutions.</em>
        </h2>
        <p>Two ideas we’re exploring for school offices and field teams.</p>
      </div>
      <div className="concept-grid">
        <article className="concept">
          <div className="concept-icon">
            <Icon name="flow" />
          </div>
          <div>
            <h3>Admissions inbox</h3>
            <p>
              Group incoming questions by topic, draft replies from the school’s
              admissions guide, and let the office approve each response.
            </p>
          </div>
        </article>
        <article className="concept">
          <div className="concept-icon">
            <Icon name="grid" />
          </div>
          <div>
            <h3>Field service companion</h3>
            <p>
              Give field teams one place to save job notes and photos on mobile.
              Bring the record into a desktop workspace for office review.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

function Footer() {
  const [copyStatus, setCopyStatus] = useState("");
  const copied = copyStatus === "Copied";
  const resetTimer = useRef();
  useEffect(() => () => clearTimeout(resetTimer.current), []);
  const [ref, visible] = useReveal();

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Select the address to copy it manually.");
    }
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopyStatus(""), 3200);
  }

  return (
    <footer
      ref={ref}
      id="contact"
      className={`reveal ${visible ? "is-visible" : ""}`}
    >
      <div className="wrap">
        <div className="studio">
          <div>
            <p className="eyebrow">
              <i />
              Inaikra AI Solutions
            </p>
            <h2>
              What are you
              <br />
              <em>working on?</em>
            </h2>
          </div>
          <div className="reach">
            <p>
              Have a project in mind? Tell Balaganesh who it’s for and what you’d like to make easier.
            </p>
            <address className="contact-card">
              <span className="contact-avatar" aria-hidden="true">
                B
              </span>
              <div className="contact-details">
                <strong>Balaganesh</strong>
                <span className="contact-role">CEO, Inaikra AI Solutions</span>
                <div className="contact-actions">
                  <a className="contact-mailto" href={"mailto:" + email}>
                    <Icon name="contact" />
                    <span className="contact-email">{email}</span>
                  </a>
                  <button
                    type="button"
                    className="copy-email"
                    onClick={copyEmail}
                    aria-label={copied ? "Email copied" : "Copy email address"}
                  >
                    <Icon name={copied ? "check" : "copy"} />
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>
                <span role="status" className={copied ? "sr-only" : "copy-status"}>{copyStatus}</span>
              </div>
            </address>
          </div>
        </div>
        <div className="foot">
          <a href="#top" aria-label="Inaikra home">
            <img className="lockup" src="/brand/logo.svg" alt="Inaikra" />
          </a>
          <small>© 2026 Inaikra AI Solutions</small>
          <a className="back-top" href="#top">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <div id="top">
      <a className="skip" href="#work">
        Skip to projects
      </a>
      <Cover />
      <main>
        <Work />
        <Expertise />
        <Solutions />
        <Approach />
      </main>
      <Footer />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
