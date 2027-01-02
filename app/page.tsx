"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AnimatePresence, MotionConfig, motion, useMotionValue, useScroll,
  useSpring, useTransform,
} from "framer-motion";
import {
  ArrowRight, Building2, Check, ChevronDown, ClipboardList, Link2, Menu, Mic,
  Target, Terminal, Users, X,
} from "lucide-react";

const photo = (id: string, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&q=70&w=${w}`;
const PHOTOS = {
  interview: "photo-1690264588465-41c2c7b3a582",
  pair:      "photo-1758876202919-4d2fbedcf23d",
  team:      "photo-1787647561912-660e537b0c65",
};

const ROLES = ["Frontend Engineer", "Product Designer", "Data Analyst", "Product Manager", "Backend Engineer", "Sales Lead", "DevOps Engineer", "Marketing Manager"];

const DEMO: Record<string, string[]> = {
  "Frontend Engineer": ["How would you find out why a page renders slowly?", "Tell me about a UI bug that took you a long time to solve."],
  "Product Designer":  ["Walk me through a design decision you had to defend.", "How do you know a design is working?"],
  "Data Analyst":      ["How do you check that a dataset can be trusted?", "Explain a finding that changed what your team did."],
};

const AUDIENCE = {
  companies: {
    label: "For companies", icon: Building2, image: PHOTOS.interview, cta: "Create a campaign", href: "/get-started",
    title: "Collect applicants with one link",
    points: ["Set the role, skills and applicant cap", "Share one apply link", "Applicants choose an interview slot", "See everyone who applied in one list"],
    soon: "AI interviews for your applicants",
  },
  candidates: {
    label: "For candidates", icon: Target, image: PHOTOS.pair, cta: "Start practising", href: "/dashboard/practice",
    title: "Practise out loud before the real thing",
    points: ["Speak your answers in a voice interview", "Get follow-up questions from AI", "See scores and written feedback", "Review your past answers"],
    soon: "Resume analyser",
  },
};

const STEPS = [
  { icon: ClipboardList, title: "Create a campaign", body: "Describe the role, the skills you need and how many applicants you want." },
  { icon: Link2,         title: "Share the link",    body: "Post it anywhere. The page closes itself when the cap is reached." },
  { icon: Users,         title: "Meet your applicants", body: "Names, emails and chosen interview times appear in your dashboard." },
];

const FAQ = [
  ["Which browser should I use?", "Chrome is recommended, because the voice interview relies on the browser's speech recognition."],
  ["Is my voice recorded?", "Nervo saves the text of your answers, not audio. Your browser handles speech recognition and may use its own online service to do it."],
  ["Who reads my answers?", "Answers are sent to a third-party AI service to write questions and scores. Leave out personal or confidential details."],
  ["Can companies run AI interviews yet?", "Not yet. Today companies can create campaigns and collect applications."],
];

const rise = {
  hidden: { opacity: 0, y: 36 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const inView = { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.25 } } as const;

/* Types out a line, like a live transcript. */
function Typed({ text }: { text: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN(v => (v < text.length ? v + 1 : v)), 28);
    return () => clearInterval(t);
  }, [text]);
  return <>{text.slice(0, n)}<span className="lp-caret" /></>;
}

function Wave() {
  return (
    <div className="lp-wave" aria-hidden="true">
      {Array.from({ length: 28 }, (_, i) => (
        <motion.span key={i}
          animate={{ scaleY: [0.25, 1, 0.4, 0.8, 0.25] }}
          transition={{ duration: 1.4, repeat: Infinity, delay: (i % 7) * 0.11 }} />
      ))}
    </div>
  );
}

/* A card that tilts toward the pointer. */
function TiltCard() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 18 });
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 18 });

  function move(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <motion.div className="lp-term" style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }}
      initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.7 }}>
      <div className="lp-term-bar"><i /><i /><i /><span><Terminal size={12} /> practice-session.live</span></div>
      <div className="lp-term-body">
        <p className="lp-dim">$ nervo interview --role &quot;Frontend Engineer&quot;</p>
        <p className="lp-ai">ai&gt; <Typed text="Tell me about a project you are proud of." /></p>
        <Wave />
        <p className="lp-dim"><Mic size={12} /> listening...</p>
      </div>
    </motion.div>
  );
}

function Demo() {
  const [role, setRole] = useState("Frontend Engineer");
  const [q, setQ] = useState(0);
  const question = DEMO[role][q];
  return (
    <motion.div className="lp-demo" variants={rise} {...inView}>
      <div className="lp-pills">
        {Object.keys(DEMO).map(r => (
          <button key={r} className={r === role ? "on" : ""} onClick={() => { setRole(r); setQ(0); }}>
            {r === role && <motion.span layoutId="demo-pill" className="lp-pill-bg" />}
            <span>{r}</span>
          </button>
        ))}
      </div>
      <div className="lp-demo-screen">
        <p className="lp-dim">Example question {q + 1} of {DEMO[role].length}</p>
        <h3><Typed key={question} text={question} /></h3>
        <Wave />
        <motion.button className="lp-btn ghost" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={() => setQ((q + 1) % DEMO[role].length)}>
          Next question <ArrowRight size={14} />
        </motion.button>
      </div>
    </motion.div>
  );
}

function Audience() {
  const [tab, setTab] = useState<keyof typeof AUDIENCE>("companies");
  const a = AUDIENCE[tab];
  return (
    <>
      <div className="lp-pills">
        {(Object.keys(AUDIENCE) as (keyof typeof AUDIENCE)[]).map(k => {
          const Icon = AUDIENCE[k].icon;
          return (
            <button key={k} className={k === tab ? "on" : ""} onClick={() => setTab(k)}>
              {k === tab && <motion.span layoutId="audience-pill" className="lp-pill-bg" />}
              <span><Icon size={14} /> {AUDIENCE[k].label}</span>
            </button>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} className="lp-split"
          initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}>
          <div>
            <h3 className="lp-h3">{a.title}</h3>
            <motion.ul variants={stagger} initial="hidden" animate="show">
              {a.points.map(p => <motion.li key={p} variants={rise}><Check size={15} /> {p}</motion.li>)}
              <motion.li variants={rise} className="lp-dim"><span className="lp-soon">Coming soon</span> {a.soon}</motion.li>
            </motion.ul>
            <Link href={a.href} className="lp-btn">{a.cta} <ArrowRight size={14} /></Link>
          </div>
          <motion.div className="lp-photo" whileHover={{ scale: 1.02 }}>
            <motion.img src={photo(a.image)} alt="" whileHover={{ scale: 1.08 }} transition={{ duration: 0.5 }} />
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </>
  );
}

function Steps() {
  return (
    <div className="lp-steps">
      <motion.div className="lp-line" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: "easeInOut" }} />
      <motion.div className="lp-grid3" variants={stagger} {...inView}>
        {STEPS.map(({ icon: Icon, title, body }, i) => (
          <motion.div key={title} className="lp-card" variants={rise} whileHover={{ y: -8, borderColor: "rgba(167,139,250,0.6)" }}>
            <motion.div className="lp-icon" whileHover={{ rotate: 12, scale: 1.1 }}><Icon size={20} /></motion.div>
            <p className="lp-dim">step_0{i + 1}</p>
            <h4>{title}</h4>
            <p>{body}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

function Report() {
  const scores = [["technical", 82], ["communication", 76], ["confidence", 68], ["problem_solving", 88]] as const;
  return (
    <motion.div className="lp-term lp-report" variants={rise} {...inView}>
      <div className="lp-term-bar"><i /><i /><i /><span>feedback.json (example)</span></div>
      <div className="lp-term-body">
        {scores.map(([name, value], i) => (
          <div key={name} className="lp-score">
            <span>&quot;{name}&quot;</span>
            <div><motion.i initial={{ width: 0 }} whileInView={{ width: `${value}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.15 }} /></div>
            <b>{value}</b>
          </div>
        ))}
        <p className="lp-ai">&quot;feedback&quot;: &quot;Clear structure. Add a number that shows the result of your work.&quot;</p>
      </div>
    </motion.div>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <motion.div className="lp-faq" variants={stagger} {...inView}>
      {FAQ.map(([q, a], i) => (
        <motion.div key={q} className="lp-card" variants={rise}>
          <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
            {q}
            <motion.span animate={{ rotate: open === i ? 180 : 0 }}><ChevronDown size={16} /></motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: "hidden" }}>
                <p>{a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </motion.div>
  );
}

function Heading({ tag, children }: { tag: string; children: React.ReactNode }) {
  return (
    <motion.div variants={rise} {...inView}>
      <p className="lp-tag">&lt;{tag} /&gt;</p>
      <h2>{children}</h2>
    </motion.div>
  );
}

export default function LandingPage() {
  const [menu, setMenu] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const parallax = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const links = [["#who", "Who it's for"], ["#how", "How it works"], ["#demo", "Demo"], ["#faq", "FAQ"]];

  return (
    <MotionConfig reducedMotion="user">
      <div className="lp">
        <style>{CSS}</style>
        <motion.div className="lp-progress" style={{ scaleX: progress }} />
        <div className="lp-grid-bg" />
        <motion.div className="lp-glow a" animate={{ x: [0, 120, 0], y: [0, 60, 0] }} transition={{ duration: 16, repeat: Infinity }} />
        <motion.div className="lp-glow b" animate={{ x: [0, -100, 0], y: [0, -80, 0] }} transition={{ duration: 19, repeat: Infinity }} />

        <motion.nav initial={{ y: -80 }} animate={{ y: 0 }}>
          <Link href="/" className="lp-logo">Nervo</Link>
          <div className="lp-links">{links.map(([h, l]) => <a key={h} href={h}>{l}</a>)}</div>
          <div className="lp-nav-end">
            <Link href="/get-started" className="lp-btn small">Get started</Link>
            <button className="lp-menu" onClick={() => setMenu(!menu)} aria-label="Menu">{menu ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
          <AnimatePresence>
            {menu && (
              <motion.div className="lp-drawer" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                {links.map(([h, l]) => <a key={h} href={h} onClick={() => setMenu(false)}>{l}</a>)}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>

        <header className="lp-hero">
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.p variants={rise} className="lp-badge">
              <motion.span animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 1.6, repeat: Infinity }} /> AI voice interviews
            </motion.p>
            <h1>
              {["Interviews", "that", "talk", "back."].map(w => (
                <motion.span key={w} variants={rise} className={w === "back." || w === "talk" ? "lp-grad" : ""}>{w} </motion.span>
              ))}
            </h1>
            <motion.p variants={rise} className="lp-sub">
              Practise speaking your answers and get feedback. Hiring? Create a campaign and collect applicants with one link.
            </motion.p>
            <motion.div variants={rise} className="lp-actions">
              <motion.span whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
                <Link href="/dashboard/practice" className="lp-btn">Practise an interview <ArrowRight size={14} /></Link>
              </motion.span>
              <motion.span whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
                <Link href="/get-started" className="lp-btn ghost">I&apos;m hiring</Link>
              </motion.span>
            </motion.div>
          </motion.div>
          <TiltCard />
        </header>

        <div className="lp-marquee" aria-hidden="true">
          <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ duration: 28, repeat: Infinity, ease: "linear" }}>
            {[...ROLES, ...ROLES].map((r, i) => <span key={i}>{r}</span>)}
          </motion.div>
        </div>

        <section id="who"><Heading tag="who-its-for">Two sides, one platform</Heading><Audience /></section>
        <section id="how"><Heading tag="hiring">From role to applicants in three steps</Heading><Steps /></section>
        <section id="demo"><Heading tag="try-it">Pick a role and get a question</Heading><Demo /></section>

        <div className="lp-banner">
          <motion.img src={photo(PHOTOS.team, 1600)} alt="" style={{ y: parallax }} />
          <motion.h2 variants={rise} {...inView}>Good interviews take practice.</motion.h2>
        </div>

        <section><Heading tag="feedback">Know what to improve</Heading><Report /></section>

        <section>
          <motion.div className="lp-grid3" variants={stagger} {...inView}>
            {[["4", "scores for each rated session"], ["4", "questions in a practice interview"], ["1", "link for each campaign"]].map(([n, l]) => (
              <motion.div key={l} className="lp-card lp-stat" variants={rise} whileHover={{ scale: 1.04 }}>
                <b className="lp-grad">{n}</b><p>{l}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section id="faq"><Heading tag="faq">Questions people ask</Heading><Faq /></section>

        <section>
          <motion.div className="lp-card lp-cta" variants={rise} {...inView}>
            <h2>Ready when you are</h2>
            <p>Start with one practice interview.</p>
            <motion.span whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }} style={{ display: "inline-block" }}>
              <Link href="/get-started" className="lp-btn">Get started <ArrowRight size={14} /></Link>
            </motion.span>
          </motion.div>
        </section>

        <footer>
          <span className="lp-logo">Nervo</span>
          <span>© 2026 Nervo</span>
          <span><Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></span>
        </footer>
      </div>
    </MotionConfig>
  );
}

const CSS = `
html { scroll-behavior: smooth; }
.lp { position: relative; overflow-x: clip; color: #fff; font-family: var(--font-dm-sans), sans-serif; }
.lp .lucide { display: inline-block; vertical-align: -0.125em; flex-shrink: 0; }
.lp h1, .lp h2, .lp h3, .lp h4, .lp-logo { font-family: var(--font-syne), sans-serif; }
.lp h1 { font-size: clamp(40px, 6.5vw, 76px); line-height: 1.04; letter-spacing: -2px; margin: 18px 0; }
.lp h1 span { display: inline-block; margin-right: 0.24em; }
.lp h2 { font-size: clamp(28px, 4vw, 44px); letter-spacing: -1px; margin: 8px 0 34px; }
.lp h4 { font-size: 17px; margin: 6px 0; }
.lp p { color: #a3a2bd; line-height: 1.65; }
.lp-grad { background: linear-gradient(110deg,#c084fc,#818cf8 50%,#38bdf8); -webkit-background-clip: text; background-clip: text; color: transparent !important; }
.lp-progress { position: fixed; inset: 0 0 auto; height: 3px; z-index: 60; transform-origin: left; background: linear-gradient(90deg,#c084fc,#38bdf8); }
.lp-grid-bg { position: fixed; inset: 0; pointer-events: none; z-index: -1; background-image: radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px); background-size: 28px 28px; }
.lp-glow { position: fixed; width: 520px; height: 520px; border-radius: 50%; filter: blur(110px); opacity: 0.22; pointer-events: none; z-index: -1; }
.lp-glow.a { background: #7c3aed; top: -180px; left: -160px; }
.lp-glow.b { background: #0ea5e9; bottom: -200px; right: -160px; }
.lp nav { position: sticky; top: 0; z-index: 50; display: flex; justify-content: space-between; align-items: center; padding: 16px clamp(18px,5vw,64px); backdrop-filter: blur(16px); background: rgba(5,5,15,0.7); border-bottom: 1px solid rgba(255,255,255,0.07); }
.lp-logo { font-weight: 800; font-size: 22px; color: #c4b5fd; text-decoration: none; }
.lp-links { display: flex; gap: 30px; }
.lp-links a, .lp-drawer a, .lp footer a { color: #a3a2bd; text-decoration: none; font-size: 14px; }
.lp-links a:hover, .lp footer a:hover { color: #fff; }
.lp-nav-end { display: flex; gap: 12px; align-items: center; }
.lp-menu { display: none; background: none; border: 0; color: #fff; cursor: pointer; }
.lp-drawer { position: absolute; top: 100%; left: 0; right: 0; display: flex; flex-direction: column; gap: 16px; padding: 20px; background: #0a0a18; border-bottom: 1px solid rgba(255,255,255,0.08); }
.lp-btn { display: inline-flex; align-items: center; gap: 8px; padding: 13px 24px; border-radius: 11px; font-size: 14px; font-weight: 600; color: #fff; text-decoration: none; cursor: pointer; border: 1px solid transparent; background: linear-gradient(120deg,#7c3aed,#4f46e5); box-shadow: 0 8px 30px rgba(124,58,237,0.35); }
.lp-btn.ghost { background: rgba(255,255,255,0.04); border-color: rgba(255,255,255,0.14); box-shadow: none; }
.lp-btn.small { padding: 8px 16px; font-size: 13px; }
.lp-hero { display: grid; grid-template-columns: 1.1fr 1fr; gap: 50px; align-items: center; min-height: 86vh; max-width: 1180px; margin: 0 auto; padding: 60px 24px; }
.lp-badge { display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 99px; border: 1px solid rgba(167,139,250,0.35); font-size: 12px; }
.lp-badge span { width: 7px; height: 7px; border-radius: 50%; background: #34d399; }
.lp-sub { font-size: 17px; max-width: 480px; }
.lp-actions { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 28px; }
.lp-term { border-radius: 16px; border: 1px solid rgba(255,255,255,0.12); background: rgba(12,12,28,0.9); box-shadow: 0 30px 80px rgba(0,0,0,0.5); font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 13px; overflow: hidden; }
.lp-term-bar { display: flex; align-items: center; gap: 6px; padding: 12px 16px; border-bottom: 1px solid rgba(255,255,255,0.08); color: #6b6a88; }
.lp-term-bar i { width: 10px; height: 10px; border-radius: 50%; background: #f87171; }
.lp-term-bar i:nth-child(2) { background: #fbbf24; }
.lp-term-bar i:nth-child(3) { background: #34d399; }
.lp-term-bar span { margin-left: 10px; }
.lp-term-body { padding: 22px; display: flex; flex-direction: column; gap: 16px; min-height: 240px; }
.lp .lp-dim { color: #6b6a88; font-size: 12px; font-family: ui-monospace, Menlo, monospace; }
.lp .lp-ai { color: #c4b5fd; }
.lp-caret { display: inline-block; width: 7px; height: 1em; margin-left: 3px; vertical-align: -2px; background: #38bdf8; animation: lp-blink 1s steps(1) infinite; }
@keyframes lp-blink { 50% { opacity: 0; } }
.lp-wave { display: flex; align-items: center; justify-content: center; gap: 4px; height: 44px; }
.lp-wave span { width: 4px; height: 100%; border-radius: 4px; background: linear-gradient(#c084fc,#38bdf8); }
.lp-marquee { overflow: hidden; border-block: 1px solid rgba(255,255,255,0.08); padding: 18px 0; }
.lp-marquee > div { display: flex; width: max-content; }
.lp-marquee span { padding: 0 28px; color: #6b6a88; white-space: nowrap; font-size: 15px; }
.lp section { max-width: 1100px; margin: 0 auto; padding: 90px 24px; scroll-margin-top: 70px; }
.lp .lp-tag { color: #8b5cf6; font-family: ui-monospace, Menlo, monospace; font-size: 13px; }
.lp-pills { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 30px; }
.lp-pills button { position: relative; padding: 10px 18px; border-radius: 99px; border: 1px solid rgba(255,255,255,0.12); background: none; color: #a3a2bd; cursor: pointer; font-size: 13px; }
.lp-pills button.on { color: #fff; border-color: transparent; }
.lp-pills button > span:last-child { position: relative; }
.lp-pill-bg { position: absolute; inset: 0; border-radius: 99px; background: linear-gradient(120deg,#7c3aed,#4f46e5); }
.lp-split { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: center; }
.lp-h3 { font-size: 26px; margin-bottom: 18px; }
.lp-split ul { list-style: none; padding: 0; margin: 0 0 28px; display: flex; flex-direction: column; gap: 12px; color: #d4d3e8; font-size: 15px; }
.lp-split li .lucide { color: #34d399; margin-right: 6px; }
.lp-soon { padding: 2px 8px; border-radius: 99px; border: 1px solid rgba(251,191,36,0.4); color: #fbbf24; margin-right: 6px; }
.lp-photo { border-radius: 18px; overflow: hidden; aspect-ratio: 4 / 3; background: #14142a; border: 1px solid rgba(255,255,255,0.1); }
.lp-photo img { width: 100%; height: 100%; object-fit: cover; }
.lp-steps { position: relative; }
.lp-line { height: 2px; margin-bottom: 26px; transform-origin: left; background: linear-gradient(90deg,#7c3aed,#38bdf8); }
.lp-grid3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 18px; }
.lp-card { padding: 26px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.09); background: rgba(255,255,255,0.03); }
.lp-icon { width: 44px; height: 44px; display: grid; place-items: center; border-radius: 12px; margin-bottom: 16px; background: rgba(124,58,237,0.2); color: #c4b5fd; }
.lp-demo-screen { border: 1px solid rgba(255,255,255,0.1); border-radius: 18px; padding: 36px 24px; text-align: center; background: rgba(12,12,28,0.85); display: flex; flex-direction: column; align-items: center; gap: 20px; }
.lp-demo-screen h3 { font-size: clamp(19px,3vw,28px); min-height: 72px; max-width: 640px; }
.lp-demo-screen .lp-wave { width: 100%; }
.lp-banner { position: relative; height: 420px; overflow: hidden; display: grid; place-items: center; background: #14142a; }
.lp-banner img { position: absolute; inset: -25% 0; width: 100%; height: 150%; object-fit: cover; opacity: 0.35; }
.lp-banner h2 { position: relative; text-align: center; padding: 0 20px; margin: 0; }
.lp-report { max-width: 720px; }
.lp-score { display: grid; grid-template-columns: 160px 1fr 32px; gap: 12px; align-items: center; }
.lp-score div { height: 8px; border-radius: 8px; background: rgba(255,255,255,0.08); overflow: hidden; }
.lp-score div i { display: block; height: 100%; background: linear-gradient(90deg,#7c3aed,#38bdf8); }
.lp-stat { text-align: center; }
.lp-stat b { font-family: var(--font-syne), sans-serif; font-size: 58px; }
.lp-faq { display: flex; flex-direction: column; gap: 12px; max-width: 720px; }
.lp-faq .lp-card { padding: 0 22px; }
.lp-faq button { width: 100%; display: flex; justify-content: space-between; gap: 12px; padding: 20px 0; background: none; border: 0; color: #fff; font-size: 15px; text-align: left; cursor: pointer; }
.lp-faq p { padding-bottom: 20px; font-size: 14px; }
.lp-cta { text-align: center; padding: 60px 24px; background: linear-gradient(140deg, rgba(124,58,237,0.22), rgba(14,165,233,0.1)); }
.lp-cta h2 { margin-bottom: 8px; }
.lp-cta p { margin-bottom: 24px; }
.lp footer { display: flex; flex-wrap: wrap; gap: 14px; justify-content: space-between; padding: 28px clamp(18px,5vw,64px); border-top: 1px solid rgba(255,255,255,0.08); color: #6b6a88; font-size: 13px; }
@media (max-width: 860px) {
  .lp-links { display: none; }
  .lp-menu { display: block; }
  .lp-hero, .lp-split, .lp-grid3 { grid-template-columns: 1fr; }
  .lp section { padding: 64px 20px; }
  .lp-score { grid-template-columns: 120px 1fr 28px; font-size: 11px; }
}
`;