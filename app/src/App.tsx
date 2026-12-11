import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Check,
  CircleHelp,
  Copy,
  FileText,
  ListChecks,
  Mail,
  MessageSquare,
  Moon,
  Phone,
  Printer,
  RotateCcw,
  Route,
  Search,
  Sun,
  Wrench,
} from 'lucide-react';
import './portfolio.css';
import { EMAIL, GITHUB, LINKEDIN, PHONE } from './site';
import { FAQ } from './seo';
import { Kbd, Palette, type Command } from './Palette';

const TEL = `tel:${PHONE.replace(/[^+\d]/g, '')}`;
const BASE = import.meta.env.BASE_URL;
const RESUME = `${BASE}Mayur_Jadhav_Gen_AI_2026.pdf`;
const RESUME_DESIGNED = `${BASE}Mayur_Jadhav_Resume_Designed.pdf`;
const ATS_REPO = 'https://github.com/MayurJadhav-1998/ATS_LLM_Google_Gemini';
const ATS_DEMO = 'https://smartatsllm.streamlit.app/';
const SUPPORT_REPO = 'https://github.com/MayurJadhav-1998/Customer-Support-LLM';
const BUILT = new Date(__BUILD_DATE__).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });

const NAV: [string, string][] = [
  ['Story', 'story'],
  ['Work', 'work'],
  ['Career', 'career'],
  ['Toolbox', 'toolbox'],
  ['Contact', 'contact'],
];
const NAV_ICONS = [BookOpen, Briefcase, Route, Wrench, Mail];

const stagger = (i: number) => ({ '--i': i }) as CSSProperties;
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- hooks ---------- */
type Theme = 'dark' | 'light';

// The inline script in index.html sets data-theme before paint. Reading it through useSyncExternalStore keeps the server render ('dark') and hydration consistent.
const subscribeTheme = (onChange: () => void) => {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => mo.disconnect();
};
const getTheme = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

function useTheme() {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, (): Theme => 'dark');
  const toggle = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage unavailable, the choice just won't persist */
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#f5f7fa' : '#0b0d14');
  }, [theme]);
  return [theme, toggle] as const;
}

const noopSubscribe = () => () => {};
const getModKey = () => (/Mac|iPhone|iPad/i.test(navigator.userAgent) ? '⌘' : 'Ctrl');
const useModKey = () => useSyncExternalStore(noopSubscribe, getModKey, () => 'Ctrl');

function useActiveSection() {
  const [active, setActive] = useState('');
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight * 0.4;
      let cur = '';
      for (const [, id] of NAV) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= mid) cur = id;
      }
      setActive(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return active;
}

/* ---------- small pieces ---------- */
function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="t3 text-sm font-medium">{children}</div>;
}

function GitHubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function Out() {
  return <ArrowUpRight size={14} strokeWidth={1.5} className="inline align-[-2px]" aria-hidden />;
}

/* ---------- hero: one request, traced ---------- */
interface Scenario {
  id: string;
  tab: string;
  short: string;
  lines: { k?: string; t: string }[];
  done: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: 'question',
    tab: 'Answer a question',
    short: 'Question',
    lines: [
      { t: '$ request "revenue by region, last quarter"' },
      { k: 'orchestrate', t: 'LangGraph plan · MCP auth' },
      { k: 'retrieve', t: 'hybrid RAG · HyDE · MMR' },
      { k: 'act', t: 'Deep Agent runs the queries' },
      { k: 'guardrails', t: 'policy check passed' },
    ],
    done: 'answer grounded · 23% lower query latency',
  },
  {
    id: 'browser',
    tab: 'Work in a browser',
    short: 'Browser',
    lines: [
      { t: '$ task "download the weekly report"' },
      { k: 'orchestrate', t: 'LangGraph plan · MCP auth' },
      { k: 'act', t: 'Playwright fills the form, downloads the file' },
      { k: 'retrieve', t: 'rows parsed into the analytics pipeline' },
      { k: 'guardrails', t: 'policy check passed' },
    ],
    done: 'report synced · 40% less manual data collection',
  },
  {
    id: 'tool',
    tab: 'Call a tool',
    short: 'Tool',
    lines: [
      { t: '$ call a tool through MCP' },
      { k: 'orchestrate', t: 'LangGraph picks the tool' },
      { k: 'guardrails', t: 'authenticated · rate limit ok · encrypted channel' },
      { k: 'act', t: 'tool runs, result returned' },
      { k: 'retrieve', t: 'result added to the answer context' },
    ],
    done: 'call logged · 100% compliant across 15+ tools',
  },
];

// Each run is its own component instance (keyed by scenario and replay count), so its progress always starts at zero.
function TraceRun({ sc }: { sc: Scenario }) {
  const total = sc.lines.length + 1;
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      const id = setTimeout(() => setShown(total), 0);
      return () => clearTimeout(id);
    }
    let n = 0;
    let id: ReturnType<typeof setTimeout>;
    const tick = () => {
      n += 1;
      setShown(n);
      if (n < total) id = setTimeout(tick, 560);
    };
    id = setTimeout(tick, 500);
    return () => clearTimeout(id);
  }, [total]);

  const done = shown >= total;
  return (
    <>
      {/* every line is rendered (hidden until typed) so the card height never changes */}
      <div id="trace-panel" role="tabpanel" className="mono h-80 space-y-3 p-4 text-[13px] leading-relaxed sm:h-72 sm:p-6 sm:text-sm">
        {sc.lines.map((l, i) => (
          <div key={i} className={`grid grid-cols-[6.75rem_1fr] gap-x-3 sm:grid-cols-[8rem_1fr] sm:gap-x-4 ${i < shown ? '' : 'invisible'} ${l.k ? 't2' : 't1'}`}>
            {l.k ? (
              <>
                <span className="t3">› {l.k}</span>
                <span>{l.t}</span>
              </>
            ) : (
              <span className="col-span-2">{l.t}</span>
            )}
          </div>
        ))}
        <div className={`acc flex items-center gap-2 ${done ? '' : 'invisible'}`}>
          <Check size={16} strokeWidth={1.5} aria-hidden /> {sc.done}
        </div>
        {!done && <span className="caret" aria-hidden />}
      </div>
      <div className="t3 flex items-center justify-between border-t border-[var(--line)] px-4 py-3 text-xs sm:px-6">
        <span>Illustrative run on my stack</span>
        <span>{done ? 'Finished' : 'Running'}</span>
      </div>
    </>
  );
}

function AgentTrace() {
  const [idx, setIdx] = useState(0);
  const [run, setRun] = useState(0);

  const onKey = (e: ReactKeyboardEvent<HTMLButtonElement>, i: number) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (i + d + SCENARIOS.length) % SCENARIOS.length;
    setIdx(next);
    document.getElementById(`trace-tab-${next}`)?.focus();
  };

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] p-3">
        <div className="seg" role="tablist" aria-label="Example requests">
          {SCENARIOS.map((s, i) => (
            <button
              key={s.id}
              id={`trace-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={i === idx}
              aria-controls="trace-panel"
              tabIndex={i === idx ? 0 : -1}
              onClick={() => (i === idx ? setRun((r) => r + 1) : setIdx(i))}
              onKeyDown={(e) => onKey(e, i)}
            >
              <span className="sm:hidden">{s.short}</span>
              <span className="max-sm:hidden">{s.tab}</span>
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setRun((r) => r + 1)} className="iconbtn shrink-0" aria-label="Replay">
          <RotateCcw size={16} strokeWidth={1.5} aria-hidden />
        </button>
      </div>
      <TraceRun key={`${idx}-${run}`} sc={SCENARIOS[idx]} />
    </div>
  );
}

/* ---------- navigation ---------- */
function Nav({ active, theme, mod, onTheme, onPalette }: { active: string; theme: Theme; mod: string; onTheme: () => void; onPalette: () => void }) {
  const bar = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      el.style.transform = `scaleX(${h > 0 ? Math.min(1, window.scrollY / h) : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header className="nav">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:gap-4 sm:px-6">
        <a href="#top" className="mr-1 whitespace-nowrap text-lg font-medium tracking-tight sm:mr-2">Mayur Jadhav</a>
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV.map(([l, id]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} className="navlink">{l}</a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <button type="button" onClick={onPalette} className="jump" aria-label="Open the command palette" aria-keyshortcuts="Control+K Meta+K">
            <Search size={16} strokeWidth={1.5} aria-hidden />
            <span className="hidden sm:inline">Jump to</span>
            <span className="hidden gap-1 sm:inline-flex"><Kbd>{mod}</Kbd><Kbd>K</Kbd></span>
          </button>
          <span className="hidden items-center gap-1 sm:flex">
            <a href={GITHUB} target="_blank" rel="me noreferrer" aria-label="GitHub" className="iconbtn"><GitHubIcon /></a>
            <a href={LINKEDIN} target="_blank" rel="me noreferrer" aria-label="LinkedIn" className="iconbtn"><LinkedInIcon /></a>
          </span>
          <button type="button" onClick={onTheme} className="iconbtn" aria-label={theme === 'dark' ? 'Switch to the light theme' : 'Switch to the dark theme'}>
            {theme === 'dark' ? <Sun size={18} strokeWidth={1.5} aria-hidden /> : <Moon size={18} strokeWidth={1.5} aria-hidden />}
          </button>
          <a href={TEL} className="btn btn-primary btn-sm">Call me</a>
        </div>
      </div>
      <span ref={bar} className="progress" aria-hidden />
    </header>
  );
}

function TabBar({ active }: { active: string }) {
  return (
    <nav aria-label="Sections" className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <ul className="tabbar flex w-full max-w-sm items-center justify-between rounded-2xl p-1.5">
        {NAV.map(([l, id], i) => {
          const Icon = NAV_ICONS[i];
          const on = active === id;
          return (
            <li key={id} className="flex-1">
              <a
                href={`#${id}`}
                aria-current={on ? 'true' : undefined}
                className={`flex flex-col items-center gap-1 rounded-xl py-2 text-xs font-medium transition-colors ${on ? 'bg-[var(--raised)] text-[var(--acc-text)]' : 't3'}`}
              >
                <Icon size={18} strokeWidth={1.5} aria-hidden />
                {l}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/* ---------- hero ---------- */
function Hero({ mod }: { mod: string }) {
  return (
    <section id="top" className="mx-auto flex min-h-[100svh] max-w-7xl items-center px-6 pb-12 pt-28 md:pb-16 md:pt-32">
      <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="enter t2 mono flex items-center gap-2 text-sm" style={stagger(0)}>
            <i className="dot" /> Now building agents that can explain what they just did
          </p>
          <h1 className="h-hero enter mt-6" style={stagger(1)}>I ship AI that survives production</h1>
          <p className="lede enter mt-6" style={stagger(2)}>
            Gen AI engineer building LLM agents, RAG systems and knowledge graphs for enterprises: from secure, MCP-connected
            agents at AT&amp;T to a hybrid RAG platform that cut query latency by <span className="acc font-medium">23%</span> at Infosys.
          </p>
          <div className="enter mt-8 flex flex-wrap gap-3 md:mt-10" style={stagger(3)}>
            <a href="#contact" className="btn btn-primary">Let’s talk</a>
            <a href={RESUME} target="_blank" rel="noreferrer" className="btn btn-secondary"><FileText size={16} strokeWidth={1.5} aria-hidden /> Résumé (PDF)</a>
          </div>
          <p className="enter t3 mt-6 hidden items-center gap-2 text-sm sm:flex" style={stagger(4)}>
            Press <span className="inline-flex gap-1"><Kbd>{mod}</Kbd><Kbd>K</Kbd></span> to jump anywhere
          </p>
        </div>
        <div className="enter" style={stagger(3)}><AgentTrace /></div>
      </div>
    </section>
  );
}

function NowStrip() {
  return (
    <div className="border-y border-[var(--line)] bg-[var(--deep)]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-1 px-6 py-3 text-sm">
        <span className="flex items-center gap-2 font-medium"><i className="dot" /> Now</span>
        <span className="t2">Building secure, MCP-connected agents at AT&amp;T</span>
      </div>
    </div>
  );
}

/* ---------- Ask: a model-free "assistant" that searches the facts on this page ---------- */
interface Fact { id: string; topic: string; keys: string[]; a: string }
const FACTS: Fact[] = [
  { id: 'who', topic: 'About', keys: ['who', 'about', 'mayur', 'yourself', 'introduce', 'summary', 'background', 'engineer'], a: 'Mayur Jadhav is a Gen AI engineer. He builds agentic platforms, RAG systems and knowledge graphs for enterprises. He works at AT&T and previously worked at Infosys.' },
  { id: 'att', topic: 'AT&T', keys: ['att', 'at&t', 'current', 'now', 'today', 'role', 'job', 'working', 'employer', 'company'], a: 'Since September 2025 he has been a Gen AI Engineer at AT&T: secure MCP integrations with LangGraph, Deep Agents with adaptive pipelines, and a Playwright browser agent. The systems are private, so he walks through them on a call.' },
  { id: 'infosys', topic: 'Infosys', keys: ['infosys', 'previous', 'before', 'past', 'earlier', 'last'], a: 'From June 2024 to September 2025 he was a Gen AI Engineer at Infosys. He built a hybrid RAG platform across GCP and Azure, improved it with dynamic few-shot prompting, and built report-generation agents.' },
  { id: 'rag', topic: 'RAG', keys: ['rag', 'retrieval', 'retrieve', 'hybrid', 'search', 'hyde', 'mmr', 'rerank', 'ranking', 'vector', 'embedding', 'bigquery'], a: 'He architected a hybrid RAG platform on GCP BigQuery and Azure AI Search that cut query latency by 23%. Dynamic few-shot prompting with HyDE, MMR and LLM re-ranking added 12% accuracy in generated insights and 28% search relevance.' },
  { id: 'agents', topic: 'Agents', keys: ['agent', 'agents', 'agentic', 'deep', 'autonomous', 'langgraph', 'adaptive', 'pipeline', 'productivity', 'accuracy'], a: 'At AT&T he designed Deep Agents with autonomous decision-making and adaptive pipelines that learn from how people query: 42% higher cross-functional analytics productivity and 28% higher query accuracy on domain-specific requests.' },
  { id: 'mcp', topic: 'MCP and security', keys: ['mcp', 'model', 'context', 'protocol', 'security', 'secure', 'compliance', 'compliant', 'auth', 'authentication', 'encryption', 'guardrail', 'safe'], a: 'He secured Model Context Protocol connections with LangGraph using authentication, rate limiting and encrypted channels: 100% compliance with enterprise security standards across 15+ external tools.' },
  { id: 'browser', topic: 'Browser agent', keys: ['browser', 'playwright', 'automation', 'scrape', 'scraping', 'forms', 'web', 'reports'], a: 'He built an autonomous browser agent on Playwright and LangGraph that fills forms, scrapes data and downloads reports. It reduced manual data collection by 40% and syncs web data into analytics pipelines.' },
  { id: 'results', topic: 'Results', keys: ['result', 'results', 'impact', 'metric', 'metrics', 'numbers', 'achievement', 'delivered', 'improve', 'improved', 'latency', 'faster', 'percent'], a: 'Results: 23% lower query latency (hybrid RAG), +42% analytics productivity and +28% query accuracy (Deep Agents), 40% less manual data collection (browser agent), 100% compliance across 15+ tools (MCP), +12% insight accuracy and +28% search relevance (few-shot prompting), 15% less processing time (report agents).' },
  { id: 'stack', topic: 'Tools', keys: ['stack', 'tools', 'tool', 'tech', 'technology', 'technologies', 'skills', 'skill', 'language', 'languages', 'python', 'framework', 'langchain', 'fastapi', 'docker', 'kubernetes', 'terraform', 'neo4j', 'pinecone', 'chroma'], a: 'LangGraph, LangChain, Model Context Protocol, Deep Agents, Playwright, hybrid RAG, HyDE, MMR, Neo4j, Pinecone, ChromaDB and Azure AI Search, plus Python, FastAPI, Streamlit, Docker, Kubernetes, Terraform and CI/CD.' },
  { id: 'cloud', topic: 'Cloud', keys: ['cloud', 'gcp', 'google', 'azure', 'aws', 'multi', 'deploy', 'deployment', 'infrastructure'], a: 'He has worked on GCP and Azure for the RAG platform, and on AWS (EC2, EMR, DynamoDB, S3) for highly available application deployments.' },
  { id: 'graph', topic: 'Knowledge graphs', keys: ['graph', 'graphs', 'knowledge', 'neo4j'], a: 'Knowledge graphs are part of his retrieval work, alongside vector search with Pinecone and ChromaDB. The Shopify support project also models its workflow as a directed acyclic graph.' },
  { id: 'edu', topic: 'Education', keys: ['education', 'degree', 'school', 'university', 'college', 'study', 'studied', 'masters', 'master', 'bachelor', 'gpa', 'arlington', 'pune'], a: 'M.S. in Information Systems from the University of Texas at Arlington (GPA 3.89, 2024) and B.E. in Computer Science from the University of Pune (GPA 3.60, 2020).' },
  { id: 'awards', topic: 'Awards', keys: ['award', 'awards', 'certification', 'certified', 'certificate', 'datathon', 'hackathon', 'won', 'star', 'prize'], a: 'Infosys Certified Applied Generative AI Professional (May 2025), AI Agents in LangGraph (July 2024), first place at Datathon 2023 among 250 teams, and a Star Employee Award from the client (October 2022).' },
  { id: 'projects', topic: 'Projects', keys: ['project', 'projects', 'built', 'build', 'portfolio', 'shopify', 'support', 'customer', 'ats', 'resume', 'optimizer', 'demo', 'github', 'code'], a: 'Two public projects: a Shopify customer-support system (multi-agent LLM workflow as a DAG, RAG, Whisper transcription) and an AI résumé optimizer that lifted ATS match rates by 50%. Both have code on GitHub, and the optimizer has a live demo.' },
  { id: 'early', topic: 'Early career', keys: ['xoriant', 'early', 'angular', 'spring', 'full', 'fullstack', 'web', 'developer', 'webster', 'portal', 'accord', 'java'], a: 'At Xoriant (2020 to 2022) he led an internal portal for ACCORD Group with Angular, Spring Boot, MySQL and REST APIs on AWS. Before that he built client websites at Webster Solutions.' },
  { id: 'contact', topic: 'Contact', keys: ['contact', 'reach', 'email', 'call', 'phone', 'number', 'linkedin', 'message', 'hire', 'hiring', 'talk', 'interview'], a: 'Call +1 (682) 374-5375, email mayurjadhavsm@gmail.com, or message him on LinkedIn at linkedin.com/in/mayurjv.' },
];
const STOP = new Set(['a', 'an', 'the', 'is', 'are', 'was', 'were', 'do', 'does', 'did', 'you', 'your', 'he', 'his', 'him', 'me', 'my', 'i', 'of', 'to', 'in', 'on', 'for', 'and', 'or', 'with', 'about', 'tell', 'what', 'how', 'can', 'which', 'has', 'have', 'it', 'this', 'that', 'any', 'been', 'be']);
const WEAK = new Set(['agent', 'build', 'built', 'work', 'result', 'role', 'tool', 'project']);
const SUGGEST = ['What did you do with RAG?', 'How do you keep agents secure?', 'What results have you delivered?', 'Which clouds do you use?', 'How can I reach you?'];

function tokens(q: string): string[] {
  return q.toLowerCase().replace(/&/g, ' and ').split(/[^a-z0-9]+/).filter((w) => w && !STOP.has(w)).map((w) => (w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w));
}
function answerFor(q: string): Fact[] {
  const t = tokens(q);
  const scored = FACTS.map((f) => {
    const keys = new Set(f.keys.map((k) => (k.length > 3 && k.endsWith('s') ? k.slice(0, -1) : k)));
    return { f, n: t.reduce((sum, w) => sum + (keys.has(w) ? (WEAK.has(w) ? 0.5 : 1) : 0), 0) };
  }).filter((x) => x.n > 0).sort((a, b) => b.n - a.n);
  return scored.slice(0, 3).map((x) => x.f);
}

const STEPS = ['orchestrate', 'retrieve', 'act', 'guardrails'];

function Ask() {
  const [input, setInput] = useState('');
  const [run, setRun] = useState<{ q: string; hits: Fact[] } | null>(null);
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hits = run?.hits ?? [];
  const text = hits[0]?.a ?? 'I only answer from the facts published on this page, and I have nothing on that one. Call or email Mayur and ask him directly.';
  const words = text.split(' ');

  useEffect(() => {
    if (!run) return;
    if (prefersReducedMotion()) { setStep(5); setTyped(words.length); return; }
    if (step < 5) { timer.current = setTimeout(() => setStep(step + 1), step === 0 ? 150 : 420); }
    else if (typed < words.length) { timer.current = setTimeout(() => setTyped(typed + 1), 28); }
    return () => clearTimeout(timer.current);
  }, [run, step, typed, words.length]);

  const ask = (q: string) => {
    const clean = q.trim();
    if (!clean) return;
    clearTimeout(timer.current);
    setInput(clean);
    setStep(0);
    setTyped(0);
    setRun({ q: clean, hits: answerFor(clean) });
  };
  const lines = [
    `parsing question · ${tokens(run?.q ?? '').length} key terms`,
    hits.length ? `matched ${hits.map((h) => h.topic).join(', ')}` : 'no matching facts found',
    hits.length ? `composing from ${hits[0].topic}` : 'nothing to compose',
    'answer limited to published facts',
  ];
  const finished = run && step >= 5 && typed >= words.length;
  const resultRef = useRef<HTMLDivElement>(null);

  // on phones the answer can land below the keyboard or the fold, so bring it into view when a question is asked
  useEffect(() => {
    if (run) resultRef.current?.scrollIntoView({ block: 'nearest' });
  }, [run]);

  return (
    <section id="ask" className="sec mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] lg:gap-16">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <Eyebrow>Ask</Eyebrow>
        <h2 className="h-sec mt-4">Ask my résumé a question</h2>
        <p className="lede mt-4">
          This searches the facts on this page and answers from them. No AI model runs here, so it can’t make anything up.
        </p>
      </div>
      <div className="min-w-0">
        <form className="flex flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
          <label htmlFor="ask-input" className="sr-only">Your question</label>
          <input
            id="ask-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. What did you build with RAG?"
            autoComplete="off"
            enterKeyHint="send"
            className="field sm:flex-1"
          />
          <button type="submit" className="btn btn-primary">Ask</button>
        </form>
        <div className="hscroll mt-4">
          {SUGGEST.map((q) => (
            <button key={q} type="button" onClick={() => ask(q)} className="chipbtn">{q}</button>
          ))}
        </div>

        <div ref={resultRef} className={`card mt-6 scroll-mb-28 scroll-mt-24 md:scroll-mb-8 ${run ? 'min-h-64' : ''}`} aria-live="polite">
          {!run ? (
            <p className="t3 p-5 text-sm">Pick a question or type your own. You’ll see each step it takes, then the answer.</p>
          ) : (
            <div className="p-5 sm:p-6">
              <div className="mono t3 space-y-1.5 text-[13px] sm:text-sm">
                <div className="t1 break-words">$ ask &quot;{run.q}&quot;</div>
                {STEPS.map((n, i) => (
                  <div key={n} className={i < step ? '' : 'invisible'}>› {n.padEnd(11, '\u00a0')} {lines[i]}</div>
                ))}
              </div>
              <p className="mt-6 max-w-2xl text-lg leading-snug sm:text-xl">
                {words.slice(0, typed).join(' ')}
                {step >= 5 && typed < words.length && <span className="caret" aria-hidden />}
              </p>
              {finished && (
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                  {hits.length > 1 && <span className="t3">Related:</span>}
                  {hits.slice(1).map((h) => (
                    <button key={h.id} type="button" onClick={() => ask(h.topic)} className="ulink acc py-1 font-medium">{h.topic}</button>
                  ))}
                  {!hits.length && <a href={TEL} className="ulink acc font-medium">Call Mayur</a>}
                  {hits.length > 0 && <span className="t3">Source: {hits[0].topic} on this page</span>}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- story: the numbers, told as sentences ---------- */
// [text, isNumber]; numbers are the figures worth remembering
const STORY: [string, boolean][] = [
  ['At AT&T I build agents that learn how people query: analytics productivity', false],
  ['up 42%,', true],
  ['query accuracy', false],
  ['up 28%,', true],
  ['plus a browser agent that cut manual data collection by', false],
  ['40%.', true],
  ['At Infosys, a hybrid RAG platform across GCP and Azure answered queries', false],
  ['23% faster,', true],
  ['and few-shot prompting with re-ranking lifted search relevance', false],
  ['28%.', true],
  ['Before that I led an internal portal at Xoriant on Angular, Spring Boot and AWS. In 2023 my team took', false],
  ['first place out of 250', true],
  ['at Datathon.', false],
];

const STORY_WORDS = STORY.flatMap(([text, num]) =>
  text.split(' ').filter(Boolean).map((w) => ({ w, num })),
);

function Story() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setLit(STORY_WORDS.length);
      return;
    }
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // starts as the paragraph enters the lower third, finishes as its end reaches mid-screen
      const p = (vh * 0.8 - r.top) / (r.height + vh * 0.8 - vh * 0.45);
      setLit(Math.round(Math.min(1, Math.max(0, p)) * STORY_WORDS.length));
    };
    // one update per frame, and React skips the render when the lit count hasn't changed
    let raf = 0;
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="story" className="sec mx-auto max-w-5xl px-6">
      <Eyebrow>The short version</Eyebrow>
      <p className="mt-4 text-lg font-medium">Software since 2020. Gen AI at AT&amp;T and Infosys.</p>
      <p ref={ref} className="story mt-8">
        {STORY_WORDS.map(({ w, num }, i) => (
          <span key={i} className={`sw ${num ? 'num' : ''} ${i < lit ? 'lit' : ''}`}>{w}{' '}</span>
        ))}
      </p>
    </section>
  );
}

/* ---------- results: every number with its proof ---------- */
const RESULTS: { n: string; claim: string; who: string; what: string; stack: string[]; links?: [string, string][] }[] = [
  { n: '23%', claim: 'lower query latency', who: 'Infosys · Gen AI Engineer · 2024–2025', what: 'A hybrid RAG platform across GCP and Azure, built on BigQuery and Azure AI Search.', stack: ['Hybrid RAG', 'BigQuery', 'Azure AI Search'] },
  { n: '+42%', claim: 'cross-functional analytics productivity', who: 'AT&T · Gen AI Engineer · 2025–now', what: 'Deep Agents with autonomous decision-making and adaptive pipelines that learn from how people query.', stack: ['Deep Agents', 'LangGraph'] },
  { n: '+28%', claim: 'query accuracy on domain-specific requests', who: 'AT&T · Gen AI Engineer · 2025–now', what: 'The same Deep Agents system: adaptive pipelines tuned on real query behavior.', stack: ['Deep Agents', 'LangGraph'] },
  { n: '40%', claim: 'less manual data collection', who: 'AT&T · Gen AI Engineer · 2025–now', what: 'A Playwright browser agent on LangGraph that fills forms, scrapes pages and downloads reports.', stack: ['Playwright', 'LangGraph'] },
  { n: '100%', claim: 'compliance across 15+ tools', who: 'AT&T · Gen AI Engineer · 2025–now', what: 'Secured Model Context Protocol connections with authentication, rate limiting and encrypted channels.', stack: ['MCP', 'LangGraph'] },
  { n: '+12%', claim: 'accuracy in generated insights', who: 'Infosys · Gen AI Engineer · 2024–2025', what: 'Dynamic few-shot prompting with HyDE, MMR and LLM re-ranking.', stack: ['HyDE', 'MMR', 'LLM re-ranking'] },
  { n: '+50%', claim: 'ATS match rate in my résumé optimizer', who: 'Personal project · public code and a live demo', what: 'Keyword analysis and rewrite suggestions with OpenAI and Gemini Pro. You can run it yourself and check.', stack: ['OpenAI', 'Gemini Pro', 'Streamlit'], links: [['Live demo', ATS_DEMO], ['Code', ATS_REPO]] },
];

function CountUp({ value }: { value: string }) {
  const m = value.match(/^([+]?)(\d+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState<number | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !m) return;
    const end = Number(m[2]);
    if (prefersReducedMotion()) { setN(end); return; }
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / 1100);
        setN(Math.round(end * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  if (!m) return <>{value}</>;
  return <span ref={ref} className="tabular-nums">{m[1]}{n ?? m[2]}{m[3]}</span>;
}

function Results() {
  const [open, setOpen] = useState<number[]>([]);
  return (
    <section id="results" className="sec mx-auto max-w-7xl px-6">
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_minmax(0,32rem)] lg:gap-20">
        <div className="lg:sticky lg:top-28">
          <Eyebrow>Results</Eyebrow>
          <h2 className="h-sec mt-4 max-w-xl">Every number comes with its proof</h2>
          <p className="lede mt-4">
            Open a line to see the system behind the result and where it ran. The private ones, I’ll walk you through on a call.
          </p>
          <a href={TEL} className="ulink acc mt-6 inline-block font-medium">Call to hear the details <Out /></a>
        </div>

        <div className="card">
          <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-3 text-xs">
            <span className="t3">What changed</span>
            <span className="t3">Impact</span>
          </div>
          <ul className="px-5">
            {RESULTS.map((r, i) => {
              const on = open.includes(i);
              return (
                <li key={r.n + r.claim} className={`job border-b border-[var(--line)] last:border-b-0 ${on ? 'open' : ''}`}>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`result-${i}`}
                    onClick={() => setOpen((o) => (on ? o.filter((x) => x !== i) : [...o, i]))}
                    className="flex min-h-14 w-full items-center gap-3 py-3 text-left"
                  >
                    <span className="job-title flex-1 text-sm leading-snug sm:text-base">{r.claim}</span>
                    <span className="acc shrink-0 text-right text-xl font-medium"><CountUp value={r.n} /></span>
                    <span className="plus t3 flex size-8 shrink-0 items-center justify-center text-xl leading-none" aria-hidden>+</span>
                  </button>
                  <div id={`result-${i}`} className={`panel ${on ? 'open' : ''}`}>
                    <div>
                      <div className="pb-4 pr-11 text-sm leading-relaxed">
                        <div className="t3">{r.who}</div>
                        <p className="t2 mt-2">{r.what}</p>
                        <div className="mono t3 mt-3 text-xs">{r.stack.join(' · ')}</div>
                        {r.links && (
                          <div className="mt-3 flex gap-4 font-medium">
                            {r.links.map(([l, h]) => <a key={l} href={h} target="_blank" rel="noreferrer" className="ulink acc">{l} <Out /></a>)}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="t3 border-t border-[var(--line)] px-5 py-4 text-sm">
            {RESULTS.length} results. AT&amp;T and Infosys systems are private, so I walk through those on a call.
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- work ---------- */
function Node({ title, note, mark = false }: { title: string; note: string; mark?: boolean }) {
  return (
    <div className={`rounded-lg border px-3 py-2 ${mark ? 'border-[var(--acc)] bg-[var(--raised)]' : 'border-[var(--line-strong)] bg-[var(--card)]'}`}>
      <div className="text-sm font-medium leading-tight">{title}</div>
      <div className="mono t3 mt-1 text-xs leading-snug">{note}</div>
    </div>
  );
}

const Down = () => <div className="t3 flex justify-center py-1" aria-hidden><ArrowDown size={16} strokeWidth={1.5} /></div>;

function SupportDiagram() {
  return (
    <div className="p-5 sm:p-6" role="img" aria-label="Support graph: greeting, identify user, authenticated user, then retrieval from a knowledge base or a call request that ends in a ticket summary">
      <Node title="Greeting" note="asks for email or phone" />
      <Down />
      <Node title="Identify user" note="user_info_db + subscription lookup" />
      <Down />
      <Node title="Authenticated user" note="routes each question" />
      <Down />
      <div className="grid grid-cols-3 gap-2">
        <Node title="Premium KB" note="RAG" />
        <Node title="Free KB" note="RAG" />
        <Node title="Call customer" note="ticket summary" mark />
      </div>
    </div>
  );
}

function AtsDiagram() {
  return (
    <div className="p-5 sm:p-6" role="img" aria-label="Résumé PDF and job description go into a Gemini analysis that returns a match score, missing keywords and a profile summary">
      <div className="grid grid-cols-2 gap-2">
        <Node title="Résumé" note="PDF upload" />
        <Node title="Job description" note="pasted text" />
      </div>
      <Down />
      <Node title="Gemini analysis" note="Google Generative AI" />
      <Down />
      <div className="grid grid-cols-3 gap-2">
        <Node title="Match score" note="% + bar" mark />
        <Node title="Missing keywords" note="from the job post" />
        <Node title="Profile summary" note="strengths, gaps" />
      </div>
    </div>
  );
}

const WORK = [
  {
    title: 'Shopify Customer Service AI',
    tag: 'Multi-agent support system',
    diagram: <SupportDiagram />,
    body: 'Multi-agent LLM architecture for customer support with DAG-structured workflows, authentication, context retrieval and audio transcription. The diagram is the real graph from the code.',
    stack: ['LangChain', 'RAG', 'OpenAI Whisper', 'Streamlit'],
    links: [['Code', SUPPORT_REPO], ['Methodology (PDF)', `${SUPPORT_REPO}/blob/HEAD/Solution%20Methodology.pdf`]] as [string, string][],
  },
  {
    title: 'AI Resume Optimizer',
    tag: 'ATS-aware LLM app',
    diagram: <AtsDiagram />,
    body: 'Upload a résumé and a job description to get a match score, the keywords you’re missing and a profile summary. Lifted ATS match rates by 50%.',
    stack: ['OpenAI', 'Gemini Pro', 'Python', 'AWS'],
    links: [['Live demo', ATS_DEMO], ['Code', ATS_REPO]] as [string, string][],
  },
];

function Work() {
  return (
    <section id="work" className="sec mx-auto max-w-7xl px-6">
      <Eyebrow>Selected work</Eyebrow>
      <h2 className="h-sec mt-4 max-w-3xl">Things I built, end to end</h2>
      <p className="lede mt-4">Both have public code.</p>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {WORK.map((w) => (
          <article key={w.title} className="card flex h-full flex-col overflow-hidden">
            <div className="border-b border-[var(--line)] bg-[var(--deep)]">{w.diagram}</div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <div className="acc text-sm font-medium">{w.tag}</div>
              <h3 className="h-sub mt-2">{w.title}</h3>
              <p className="t2 mt-3 leading-relaxed">{w.body}</p>
              <div className="mono mt-5 flex flex-wrap gap-2">
                {w.stack.map((t) => <span key={t} className="chip">{t}</span>)}
              </div>
              <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-6 text-sm font-medium">
                {w.links.map(([l, h]) => (
                  <a key={l} href={h} target="_blank" rel="noreferrer" aria-label={`${l}, ${w.title}`} className="ulink acc py-1">{l} <Out /></a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- career ---------- */
const CAREER = [
  {
    role: 'Gen AI Engineer', org: 'AT&T', note: 'Private system, so I walk you through it on a call.', headline: '+42% analytics productivity, 100% compliant MCP security', when: 'Sep 2025 – now', where: '',
    pts: ['Secured Model Context Protocol integration with LangGraph: authentication, rate limiting and encrypted channels, 100% compliant with enterprise security standards across 15+ tools', 'Deep Agents with autonomous decision-making and adaptive pipelines: +42% analytics productivity, +28% query accuracy', 'Playwright browser agent for form filling, scraping and report downloads: 40% less manual data collection'],
  },
  {
    role: 'Gen AI Engineer', org: 'Infosys', note: 'The same 23% as in Results.', headline: '23% lower query latency on a hybrid RAG platform', when: 'Jun 2024 – Sep 2025', where: '',
    pts: ['Hybrid RAG platform on GCP BigQuery and Azure AI Search: 23% lower query latency', 'Dynamic few-shot prompting with HyDE, MMR and LLM re-ranking: +12% insight accuracy, +28% search relevance', 'AI agents for report generation and data analysis: 15% less processing time'],
  },
  {
    role: 'Software Developer', org: 'Xoriant', note: 'Where I learned the boring parts matter.', headline: 'Led an internal portal for ACCORD Group', when: 'Nov 2020 – Jul 2022', where: 'Remote',
    pts: ['Led an internal portal for ACCORD Group on Angular, Spring Boot, AWS, MySQL and REST APIs', 'Ran on AWS EC2, EMR, DynamoDB and S3 for scalable, highly available deployments'],
  },
  {
    role: 'Web Developer', org: 'Webster Solutions', note: 'Where it started.', headline: 'Client websites, managed with Git', when: 'Jan 2020 – Aug 2020', where: 'Maharashtra, IN',
    pts: ['Built websites for clients, managing code with Git'],
  },
];

const PRINCIPLES = [
  ['Measure before shipping', 'Every result on this page has a number because I set the baseline first.'],
  ['Retrieve before you generate', 'Good answers start with the right context. That is why my work leans on hybrid search, HyDE and re-ranking.'],
  ['Secure by default', 'Authentication, rate limits and encrypted channels go in with the first integration, not the last.'],
  ['Respect the boring parts', 'Auth, deployment and data handling decide whether an agent survives production.'],
];

function HowIWork() {
  return (
    <div className="mt-14 border-t border-[var(--line)] pt-10 md:mt-24 md:pt-12">
      <h3 className="h-sec">How I work</h3>
      <dl className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
        {PRINCIPLES.map(([t, d]) => (
          <div key={t}>
            <dt className="h-sub">{t}</dt>
            <dd className="t2 mt-2 max-w-md leading-relaxed">{d}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Career() {
  const [open, setOpen] = useState<number[]>([0]);
  return (
    <section id="career" className="sec mx-auto max-w-7xl px-6">
      <Eyebrow>Where I’ve worked</Eyebrow>
      <h2 className="h-sec mt-4 max-w-3xl">Four jobs, one thread: make data answer back</h2>
      <div className="mt-10 border-t border-[var(--line)] md:mt-12">
        {CAREER.map((c, i) => {
          const isOpen = open.includes(i);
          return (
            <div key={c.org} className={`job border-b border-[var(--line)] ${isOpen ? 'open' : ''}`}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`job-${i}`}
                onClick={() => setOpen((o) => (isOpen ? o.filter((x) => x !== i) : [...o, i]))}
                className="grid w-full grid-cols-[minmax(0,1fr)_2rem] items-center gap-x-6 py-5 text-left md:grid-cols-[minmax(0,1fr)_15rem_2rem] md:py-6"
              >
                <span className="min-w-0">
                  <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span className="job-title h-sec">{c.org}</span>
                    {i === 0 && <span className="chip mono gap-2"><i className="dot" /> Current</span>}
                  </span>
                  <span className="t2 mt-1 block">{c.headline}</span>
                  <span className="t3 mt-1 block text-sm md:hidden">{c.role} · {c.when}</span>
                </span>
                <span className="hidden text-sm leading-snug md:block">
                  <span className="block font-medium">{c.role}</span>
                  <span className="t3">{c.when}</span>
                </span>
                <span className="plus t3 justify-self-end text-3xl leading-none" aria-hidden>+</span>
              </button>
              <div id={`job-${i}`} role="region" aria-label={`${c.org} details`} className={`panel ${isOpen ? 'open' : ''}`}>
                <div>
                  <div className="grid gap-5 pb-8 md:grid-cols-[minmax(0,1fr)_15rem_2rem] md:gap-x-6 md:pb-10">
                    <ul className="space-y-3 leading-snug">
                      {c.pts.map((p) => (
                        <li key={p} className="flex gap-3"><span className="mt-3 h-px w-4 shrink-0 bg-[var(--acc)]" />{p}</li>
                      ))}
                    </ul>
                    <div className="space-y-2 text-sm leading-relaxed md:pt-0.5">
                      {c.where && <div className="t3">{c.where}</div>}
                      <div className="t2">{c.note}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <HowIWork />
    </section>
  );
}

/* ---------- toolbox: the stack as the path a request takes ---------- */
interface Proof { where: string; n: string; label: string; text: string }
interface Layer {
  name: string;
  line: string;
  tools: string[];
  proof: Proof[];
}

// Order follows the request in the hero trace: plan, fetch context, act, then the platform and foundations underneath.
const LAYERS: Layer[] = [
  {
    name: 'Orchestrate',
    line: 'Decide what happens next, safely.',
    tools: ['LangGraph', 'LangChain', 'Deep Agents', 'Model Context Protocol'],
    proof: [
      { where: 'AT&T', n: '100%', label: 'compliance across 15+ tools', text: 'Secured MCP server connections for LangGraph workflows with authentication, rate limiting and encrypted channels.' },
    ],
  },
  {
    name: 'Retrieve',
    line: 'Find the right context before the model speaks.',
    tools: ['Hybrid RAG', 'HyDE', 'MMR', 'LLM re-ranking', 'Dynamic few-shot', 'Azure AI Search', 'Knowledge graphs', 'Neo4j', 'Pinecone', 'ChromaDB'],
    proof: [
      { where: 'Infosys', n: '23%', label: 'lower query latency', text: 'A hybrid RAG platform across GCP and Azure, built on BigQuery and Azure AI Search.' },
      { where: 'Infosys', n: '+12%', label: 'accuracy in generated insights', text: 'Dynamic few-shot prompting with HyDE, MMR and LLM re-ranking, which also lifted search relevance by 28%.' },
    ],
  },
  {
    name: 'Act',
    line: 'Let agents do the work, not just talk about it.',
    tools: ['Deep Agents', 'Playwright', 'Browser Use agent', 'Adaptive pipelines'],
    proof: [
      { where: 'AT&T', n: '+42%', label: 'analytics productivity', text: 'Deep Agents that learn from how people query, with 28% higher query accuracy on domain-specific requests.' },
      { where: 'AT&T', n: '40%', label: 'less manual data collection', text: 'A Playwright browser agent on LangGraph that fills forms, scrapes pages and downloads reports.' },
      { where: 'Infosys', n: '15%', label: 'less processing time', text: 'Report-generation agents for data analysis.' },
    ],
  },
  {
    name: 'Run',
    line: 'Keep it running across clouds.',
    tools: ['GCP', 'BigQuery', 'Azure', 'AWS', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'Python', 'FastAPI', 'Streamlit'],
    proof: [
      { where: 'Infosys and Xoriant', n: '3 clouds', label: 'GCP, Azure and AWS', text: 'GCP and Azure for the RAG platform, and AWS (EC2, EMR, DynamoDB, S3) for high-availability application deployment.' },
    ],
  },
  {
    name: 'Build',
    line: 'Where I started, and why the boring parts matter.',
    tools: ['Angular', 'Spring Boot', 'REST APIs', 'MySQL', 'AWS', 'Git'],
    proof: [
      { where: 'Xoriant', n: 'Full stack', label: 'internal portal for ACCORD Group', text: 'Angular front end to Spring Boot services and MySQL, handling client and policy management with secure, cloud-based data.' },
    ],
  },
];

const RECOGNITION: { group: string; items: [string, string][] }[] = [
  {
    group: 'Education',
    items: [
      ['M.S. Information Systems, UT Arlington', '3.89 GPA · 2024'],
      ['B.E. Computer Science, University of Pune', '3.60 GPA · 2020'],
    ],
  },
  {
    group: 'Certifications',
    items: [
      ['Infosys Certified Applied Generative AI Professional', 'May 2025'],
      ['AI Agents in LangGraph', 'Jul 2024'],
    ],
  },
  {
    group: 'Recognition',
    items: [
      ['First place, Datathon 2023', '250 teams'],
      ['Star Employee Award, from the client', 'Oct 2022'],
    ],
  },
];

function LayerDetail({ layer }: { layer: Layer }) {
  return (
    <div key={layer.name} className="swap">
      <p className="mono t3 text-[13px] leading-relaxed">{layer.tools.join(' · ')}</p>
      <ul className="mt-6 divide-y divide-[var(--line)] border-t border-[var(--line)]">
        {layer.proof.map((p) => (
          <li key={p.n + p.label} className="grid gap-x-8 gap-y-2 py-5 md:grid-cols-[9.5rem_minmax(0,1fr)]">
            <div className="acc text-2xl font-medium leading-tight tabular-nums">{p.n}</div>
            <div>
              <div className="font-medium">{p.label}</div>
              <p className="t2 mt-1 leading-relaxed">{p.text}</p>
              <div className="t3 mt-2 text-sm">At {p.where}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Toolbox() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number[]>([0]);
  const layer = LAYERS[active];
  return (
    <section id="toolbox" className="sec mx-auto max-w-7xl px-6">
      <Eyebrow>Toolbox</Eyebrow>
      <h2 className="h-sec mt-4 max-w-3xl">Follow a request through my stack</h2>
      <p className="lede mt-4">Each layer is something I’ve shipped, with the result it produced.</p>

      <ul className="mt-10 border-t border-[var(--line)] lg:hidden">
        {LAYERS.map((l, i) => {
          const on = open.includes(i);
          return (
            <li key={l.name} className={`job border-b border-[var(--line)] ${on ? 'open' : ''}`}>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`layer-m-${i}`}
                onClick={() => setOpen((o) => (on ? o.filter((x) => x !== i) : [...o, i]))}
                className="flex min-h-20 w-full items-center justify-between gap-4 py-4 text-left"
              >
                <span>
                  <span className="job-title h-sub block">{l.name}</span>
                  <span className="t3 mt-1 block text-sm">{l.line}</span>
                </span>
                <span className="plus t3 flex size-10 shrink-0 items-center justify-center text-xl leading-none" aria-hidden>+</span>
              </button>
              <div id={`layer-m-${i}`} className={`panel ${on ? 'open' : ''}`}>
                <div>
                  <div className="pb-8 pt-2"><LayerDetail layer={l} /></div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-12 hidden gap-12 lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.3fr)]">
        {/* the rail is the path a request takes: the connector fills down to the layer you picked */}
        <div role="tablist" aria-label="Stack layers" aria-orientation="vertical">
          {LAYERS.map((l, i) => {
            const on = i === active;
            return (
              <button
                key={l.name}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="layer-panel"
                id={`layer-tab-${i}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
                  if (!d) return;
                  e.preventDefault();
                  const n = (i + d + LAYERS.length) % LAYERS.length;
                  setActive(n);
                  document.getElementById(`layer-tab-${n}`)?.focus();
                }}
                className="group relative block w-full py-4 pl-10 text-left"
              >
                {i < LAYERS.length - 1 && (
                  <span className={`rail-seg absolute left-[7px] top-[30px] h-full w-px ${i < active ? 'bg-[var(--acc)]' : 'bg-[var(--line-strong)]'}`} aria-hidden />
                )}
                <span className={`rail-dot absolute left-0 top-[23px] size-[15px] rounded-full border-2 ${on ? 'border-[var(--acc)] bg-[var(--acc)]' : i < active ? 'border-[var(--acc)] bg-[var(--bg)]' : 'border-[var(--line-strong)] bg-[var(--bg)]'}`} aria-hidden />
                <span className={`rail-name block text-2xl font-medium tracking-tight ${on ? 't1' : 't3'}`}>{l.name}</span>
                <span className="t3 mt-1 block text-sm">{l.line}</span>
              </button>
            );
          })}
        </div>
        <div id="layer-panel" role="tabpanel" aria-labelledby={`layer-tab-${active}`} className="card sticky top-24 self-start p-8">
          <LayerDetail layer={layer} />
        </div>
      </div>

      <div className="mt-16 border-t border-[var(--line)] pt-10 md:mt-24">
        <Eyebrow>Education and recognition</Eyebrow>
        <div className="mt-6 grid gap-8 sm:grid-cols-3 sm:gap-10">
          {RECOGNITION.map((g) => (
            <div key={g.group}>
              <h3 className="t3 text-sm">{g.group}</h3>
              <dl className="mt-3 space-y-4">
                {g.items.map(([a, b]) => (
                  <div key={a}>
                    <dt className="leading-snug">{a}</dt>
                    <dd className="mono t3 mt-1 text-xs">{b}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- faq ---------- */
function Faq() {
  const [open, setOpen] = useState<number[]>([0]);
  return (
    <section id="faq" className="sec mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] lg:gap-16">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <Eyebrow>Quick answers</Eyebrow>
        <h2 className="h-sec mt-4">Questions people ask</h2>
      </div>
      <div className="border-t border-[var(--line)]">
        {FAQ.map((f, i) => {
          const on = open.includes(i);
          return (
            <div key={f.q} className={`job border-b border-[var(--line)] ${on ? 'open' : ''}`}>
              <h3>
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen((o) => (on ? o.filter((x) => x !== i) : [...o, i]))}
                  className="flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left text-lg font-medium sm:text-xl"
                >
                  <span className="job-title">{f.q}</span>
                  <span className="plus t3 flex size-10 shrink-0 items-center justify-center text-xl leading-none" aria-hidden>+</span>
                </button>
              </h3>
              <div id={`faq-${i}`} role="region" aria-label={f.q} className={`panel ${on ? 'open' : ''}`}>
                <div>
                  <p className="t2 max-w-2xl pb-6 leading-relaxed">{f.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- contact ---------- */
function Contact({ onCopy }: { onCopy: () => void }) {
  return (
    <section id="contact" className="border-t border-[var(--line)] pb-10 pt-16 md:pb-12 md:pt-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="t2 max-w-2xl text-xl leading-snug text-pretty md:text-2xl">
          Working on agents, RAG or a data platform? <span className="t1">Call or email, whichever is faster.</span>
        </p>
        <a href={TEL} className="ulink mt-6 inline-block text-[clamp(2.25rem,8vw,6.5rem)] font-medium leading-none tracking-tight md:mt-8">{PHONE}</a>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--line)] pt-8 md:mt-16 md:pt-10">
          <span className="t3 basis-full text-sm sm:basis-auto">Or email</span>
          <a href={`mailto:${EMAIL}`} className="ulink break-all text-[clamp(1.25rem,3vw,2.25rem)] font-medium tracking-tight">{EMAIL}</a>
          <button type="button" onClick={onCopy} className="btn btn-secondary btn-sm"><Copy size={16} strokeWidth={1.5} aria-hidden /> Copy</button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-10">
          {[
            { name: 'LinkedIn', handle: 'in/mayurjv', href: LINKEDIN, icon: <LinkedInIcon size={28} /> },
            { name: 'GitHub', handle: 'MayurJadhav-1998', href: GITHUB, icon: <GitHubIcon size={28} /> },
          ].map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="me noreferrer" className="card group flex items-center gap-5 p-5 transition-colors sm:p-6 [@media(hover:hover)]:hover:border-[var(--line-strong)] [@media(hover:hover)]:hover:bg-[var(--raised)]">
              <span className="t2 transition-colors group-hover:text-[var(--t1)]">{s.icon}</span>
              <span>
                <span className="block text-xl font-medium">{s.name}</span>
                <span className="mono t3 mt-1 block text-xs">{s.handle}</span>
              </span>
              <ArrowUpRight size={20} strokeWidth={1.5} className="t3 ml-auto" aria-hidden />
            </a>
          ))}
        </div>

        <div className="t3 mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm md:mt-16">
          <a href={RESUME} target="_blank" rel="noreferrer" className="quiet py-1">Résumé (PDF) <Out /></a>
          <a href={RESUME_DESIGNED} target="_blank" rel="noreferrer" className="quiet py-1">Designed version <Out /></a>
          <button type="button" onClick={() => window.print()} className="quiet hidden py-1 sm:inline">Print this page</button>
          <span className="basis-full sm:ml-auto sm:basis-auto">Designed and coded by me · Updated {BUILT}</span>
        </div>
      </div>
    </section>
  );
}

/* ---------- app ---------- */
export default function App() {
  const [theme, toggleTheme] = useTheme();
  const active = useActiveSection();
  const mod = useModKey();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const openPalette = useCallback(() => {
    opener.current = document.activeElement as HTMLElement | null;
    setPaletteOpen(true);
  }, []);
  const closePalette = useCallback(() => {
    setPaletteOpen(false);
    opener.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (paletteOpen) closePalette();
        else openPalette();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [paletteOpen, openPalette, closePalette]);

  const flash = useCallback((message: string) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      flash('Email copied');
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }, [flash]);

  const commands = useMemo<Command[]>(() => {
    const go = (id: string) => () => document.getElementById(id)?.scrollIntoView();
    const open = (url: string) => () => { window.open(url, '_blank', 'noopener'); };
    return [
      { id: 'story', label: 'Story', group: 'Go to', icon: <BookOpen size={16} strokeWidth={1.5} />, run: go('story') },
      { id: 'results', label: 'Results', group: 'Go to', icon: <ListChecks size={16} strokeWidth={1.5} />, run: go('results') },
      { id: 'work', label: 'Selected work', group: 'Go to', icon: <Briefcase size={16} strokeWidth={1.5} />, run: go('work') },
      { id: 'career', label: 'Career', group: 'Go to', icon: <Route size={16} strokeWidth={1.5} />, run: go('career') },
      { id: 'toolbox', label: 'Toolbox', group: 'Go to', icon: <Wrench size={16} strokeWidth={1.5} />, run: go('toolbox') },
      { id: 'ask', label: 'Ask my résumé', group: 'Go to', icon: <MessageSquare size={16} strokeWidth={1.5} />, run: go('ask') },
      { id: 'faq', label: 'Questions people ask', group: 'Go to', icon: <CircleHelp size={16} strokeWidth={1.5} />, run: go('faq') },
      { id: 'contact', label: 'Contact', group: 'Go to', icon: <Mail size={16} strokeWidth={1.5} />, run: go('contact') },
      { id: 'call', label: `Call ${PHONE}`, group: 'Contact', icon: <Phone size={16} strokeWidth={1.5} />, run: () => { window.location.href = TEL; } },
      { id: 'copy', label: 'Copy email address', group: 'Contact', icon: <Copy size={16} strokeWidth={1.5} />, run: copyEmail },
      { id: 'email', label: 'Send an email', group: 'Contact', icon: <Mail size={16} strokeWidth={1.5} />, run: () => { window.location.href = `mailto:${EMAIL}`; } },
      { id: 'resume', label: 'Open résumé (PDF)', group: 'Links', icon: <FileText size={16} strokeWidth={1.5} />, run: open(RESUME) },
      { id: 'github', label: 'GitHub', group: 'Links', icon: <GitHubIcon size={16} />, run: open(GITHUB) },
      { id: 'linkedin', label: 'LinkedIn', group: 'Links', icon: <LinkedInIcon size={16} />, run: open(LINKEDIN) },
      { id: 'theme', label: theme === 'dark' ? 'Switch to the light theme' : 'Switch to the dark theme', group: 'Settings', icon: theme === 'dark' ? <Sun size={16} strokeWidth={1.5} /> : <Moon size={16} strokeWidth={1.5} />, run: toggleTheme },
      { id: 'print', label: 'Print this page', group: 'Settings', icon: <Printer size={16} strokeWidth={1.5} />, run: () => window.print() },
    ];
  }, [copyEmail, theme, toggleTheme]);

  return (
    <div className="pf">
      <a href="#main" className="sr-only z-[60] rounded-lg bg-[var(--btn-bg)] px-4 py-2 text-sm font-medium text-[var(--btn-fg)] focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <Nav active={active} theme={theme} mod={mod} onTheme={toggleTheme} onPalette={openPalette} />
      <TabBar active={active} />
      <main id="main" className="pb-24 md:pb-0">
        <Hero mod={mod} />
        <NowStrip />
        <Ask />
        <Story />
        <Results />
        <Work />
        <Career />
        <Toolbox />
        <Faq />
        <Contact onCopy={copyEmail} />
      </main>
      {paletteOpen && <Palette onClose={closePalette} commands={commands} />}
      {toast && (
        <div role="status" className="toast"><Check size={16} strokeWidth={1.5} className="acc" aria-hidden /> {toast}</div>
      )}
    </div>
  );
}
