"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { siteContent } from "@/lib/content";

/* ─── Hooks ─── */

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

/* ─── Card artifact: Node Network ─── */

function SystemsMap() {
  return (
    <div className="lab__artifact lab__artifact--systems" aria-hidden="true">
      <svg viewBox="0 0 280 160" fill="none" className="lab__artifact-svg">
        <circle cx="80" cy="60" r="18" className="lab__sys-node lab__sys-node--a" />
        <circle cx="200" cy="50" r="14" className="lab__sys-node lab__sys-node--b" />
        <circle cx="140" cy="110" r="22" className="lab__sys-node lab__sys-node--c" />
        <circle cx="60" cy="120" r="10" className="lab__sys-node lab__sys-node--d" />
        <circle cx="220" cy="110" r="12" className="lab__sys-node lab__sys-node--e" />
        <line x1="80" y1="60" x2="200" y2="50" className="lab__sys-edge" />
        <line x1="80" y1="60" x2="140" y2="110" className="lab__sys-edge" />
        <line x1="200" y1="50" x2="140" y2="110" className="lab__sys-edge" />
        <line x1="80" y1="60" x2="60" y2="120" className="lab__sys-edge" />
        <line x1="200" y1="50" x2="220" y2="110" className="lab__sys-edge" />
        <line x1="140" y1="110" x2="60" y2="120" className="lab__sys-edge" />
        <line x1="140" y1="110" x2="220" y2="110" className="lab__sys-edge" />
      </svg>
    </div>
  );
}

/* ─── Card artifact: Code Editor ─── */

const snippet = `// component thinking
interface SystemNode {
  id: string;
  edges: Edge[];
  state: NodeState;
}

function resolve(n: SystemNode) {
  return n.edges
    .filter(e => e.active)
    .map(e => e.target);
}`;

function CodeBlock() {
  const [lines] = useState(snippet.split("\n"));
  return (
    <div className="lab__artifact lab__artifact--code" aria-hidden="true">
      <div className="lab__code-header">
        <span className="lab__code-dot lab__code-dot--red" />
        <span className="lab__code-dot lab__code-dot--yellow" />
        <span className="lab__code-dot lab__code-dot--green" />
      </div>
      <pre className="lab__code-body">
        {lines.map((line, i) => (
          <span key={i} className="lab__code-line">
            <span className="lab__code-num">{String(i + 1).padStart(2, " ")}</span>
            <span>{line || "\u00A0"}</span>
          </span>
        ))}
        <span className="lab__code-cursor" aria-hidden="true" />
      </pre>
    </div>
  );
}

/* ─── Card artifact: Decision Flow ─── */

function FlowDiagram() {
  return (
    <div className="lab__artifact lab__artifact--flow" aria-hidden="true">
      <svg viewBox="0 0 280 80" fill="none" className="lab__artifact-svg">
        <rect x="4" y="20" width="60" height="40" rx="6" className="lab__flow-node" />
        <rect x="110" y="20" width="60" height="40" rx="6" className="lab__flow-node lab__flow-node--b" />
        <rect x="216" y="20" width="60" height="40" rx="6" className="lab__flow-node lab__flow-node--c" />
        <path d="M64 40h46" className="lab__flow-arrow" strokeDasharray="3 3" />
        <path d="M170 40h46" className="lab__flow-arrow lab__flow-arrow--b" strokeDasharray="3 3" />
        <text x="34" y="44" className="lab__flow-label" textAnchor="middle" fontFamily="monospace">diverge</text>
        <text x="140" y="44" className="lab__flow-label" textAnchor="middle" fontFamily="monospace">explore</text>
        <text x="246" y="44" className="lab__flow-label" textAnchor="middle" fontFamily="monospace">decide</text>
      </svg>
    </div>
  );
}

/* ─── Card artifact: Notebook ─── */

function Notebook() {
  return (
    <div className="lab__artifact lab__artifact--notebook" aria-hidden="true">
      <svg viewBox="0 0 280 160" fill="none" className="lab__artifact-svg">
        <rect x="20" y="10" width="240" height="140" rx="4" className="lab__notebook-page" />
        <line x1="50" y1="30" x2="250" y2="30" className="lab__notebook-line" />
        <line x1="50" y1="50" x2="250" y2="50" className="lab__notebook-line" />
        <line x1="50" y1="70" x2="250" y2="70" className="lab__notebook-line" />
        <line x1="50" y1="90" x2="250" y2="90" className="lab__notebook-line" />
        <line x1="50" y1="110" x2="180" y2="110" className="lab__notebook-line" />
        <line x1="34" y1="30" x2="34" y2="110" className="lab__notebook-margin" />
        <circle cx="34" cy="60" r="2" className="lab__notebook-dot" />
        <circle cx="34" cy="80" r="2" className="lab__notebook-dot" />
        <path d="M240 24 Q248 24 248 30 Q248 36 240 36" className="lab__notebook-fold" />
      </svg>
    </div>
  );
}

/* ─── Card artifact: Commit Log ─── */

function CommitLog() {
  return (
    <div className="lab__artifact lab__artifact--commits" aria-hidden="true">
      <svg viewBox="0 0 280 160" fill="none" className="lab__artifact-svg">
        <circle cx="28" cy="28" r="4" className="lab__commit-dot lab__commit-dot--a" />
        <line x1="28" y1="32" x2="28" y2="140" className="lab__commit-line" />
        <circle cx="28" cy="50" r="3" className="lab__commit-dot" />
        <circle cx="28" cy="76" r="3" className="lab__commit-dot" />
        <circle cx="28" cy="102" r="3" className="lab__commit-dot" />
        <circle cx="28" cy="128" r="3" className="lab__commit-dot" />
        <text x="44" y="32" className="lab__commit-text" fontFamily="monospace">feat: add design token explorer</text>
        <text x="44" y="54" className="lab__commit-text lab__commit-text--dim" fontFamily="monospace">refactor: simplify grid system</text>
        <text x="44" y="80" className="lab__commit-text lab__commit-text--dim" fontFamily="monospace">docs: document component API</text>
        <text x="44" y="106" className="lab__commit-text lab__commit-text--dim" fontFamily="monospace">fix: correct spacing token scale</text>
        <text x="44" y="132" className="lab__commit-text lab__commit-text--dim" fontFamily="monospace">chore: update dependencies</text>
      </svg>
    </div>
  );
}

const artifactMap: Record<string, React.ReactNode> = {
  systems: <SystemsMap />,
  engineering: <CodeBlock />,
  ai: <FlowDiagram />,
  experiments: <Notebook />,
  notes: <CommitLog />,
};

/* ─── Phase helpers ─── */

type Phase = "idle" | "blueprint" | "nodes" | "connectors" | "notes" | "cards";
const PHASE_ORDER: Phase[] = ["idle", "blueprint", "nodes", "connectors", "notes", "cards"];

/* ─── Main ─── */

export function Lab() {
  const ref = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const resumeTimer = useRef<ReturnType<typeof setTimeout>>();
  const reduced = useReducedMotion();

  const phaseIndex = PHASE_ORDER.indexOf(phase);
  const atLeast = (p: Phase) => phaseIndex >= PHASE_ORDER.indexOf(p);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!entered || reduced) {
      if (entered) setPhase("cards");
      return;
    }
    const t1 = setTimeout(() => setPhase("blueprint"), 80);
    const t2 = setTimeout(() => setPhase("nodes"), 200);
    const t3 = setTimeout(() => setPhase("connectors"), 320);
    const t4 = setTimeout(() => setPhase("notes"), 440);
    const t5 = setTimeout(() => setPhase("cards"), 560);
    return () => {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5);
    };
  }, [entered, reduced]);

  useEffect(() => {
    const bg = bgRef.current;
    if (!bg || reduced) return;
    let raf: number, cx = 0, cy = 0, tx = 0, ty = 0;
    const onMouse = (e: MouseEvent) => {
      const rect = bg.getBoundingClientRect();
      tx = ((e.clientX - rect.left) / rect.width - 0.5) * 24;
      ty = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    };
    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      bg.style.setProperty("--px", String(cx));
      bg.style.setProperty("--py", String(cy));
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMouse);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMouse);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const handleCardEnter = useCallback((_i: number) => {
    setHoveredCard(_i);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
  }, []);

  const handleCardLeave = useCallback(() => {
    resumeTimer.current = setTimeout(() => setHoveredCard(null), 3000);
  }, []);

  const { heading, intro, modules } = siteContent.lab;

  return (
    <section id="lab" ref={ref} className={`lab${entered ? " lab--entered" : ""}`} aria-label="Lab">
      <div ref={bgRef} className="lab__bg-layers" aria-hidden="true">
        <div className={`lab__layer lab__layer--blueprint${atLeast("blueprint") ? " lab__layer--visible" : ""}`}>
          <div className="lab__blueprint-grid" />
          <div className="lab__blueprint-arch" />
        </div>

        <div className={`lab__layer lab__layer--nodes${atLeast("nodes") ? " lab__layer--visible" : ""}`}>
          <div className="lab__node-graph">
            <span className="lab__node" style={{ top: "28%", left: "25%", width: 12, height: 12, animationDelay: "0s" }} />
            <span className="lab__node" style={{ top: "18%", left: "68%", width: 9, height: 9, animationDelay: "0.9s" }} />
            <span className="lab__node" style={{ top: "55%", left: "35%", width: 16, height: 16, animationDelay: "1.8s" }} />
            <span className="lab__node" style={{ top: "60%", left: "78%", width: 7, height: 7, animationDelay: "2.7s" }} />
            <span className="lab__node" style={{ top: "82%", left: "20%", width: 11, height: 11, animationDelay: "3.6s" }} />
            <div className="lab__node-edge" style={{ top: "28%", left: "31%", width: "37%", "--edge-rotate": "-8deg" } as React.CSSProperties} />
            <div className="lab__node-edge" style={{ top: "34%", left: "25%", width: "22%", "--edge-rotate": "55deg" } as React.CSSProperties} />
            <div className="lab__node-edge" style={{ top: "31%", left: "68%", width: "28%", "--edge-rotate": "45deg" } as React.CSSProperties} />
            <div className="lab__node-edge" style={{ top: "62%", left: "35%", width: "14%", "--edge-rotate": "-20deg" } as React.CSSProperties} />
            <div className="lab__node-edge" style={{ top: "65%", left: "55%", width: "23%", "--edge-rotate": "10deg" } as React.CSSProperties} />
            <div className="lab__node-edge" style={{ top: "85%", left: "20%", width: "16%", "--edge-rotate": "65deg" } as React.CSSProperties} />
          </div>
        </div>

        <div className={`lab__layer lab__layer--connectors${atLeast("connectors") ? " lab__layer--visible" : ""}`}>
          <div className="lab__connector" style={{ top: "8%", left: "5%", width: "35%", "--conn-rotate": "-4deg" } as React.CSSProperties} />
          <div className="lab__connector" style={{ top: "38%", left: "2%", width: "22%", "--conn-rotate": "2deg" } as React.CSSProperties} />
          <div className="lab__connector" style={{ top: "65%", left: "4%", width: "28%", "--conn-rotate": "-1deg" } as React.CSSProperties} />
          <div className="lab__wireframe" style={{ top: "42%", right: "3%", width: "120px", height: "80px" }} />
        </div>

        <div className={`lab__layer lab__layer--notes${atLeast("notes") ? " lab__layer--visible" : ""}`}>
          <div className="lab__sticky-note" style={{ top: "10%", right: "6%", "--note-rotate": "2deg" } as React.CSSProperties} />
          <div className="lab__sticky-note" style={{ bottom: "18%", left: "2%", "--note-rotate": "-3deg" } as React.CSSProperties} />
          <div className="lab__sticky-note lab__sticky-note--small" style={{ bottom: "8%", right: "5%", "--note-rotate": "1deg" } as React.CSSProperties} />
          <div className="lab__measure" style={{ top: "6%", left: "3%" }} />
          <div className="lab__measure lab__measure--v" style={{ bottom: "6%", right: "2%" }} />
        </div>

        {!reduced && (
          <div className="lab__ambient-cursor" aria-hidden="true" />
        )}
      </div>

      <div className="lab__inner">
        <header className="lab__header">
          <h2 className="lab__heading">{heading}</h2>
        </header>

        <p className={`lab__intro${atLeast("notes") ? " lab__intro--visible" : ""}`}>{intro}</p>

        <div className="lab__grid">
          {modules.map((mod, i) => (
            <article
              key={mod.id}
              className={`lab__module${atLeast("cards") ? " lab__module--visible" : ""}`}
              style={{ transitionDelay: `${0.48 + i * 0.12}s` }}
              onMouseEnter={() => handleCardEnter(i)}
              onMouseLeave={handleCardLeave}
            >
              <div className="lab__module-inner">
                <div className="lab__module-artifact">
                  {artifactMap[mod.id]}
                </div>
                <div className="lab__module-content">
                  <span className="lab__module-tag">{mod.tag}</span>
                  <h3 className="lab__module-title">{mod.title}</h3>
                  <p className="lab__module-body">{mod.body}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
