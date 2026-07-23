import { useState, useEffect, useRef, useCallback } from "react";

// ── DATA ──────────────────────────────────────────────────────────────────────
const SKILLS = [
  { name: "Python",                   cat: "Language"     },
  { name: "PyTorch",                  cat: "Deep Learning" },
  { name: "CNN / Transfer Learning",  cat: "Deep Learning" },
  { name: "Reinforcement Learning",   cat: "RL"           },
  { name: "NumPy / Pandas",           cat: "Data"         },
  { name: "scikit-learn",             cat: "ML"           },
  { name: "Opencv",                   cat: "ComputerVision"      },
  { name: "LangChain",                cat: "AI Agents"     },
  { name: "RAG / FAISS",              cat: "AI Agents"     },
  { name: "Streamlit",                cat: "Tools"        },
  { name: "GitHub",                   cat: "Tools"        },
  { name: "Google Colab",             cat: "Tools"        },
];

const CAT_COLORS = {
  "Language":        "#fbbf24",
  "Deep Learning":   "#22d3ee",
  "RL":              "#a78bfa",
  "Data":            "#34d399",
  "ML":              "#f472b6",
  "ComputerVision":  "#fb923c",
  "AI Agents":       "#60a5fa",
  "Tools":           "#94a3b8",
};

const GROUPED_SKILLS = SKILLS.reduce((acc, s) => {
  (acc[s.cat] = acc[s.cat] || []).push(s);
  return acc;
}, {});

const PROJECTS = [
  {
    title: "Food Image Classification",
    subtitle: "FoodVision · EfficientNet-B2",
    desc: "Classified 101 food categories from the Food101 dataset using EfficientNet-B2 with transfer learning, custom dataloaders, and advanced image augmentation. Achieved 84.71% top-1 accuracy with a clean real-time inference pipeline.",
    tags: ["PyTorch", "EfficientNet-B2", "CNN", "torchvision"],
    accent: "#f59e0b",
    icon: "🍔",
    stats: ["84.71% accuracy", "101 categories", "Food101 dataset"],
    highlight: "84.71%\nTop-1 Accuracy",
    link: "https://huggingface.co/spaces/Dk22000/foodvision_large",
  },
  {
    title: "NeuraHome OS",
    subtitle: "RL Smart-Home Operating System",
    desc: "Autonomous smart-home OS powered by Deep Q-Learning (DQN). Controls lighting, fan, AC, and energy based on live state feedback. Full-stack: PyTorch DQN brain → Flask REST API → React dashboard deployed on Hugging Face Spaces + Netlify.",
    tags: ["DQN", "PyTorch", "Flask", "React", "Hugging Face", "Netlify"],
    accent: "#22d3ee",
    icon: "🏠",
    stats: ["Live on HF Spaces", "Multi-room RL", "Full-stack AI"],
    highlight: "DQN\nDeep Q-Learning",
    link: "https://automatedhomeai.netlify.app/",
  },
  {
    title: "AI Research Assistant",
    subtitle: "Agentic RAG · LangChain + Groq",
    desc: "An agentic RAG research workspace that automatically decides whether to answer directly, search uploaded PDFs, query Wikipedia/Arxiv, or search the live web. Combines a LangChain tool-calling agent, Groq-hosted LLM, Hugging Face embeddings, and a FAISS vector store for semantic multi-PDF question answering, deployed on Streamlit Community Cloud.",
    tags: ["LangChain", "Groq", "FAISS", "RAG", "Streamlit", "Agents"],
    accent: "#a78bfa",
    icon: "📚",
    stats: ["Auto tool-selection", "Multi-PDF Q&A", "Web + Wikipedia + Arxiv"],
    highlight: "Agentic\nRAG",
    link: "https://ai-research-assistant-c8nqhk2wdp6ruy5whyyhno.streamlit.app/",
  },
];

const CERTS = [
  { name: "Machine Learning A–Z",               issuer: "Udemy", icon: "🤖", link: "https://ude.my/UC-cfa4a5f3-4745-4591-92dc-388828411d9e" },
  { name: "AI A–Z",                             issuer: "Udemy", icon: "🧠", link: "https://drive.google.com/file/d/14FFuObimwOS21vAdLwIGvMM2vGVXPLRU/view" },
  { name: "Deep Learning A–Z",                  issuer: "Udemy", icon: "🔬", link: "https://ude.my/UC-4c341f4a-f418-4931-b6ef-d0537c2a8887" },
  { name: "PyTorch for Deep Learning Bootcamp", issuer: "Udemy", icon: "🔥", link: "https://www.udemy.com/certificate/UC-53544406-e022-40e0-8782-0777cf77c2fc/" },
];

const CONTACT = [
  { label: "Phone",    val: "+91 98700 83301",                            href: "tel:+919870083301",                                       icon: "📱" },
  { label: "Email",   val: "dhananjaykarena@gmail.com",                   href: "mailto:dhananjaykarena@gmail.com",                        icon: "✉️" },
  { label: "LinkedIn",val: "linkedin.com/in/dhananjay-karena-547578339", href: "https://www.linkedin.com/in/dhananjay-karena-547578339",  icon: "💼" },
  { label: "Location",val: "Ranavav, Porbandar, Gujarat, India",          href: null,                                                      icon: "📍" },
];

// ── MOBILE HOOK ───────────────────────────────────────────────────────────────
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return isMobile;
}

// ── NEURAL CANVAS BG ──────────────────────────────────────────────────────────
function NeuralBg() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    let id;
    const resize = () => { c.width = c.offsetWidth; c.height = c.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);
    const nodes = Array.from({ length: 60 }, () => ({
      x: Math.random() * c.width, y: Math.random() * c.height,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.8 + 0.8, p: Math.random() * Math.PI * 2,
    }));
    const draw = () => {
      c.width = c.offsetWidth;
      ctx.clearRect(0, 0, c.width, c.height);
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy; n.p += 0.03;
        if (n.x < 0 || n.x > c.width)  n.vx *= -1;
        if (n.y < 0 || n.y > c.height) n.vy *= -1;
      });
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 120) {
            ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(251,191,36,${(1 - d / 120) * 0.15})`; ctx.lineWidth = 0.7; ctx.stroke();
          }
        }
      }
      nodes.forEach(n => {
        const glow = Math.sin(n.p) * 0.5 + 0.5;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r + glow, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(251,191,36,${0.4 + glow * 0.35})`; ctx.fill();
      });
      id = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(id); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} style={{ position:"absolute", inset:0, width:"100%", height:"100%", pointerEvents:"none" }} />;
}

// ── TYPEWRITER ────────────────────────────────────────────────────────────────
function Typewriter({ strings, speed = 70, pause = 1800 }) {
  const [text, setText]   = useState("");
  const [idx, setIdx]     = useState(0);
  const speedRef          = useRef(speed);
  const pauseRef          = useRef(pause);
  const stringsRef        = useRef(strings);
  useEffect(() => { speedRef.current   = speed;   }, [speed]);
  useEffect(() => { pauseRef.current   = pause;   }, [pause]);
  useEffect(() => { stringsRef.current = strings; }, [strings]);
  useEffect(() => {
    let i = 0, tid;
    const type = () => {
      setText(stringsRef.current[idx].slice(0, i + 1));
      i++;
      if (i < stringsRef.current[idx].length) {
        tid = setTimeout(type, speedRef.current);
      } else {
        tid = setTimeout(() => setIdx(x => (x + 1) % stringsRef.current.length), pauseRef.current);
      }
    };
    tid = setTimeout(type, 200);
    return () => clearTimeout(tid);
  }, [idx]);
  return (
    <span>
      {text}
      <span style={{ animation:"blink 1s step-end infinite", color:"#fbbf24" }}>|</span>
    </span>
  );
}

// ── SCROLL FADE ───────────────────────────────────────────────────────────────
function Reveal({ children, delay = 0, style = {} }) {
  const [vis, setVis]  = useState(false);
  const ref            = useRef(null);
  const delayRef       = useRef(delay);
  useEffect(() => { delayRef.current = delay; }, [delay]);
  useEffect(() => {
    const el  = ref.current;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setTimeout(() => setVis(true), delayRef.current); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    if (el) obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(28px)", transition:`opacity .7s ease ${delay}ms, transform .7s ease ${delay}ms`, ...style }}>
      {children}
    </div>
  );
}

// ── SKILL NODE (glowing chip, no numeric levels) ────────────────────────────────
function SkillNode({ s, delay, isMobile }) {
  const [hov, setHov] = useState(false);
  const color = CAT_COLORS[s.cat] || "#fbbf24";
  return (
    <Reveal delay={delay} style={{ display:"inline-block" }}>
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          display:"inline-flex", alignItems:"center", gap:9,
          padding: isMobile ? "8px 14px" : "10px 18px",
          borderRadius:10,
          background: hov ? `${color}12` : "#0d0f1a",
          border:`1px solid ${hov ? color : "#1e2540"}`,
          fontFamily:"'IBM Plex Mono',monospace",
          fontSize: isMobile ? 11.5 : 12.5,
          color:"#e8e6da",
          cursor:"default",
          transform: hov ? "translateY(-3px)" : "none",
          boxShadow: hov ? `0 6px 22px ${color}2e` : "none",
          transition:"transform .25s ease, border-color .25s ease, box-shadow .25s ease, background .25s ease",
        }}
      >
        <span
          style={{
            width:7, height:7, borderRadius:"50%", background:color, flexShrink:0,
            boxShadow: hov ? `0 0 10px ${color}, 0 0 2px ${color}` : `0 0 4px ${color}88`,
            animation:"pulse 2.4s ease-in-out infinite",
            transition:"box-shadow .25s ease",
          }}
        />
        {s.name}
      </div>
    </Reveal>
  );
}

// ── PROJECT CARD ──────────────────────────────────────────────────────────────
function ProjectCard({ p, i }) {
  const [hov, setHov] = useState(false);
  const isMobile = useIsMobile();
  return (
    <Reveal delay={i * 150}>
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          background:"#0d0f1a",
          border:`1.5px solid ${hov ? p.accent : "#1e2540"}`,
          borderRadius:20,
          padding: isMobile ? "22px 18px" : "32px 30px",
          position:"relative", overflow:"hidden",
          transition:"border-color .3s, box-shadow .3s",
          boxShadow: hov ? `0 0 48px ${p.accent}22` : "none",
        }}
      >
        <div style={{ position:"absolute", top:-60, right:-60, width:180, height:180, borderRadius:"50%", background:p.accent, opacity: hov ? 0.07 : 0.025, transition:"opacity .4s", pointerEvents:"none" }} />

        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16, gap:10 }}>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ fontSize: isMobile ? 22 : 28, marginBottom:10 }}>{p.icon}</div>
            <h3 style={{ margin:0, fontSize: isMobile ? 17 : 20, fontWeight:700, color:"#f1f0e8", fontFamily:"'Syne',sans-serif", lineHeight:1.2 }}>{p.title}</h3>
            <p style={{ margin:"4px 0 0", fontSize:12, color:p.accent, fontFamily:"'IBM Plex Mono',monospace" }}>{p.subtitle}</p>
          </div>
          <div style={{ textAlign:"center", background:`${p.accent}18`, border:`1px solid ${p.accent}44`, borderRadius:12, padding: isMobile ? "8px 10px" : "10px 14px", minWidth: isMobile ? 70 : 80, flexShrink:0 }}>
            {p.highlight.split("\n").map((l, j) => (
              <div key={j} style={{ color: j===0 ? p.accent : "#888", fontSize: j===0 ? (isMobile ? 13 : 16) : 10, fontWeight: j===0 ? 700 : 400, fontFamily:"'IBM Plex Mono',monospace", lineHeight:1.3 }}>{l}</div>
            ))}
          </div>
        </div>

        <p style={{ fontSize: isMobile ? 13 : 13.5, lineHeight:1.75, color:"#8890aa", marginBottom:20 }}>{p.desc}</p>

        <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:20 }}>
          {p.tags.map(t => (
            <span key={t} style={{ fontSize:11, fontFamily:"'IBM Plex Mono',monospace", padding:"4px 12px", borderRadius:20, background:`${p.accent}15`, color:p.accent, border:`1px solid ${p.accent}33` }}>{t}</span>
          ))}
        </div>

        <div style={{ display:"flex", gap:12, flexWrap:"wrap", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
            {p.stats.map(st => (
              <span key={st} style={{ fontSize:11, color:"#555e7a", fontFamily:"'IBM Plex Mono',monospace" }}>◆ {st}</span>
            ))}
          </div>
          {p.link && (
            <a
              href={p.link} target="_blank" rel="noreferrer"
              style={{ fontSize:12, color:p.accent, fontFamily:"'IBM Plex Mono',monospace", textDecoration:"none", border:`1px solid ${p.accent}44`, borderRadius:8, padding:"6px 14px", background:`${p.accent}10`, transition:"background .2s, border-color .2s", flexShrink:0 }}
              onMouseEnter={e => { e.currentTarget.style.background = `${p.accent}25`; e.currentTarget.style.borderColor = `${p.accent}88`; }}
              onMouseLeave={e => { e.currentTarget.style.background = `${p.accent}10`; e.currentTarget.style.borderColor = `${p.accent}44`; }}
            >
              View Project →
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
}

// ── SECTION HEADING ───────────────────────────────────────────────────────────
function SectionHead({ num, title }) {
  const isMobile = useIsMobile();
  return (
    <Reveal>
      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom: isMobile ? 36 : 52 }}>
        <span style={{ fontFamily:"'IBM Plex Mono',monospace", fontSize:11, color:"#fbbf24", letterSpacing:2, whiteSpace:"nowrap" }}>{num}</span>
        <h2 style={{ margin:0, fontFamily:"'Syne',sans-serif", fontSize: isMobile ? 24 : 32, fontWeight:800, color:"#f1f0e8", letterSpacing:-0.5, whiteSpace:"nowrap" }}>{title}</h2>
        <div style={{ flex:1, height:1, background:"linear-gradient(90deg,#1e2540,transparent)" }} />
      </div>
    </Reveal>
  );
}

// ── MOBILE MENU ───────────────────────────────────────────────────────────────
function MobileMenu({ items, activeId, go, open, onClose }) {
  if (!open) return null;
  return (
    <div style={{ position:"fixed", inset:0, zIndex:300, background:"rgba(8,10,20,0.97)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:28 }}>
      <button
        onClick={onClose}
        style={{ position:"absolute", top:20, right:24, background:"none", border:"none", color:"#f1f0e8", fontSize:28, cursor:"pointer", lineHeight:1 }}
      >
        ✕
      </button>
      {items.map(n => (
        <button
          key={n.id}
          onClick={() => { go(n.id); onClose(); }}
          style={{
            background:"none", border:"none",
            color: activeId === n.id ? "#fbbf24" : "#8890aa",
            fontSize:22, fontFamily:"'Syne',sans-serif", fontWeight:700,
            cursor:"pointer", letterSpacing:1,
          }}
        >
          {n.label}
        </button>
      ))}
    </div>
  );
}

// ── MAIN ──────────────────────────────────────────────────────────────────────
export default function Portfolio() {
  const [nav, setNav]           = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile                = useIsMobile();

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 40);
    const ids = ["hero","skills","projects","certifications","contact"];
    const cur = ids.find(id => {
      const el = document.getElementById(id);
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.top <= 100 && r.bottom > 100;
    });
    if (cur) setNav(cur);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const go = id => document.getElementById(id)?.scrollIntoView({ behavior:"smooth" });

  const NAV_ITEMS = [
    { id:"hero",           label:"Home"     },
    { id:"skills",         label:"Skills"   },
    { id:"projects",       label:"Projects" },
    { id:"certifications", label:"Certs"    },
    { id:"contact",        label:"Contact"  },
  ];

  const pad = isMobile ? "0 18px" : "0 40px";
  const sectionPad = isMobile ? "60px 18px" : "90px 40px";

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=IBM+Plex+Mono:wght@400;600&display=swap');
    *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
    html { scroll-behavior:smooth; }
    body { background:#080a14; color:#f1f0e8; font-family:'IBM Plex Mono',monospace; overflow-x:hidden; }
    ::-webkit-scrollbar { width:4px; }
    ::-webkit-scrollbar-track { background:#080a14; }
    ::-webkit-scrollbar-thumb { background:#fbbf24; border-radius:2px; }
    @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
    @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
    @keyframes spin   { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
    @keyframes pulse  { 0%,100%{opacity:.3;transform:scale(1)} 50%{opacity:1;transform:scale(1.08)} }
  `;

  return (
    <>
      <style>{css}</style>

      {/* MOBILE FULLSCREEN MENU */}
      <MobileMenu items={NAV_ITEMS} activeId={nav} go={go} open={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* NAV */}
      <nav style={{
        position:"fixed", top:0, left:0, right:0, zIndex:200,
        backdropFilter:"blur(20px)",
        background: scrolled ? "rgba(8,10,20,.95)" : "transparent",
        borderBottom: scrolled ? "1px solid #1e2540" : "1px solid transparent",
        transition:"background .3s, border-color .3s",
        padding: pad,
      }}>
        <div style={{ maxWidth:1000, margin:"0 auto", height:60, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:18, letterSpacing:1 }}>
            <span style={{ color:"#fbbf24" }}>DK</span><span style={{ color:"#f1f0e8", opacity:0.4 }}>.dev</span>
          </div>

          {/* Desktop nav links */}
          {!isMobile && (
            <div style={{ display:"flex", gap:4 }}>
              {NAV_ITEMS.map(n => (
                <button key={n.id} onClick={() => go(n.id)} style={{
                  background: nav===n.id ? "#fbbf2418" : "transparent",
                  border:"none", color: nav===n.id ? "#fbbf24" : "#8890aa",
                  cursor:"pointer", fontSize:12, fontFamily:"'IBM Plex Mono',monospace",
                  fontWeight: nav===n.id ? 600 : 400, padding:"7px 16px", borderRadius:8,
                  transition:"all .2s", letterSpacing:0.5,
                }}>
                  {n.label}
                </button>
              ))}
            </div>
          )}

          {/* Hamburger */}
          {isMobile && (
            <button onClick={() => setMenuOpen(true)} style={{ background:"none", border:"none", color:"#f1f0e8", fontSize:22, cursor:"pointer", padding:"4px 8px", lineHeight:1 }}>
              ☰
            </button>
          )}
        </div>
      </nav>

      {/* HERO */}
      <section id="hero" style={{ position:"relative", minHeight:"100vh", display:"flex", alignItems:"center", overflow:"hidden" }}>
        <NeuralBg />
        <div style={{ position:"absolute", inset:0, backgroundImage:"linear-gradient(#1e254008 1px,transparent 1px),linear-gradient(90deg,#1e254008 1px,transparent 1px)", backgroundSize:"72px 72px", pointerEvents:"none" }} />
        <div style={{ position:"absolute", top:"10%", right:"8%", width: isMobile ? 200 : 360, height: isMobile ? 200 : 360, borderRadius:"50%", background:"radial-gradient(circle,#fbbf2412,transparent 70%)", pointerEvents:"none" }} />
        <div style={{ position:"absolute", bottom:"15%", left:"5%", width:220, height:220, borderRadius:"50%", background:"radial-gradient(circle,#22d3ee0a,transparent 70%)", pointerEvents:"none" }} />

        <div style={{ maxWidth:1000, margin:"0 auto", padding: isMobile ? "110px 18px 80px" : "130px 40px 100px", position:"relative", zIndex:2, width:"100%" }}>
          {/* Badge */}
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, border:"1px solid #fbbf2444", borderRadius:20, padding:"6px 14px", marginBottom:28, background:"#fbbf2410" }}>
            <div style={{ width:7, height:7, borderRadius:"50%", background:"#fbbf24", animation:"pulse 2s ease-in-out infinite", flexShrink:0 }} />
            <span style={{ fontSize: isMobile ? 9 : 11, color:"#fbbf24", letterSpacing: isMobile ? 1 : 2, fontFamily:"'IBM Plex Mono',monospace" }}>OPEN TO AI/ML INTERNSHIP/JOB</span>
          </div>

          <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(40px,10vw,88px)", fontWeight:800, lineHeight:1.05, marginBottom:16, letterSpacing:-2 }}>
            Dhananjay<br />
            <span style={{ WebkitTextStroke:"2px #fbbf24", color:"transparent" }}>Karena</span>
          </h1>

          <div style={{ height:40, marginBottom:22, display:"flex", alignItems:"center" }}>
            <span style={{ fontSize:"clamp(13px,3.5vw,20px)", color:"#8890aa", fontFamily:"'IBM Plex Mono',monospace" }}>
              <Typewriter strings={["AI / ML Engineer","Deep Learning Enthusiast","PyTorch Developer","RL Systems Builder"]} />
            </span>
          </div>

          <p style={{ maxWidth:520, fontSize: isMobile ? 13 : 15, lineHeight:1.85, color:"#6a7291", marginBottom:36, fontFamily:"'IBM Plex Mono',monospace" }}>
            IT Engineering student (Passout 2026) at V.V.P Engineering College, Rajkot. Building intelligent systems with PyTorch, deep learning, and reinforcement learning.
          </p>

          {/* CTA buttons */}
          <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:48 }}>
            <button
              onClick={() => go("projects")}
              style={{ padding: isMobile ? "12px 24px" : "14px 34px", background:"#fbbf24", border:"none", color:"#080a14", borderRadius:12, fontSize: isMobile ? 12 : 13, fontWeight:700, fontFamily:"'IBM Plex Mono',monospace", cursor:"pointer", letterSpacing:0.5, boxShadow:"0 0 36px #fbbf2444", transition:"transform .2s, box-shadow .2s" }}
              onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 4px 48px #fbbf2466"; }}
              onMouseLeave={e => { e.target.style.transform = "none"; e.target.style.boxShadow = "0 0 36px #fbbf2444"; }}
            >
              View Projects →
            </button>
            <button
              onClick={() => go("contact")}
              style={{ padding: isMobile ? "12px 24px" : "14px 34px", background:"transparent", color:"#f1f0e8", border:"1.5px solid #1e2540", borderRadius:12, fontSize: isMobile ? 12 : 13, fontFamily:"'IBM Plex Mono',monospace", cursor:"pointer", letterSpacing:0.5, transition:"border-color .2s" }}
              onMouseEnter={e => e.target.style.borderColor = "#fbbf24"}
              onMouseLeave={e => e.target.style.borderColor = "#1e2540"}
            >
              Contact Me
            </button>
          </div>

          {/* Quick stats */}
          <div style={{ display:"flex", gap: isMobile ? 16 : 32, flexWrap:"wrap" }}>
            {[["B.E. IT","VVP College"],["2026","Passout Year"],["4+","Udemy Certs"],["2","Projects"]].map(([big, small]) => (
              <div key={big} style={{ borderLeft:"2px solid #fbbf24", paddingLeft:12 }}>
                <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize: isMobile ? 18 : 22, color:"#f1f0e8" }}>{big}</div>
                <div style={{ fontSize: isMobile ? 10 : 11, color:"#555e7a", marginTop:2, letterSpacing:0.5 }}>{small}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ position:"absolute", bottom:28, left:"50%", transform:"translateX(-50%)", display:"flex", flexDirection:"column", alignItems:"center", gap:8 }}>
          <span style={{ fontSize:10, color:"#555e7a", letterSpacing:3 }}>SCROLL</span>
          <div style={{ width:1, height:36, background:"linear-gradient(#fbbf24,transparent)", animation:"pulse 2s ease-in-out infinite" }} />
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ background:"#0b0d18", borderTop:"1px solid #1e2540", borderBottom:"1px solid #1e2540" }}>
        <div style={{ maxWidth:1000, margin:"0 auto", padding: sectionPad }}>
          <SectionHead num="// 01" title="Technical Skills" />
          <div style={{ display:"flex", flexDirection:"column", gap: isMobile ? 22 : 26 }}>
            {Object.entries(GROUPED_SKILLS).map(([cat, list], gi) => (
              <div key={cat}>
                <p style={{ fontSize:11, color: CAT_COLORS[cat] || "#fbbf24", letterSpacing:2, marginBottom:12, fontFamily:"'IBM Plex Mono',monospace" }}>
                  {"// "}{cat.toUpperCase()}
                </p>
                <div style={{ display:"flex", flexWrap:"wrap", gap: isMobile ? 8 : 10 }}>
                  {list.map((s, i) => (
                    <SkillNode key={s.name} s={s} delay={(gi * 3 + i) * 70} isMobile={isMobile} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <Reveal delay={300}>
            <div style={{ marginTop:40, paddingTop:32, borderTop:"1px solid #1e2540" }}>
              <p style={{ fontSize:11, color:"#555e7a", letterSpacing:2, marginBottom:16 }}>{"// TOOLS & ENVIRONMENT"}</p>
              <div style={{ display:"flex", flexWrap:"wrap", gap:10 }}>
                {["VS Code","Google Colab","Jupyter Notebook","Spyder","Git / GitHub"].map(t => (
                  <span key={t} style={{ fontSize: isMobile ? 11 : 12, fontFamily:"'IBM Plex Mono',monospace", padding: isMobile ? "6px 12px" : "8px 18px", borderRadius:8, border:"1px solid #1e2540", color:"#8890aa", background:"#0d0f1a" }}>{t}</span>
                ))}
              </div>
              <div style={{ marginTop:18 }}>
                <p style={{ fontSize:11, color:"#555e7a", letterSpacing:2, marginBottom:12 }}>{"// SOFT SKILLS"}</p>
                <div style={{ display:"flex", flexWrap:"wrap", gap:10 }}>
                  {["Communication","Problem Solving","Teamwork"].map(t => (
                    <span key={t} style={{ fontSize: isMobile ? 11 : 12, fontFamily:"'IBM Plex Mono',monospace", padding: isMobile ? "6px 12px" : "8px 18px", borderRadius:8, border:"1px solid #fbbf2433", color:"#fbbf24", background:"#fbbf2410" }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <div style={{ maxWidth:1000, margin:"0 auto", padding: sectionPad }}>
          <SectionHead num="// 02" title="Projects" />
          <div style={{ display:"grid", gridTemplateColumns:"1fr", gap:24 }}>
            {PROJECTS.map((p, i) => <ProjectCard key={p.title} p={p} i={i} />)}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section style={{ background:"#0b0d18", borderTop:"1px solid #1e2540", borderBottom:"1px solid #1e2540" }}>
        <div style={{ maxWidth:1000, margin:"0 auto", padding: sectionPad }}>
          <SectionHead num="// 03" title="Education" />
          <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
            {[
              { degree:"B.E. – Information Technology", inst:"V.V.P Engineering College, Rajkot", year:"2022 – Passout 2026", active:true  },
              { degree:"12th Science (HSC)",             inst:"Bhavsinhiji Highschool, Porbandar", year:"Passed May 2022",        active:false },
            ].map((e, i) => (
              <Reveal key={i} delay={i * 150}>
                <div style={{ display:"flex", background:"#0d0f1a", border:`1.5px solid ${e.active ? "#fbbf2444" : "#1e2540"}`, borderRadius:16, overflow:"hidden" }}>
                  <div style={{ width:5, background: e.active ? "#fbbf24" : "#1e2540", flexShrink:0 }} />
                  <div style={{ padding: isMobile ? "18px 16px" : "24px 28px", flex:1, minWidth:0 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:8, marginBottom:8, alignItems:"flex-start" }}>
                      <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize: isMobile ? 14 : 17, fontWeight:700, color:"#f1f0e8", flex:1, minWidth:0 }}>{e.degree}</h3>
                      <span style={{ fontSize:10, color: e.active ? "#fbbf24" : "#555e7a", fontFamily:"'IBM Plex Mono',monospace", border:`1px solid ${e.active ? "#fbbf2444" : "#1e2540"}`, padding:"3px 10px", borderRadius:6, whiteSpace:"nowrap", flexShrink:0 }}>{e.year}</span>
                    </div>
                    <p style={{ fontSize: isMobile ? 12 : 13, color:"#8890aa", fontFamily:"'IBM Plex Mono',monospace" }}>{e.inst}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications">
        <div style={{ maxWidth:1000, margin:"0 auto", padding: sectionPad }}>
          <SectionHead num="// 04" title="Certifications" />
          <div style={{ display:"grid", gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(auto-fit,minmax(220px,1fr))", gap: isMobile ? 12 : 18 }}>
            {CERTS.map((c, i) => (
              <Reveal key={c.name} delay={i * 100}>
                <a href={c.link} target="_blank" rel="noreferrer" style={{ textDecoration:"none", display:"block", height:"100%" }}>
                  <div
                    style={{ background:"#0d0f1a", border:"1px solid #1e2540", borderRadius:16, padding: isMobile ? "18px 14px" : "24px 22px", transition:"border-color .3s, box-shadow .3s, transform .2s", cursor:"pointer", height:"100%" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor="#fbbf2466"; e.currentTarget.style.boxShadow="0 0 30px #fbbf2415"; e.currentTarget.style.transform="translateY(-3px)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor="#1e2540"; e.currentTarget.style.boxShadow="none"; e.currentTarget.style.transform="none"; }}
                  >
                    <div style={{ fontSize: isMobile ? 22 : 28, marginBottom:10, animation:"float 4s ease-in-out infinite", animationDelay:`${i * 0.4}s`, display:"inline-block" }}>{c.icon}</div>
                    <h4 style={{ fontFamily:"'Syne',sans-serif", fontSize: isMobile ? 12 : 14, fontWeight:700, color:"#f1f0e8", lineHeight:1.4, marginBottom:8 }}>{c.name}</h4>
                    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:6, marginTop:10 }}>
                      <span style={{ fontSize:10, color:"#fbbf24", fontFamily:"'IBM Plex Mono',monospace", background:"#fbbf2415", border:"1px solid #fbbf2433", padding:"2px 8px", borderRadius:6 }}>{c.issuer}</span>
                      <span style={{ fontSize:10, color:"#555e7a", fontFamily:"'IBM Plex Mono',monospace" }}>View ↗</span>
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ background:"#0b0d18", borderTop:"1px solid #1e2540" }}>
        <div style={{ maxWidth:1000, margin:"0 auto", padding: isMobile ? "60px 18px 60px" : "90px 40px 80px" }}>
          <SectionHead num="// 05" title="Get In Touch" />
          <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit,minmax(300px,1fr))", gap: isMobile ? 32 : 48 }}>
            <Reveal>
              <div>
                <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize: isMobile ? 26 : 34, fontWeight:800, lineHeight:1.2, marginBottom:16, color:"#f1f0e8" }}>
                  Looking for an<br /><span style={{ color:"#fbbf24" }}>AI/ML Internship/JOB</span>
                </h3>
                <p style={{ fontSize: isMobile ? 12 : 13, lineHeight:1.9, color:"#6a7291", fontFamily:"'IBM Plex Mono',monospace" }}>
                  IT student (Passout 2026) actively seeking internship opportunities where I can apply deep learning, PyTorch, and AI systems knowledge to solve real-world problems. Let's connect!
                </p>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                {CONTACT.map(({ label, val, href, icon }) => (
                  <div
                    key={label}
                    style={{ display:"flex", alignItems:"center", gap:14, padding: isMobile ? "14px 14px" : "16px 20px", borderRadius:14, background:"#0d0f1a", border:"1px solid #1e2540", transition:"border-color .2s" }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = "#fbbf2444"}
                    onMouseLeave={e => e.currentTarget.style.borderColor = "#1e2540"}
                  >
                    <span style={{ fontSize:18, width:26, textAlign:"center", flexShrink:0 }}>{icon}</span>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontSize:9, color:"#555e7a", fontFamily:"'IBM Plex Mono',monospace", marginBottom:2, letterSpacing:1 }}>{label.toUpperCase()}</div>
                      {href ? (
                        <a
                          href={href} target="_blank" rel="noreferrer"
                          style={{ fontSize: isMobile ? 11 : 13, color:"#f1f0e8", textDecoration:"none", fontFamily:"'IBM Plex Mono',monospace", wordBreak:"break-all", display:"block" }}
                          onMouseEnter={e => e.target.style.color = "#fbbf24"}
                          onMouseLeave={e => e.target.style.color = "#f1f0e8"}
                        >
                          {val}
                        </a>
                      ) : (
                        <span style={{ fontSize: isMobile ? 11 : 13, color:"#f1f0e8", fontFamily:"'IBM Plex Mono',monospace" }}>{val}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
