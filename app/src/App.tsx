import { useEffect, useRef, useState, type ReactNode } from 'react';
import { BookOpen, Briefcase, Highlighter, Mail, Route, Wrench, X } from 'lucide-react';
import './portfolio.css';
import { EMAIL, GITHUB, LINKEDIN, PHONE } from './site';
import { FAQ } from './seo';

const TEL = `tel:${PHONE.replace(/[^+\d]/g, '')}`;
const BASE = import.meta.env.BASE_URL;
const RESUME = `${BASE}Mayur_Jadhav_Gen_AI_2026.pdf`;
const ATS_REPO = 'https://github.com/MayurJadhav-1998/ATS_LLM_Google_Gemini';
const ATS_DEMO = 'https://smartatsllm.streamlit.app/';
const SUPPORT_REPO = 'https://github.com/MayurJadhav-1998/Customer-Support-LLM';
const RESUME_DESIGNED = `${BASE}Mayur_Jadhav_Resume_Designed.pdf`;
const BUILT = new Date(__BUILD_DATE__).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setOn(true);
        io.disconnect();
      }
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`rise ${on ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="text-[14px] font-medium text-[var(--mute)]">{children}</div>;
}

function GitHubIcon({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

/* ---------- Agent trace: code-native hero visual ---------- */
const TRACE: { t: string; c: string }[] = [
  { t: '$ request "revenue by region, last quarter"', c: 'text-[var(--bone)]' },
  { t: '› orchestrate  LangGraph plan · MCP auth', c: 'text-[var(--mute)]' },
  { t: '› retrieve     hybrid RAG · HyDE · MMR', c: 'text-[var(--mute)]' },
  { t: '› act          Deep Agent runs the queries', c: 'text-[var(--mute)]' },
  { t: '› guardrails   policy check passed', c: 'text-[var(--mute)]' },
  { t: '✓ answer grounded · 23% lower query latency', c: 'text-[var(--proof)]' },
];

function Caret({ gap = false }: { gap?: boolean }) {
  return (
    <span className="relative inline-block w-0 align-baseline" aria-hidden>
      <span className={`caret absolute bottom-[-0.2em] h-[1em] ${gap ? 'left-[0.45em]' : 'left-0'}`} />
    </span>
  );
}

function AgentTrace() {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= TRACE.length) {
      const r = setTimeout(() => setN(0), 4500);
      return () => clearTimeout(r);
    }
    const id = setTimeout(() => setN(n + 1), n === 0 ? 700 : 650);
    return () => clearTimeout(id);
  }, [n]);
  const done = n >= TRACE.length;
  return (
    <div className="relative">
    <div className={`receipt pointer-events-none absolute left-[7%] right-[7%] top-[calc(100%-18px)] z-0 hidden lg:block ${done ? 'out' : ''}`} aria-hidden>
      <div className="receipt-paper mono px-5 pb-8 pt-7 text-[12px] leading-relaxed text-[#2f2c27]">
        <div className="flex justify-between font-semibold"><span>RECEIPT</span><span>#0427</span></div>
        <div className="mt-2 border-t border-dashed border-[#9d978a] pt-2">Request: revenue by region</div>
        <div>Layers: orchestrate · retrieve · act · guardrails</div>
        <div className="mt-2 flex justify-between border-t border-dashed border-[#9d978a] pt-2 font-semibold"><span>Result</span><span><span className="hl">23%</span> lower query latency</span></div>
        <div className="mt-2 text-[#57534a]">Thank you. Hiring? Scroll down.</div>
      </div>
    </div>
    <div className="mono relative z-10 overflow-hidden rounded-xl border-2 border-[var(--bone)] bg-[var(--panel)] text-[13px] shadow-[5px_5px_0_var(--line)] ">
      <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3 text-[11px] text-[var(--mute)]">
        <span className="flex items-center gap-2"><i className="live" /> One request, traced</span>
        <span>real stack</span>
      </div>
      {/* all lines are always rendered (hidden until typed) so the box height never changes */}
      <div className="space-y-2.5 p-5 leading-relaxed" aria-live="off">
        {TRACE.map((l, i) => (
          <div key={i} className={`${l.c} ${i < n ? '' : 'invisible'}`}>
            {n === 0 && i === 0 && <Caret />}
            {l.t}
            {n > 0 && n < TRACE.length && i === n - 1 && <Caret gap />}
          </div>
        ))}
      </div>
    </div>
    </div>
  );
}

const LINKS = [['Story', '#story'], ['Work', '#work'], ['Career', '#career'], ['Toolbox', '#toolbox'], ['Contact', '#contact']];
const TAB_ICONS = [BookOpen, Briefcase, Route, Wrench, Mail];

function TabBar() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight * 0.4;
      let cur = '';
      for (const [, h] of LINKS) {
        const el = document.querySelector(h);
        if (el && el.getBoundingClientRect().top <= mid) cur = h;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <nav aria-label="Primary" className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <ul className="flex w-full max-w-sm items-center justify-between rounded-full border border-black/10 bg-[#faf7f0]/90 p-1.5 shadow-[0_8px_30px_-10px_rgba(27,27,31,.35)] backdrop-blur-xl">
        {LINKS.map(([l, h], i) => {
          const Icon = TAB_ICONS[i];
          const on = active === h;
          return (
            <li key={h} className="flex-1">
              <a
                href={h}
                aria-current={on ? 'true' : undefined}
                className={`flex flex-col items-center gap-0.5 rounded-full py-2 text-[10px] font-medium transition-colors ${on ? 'bg-[var(--hl)] text-[var(--bone)]' : 'text-[var(--mute)]'}`}
              >
                <Icon size={20} strokeWidth={on ? 2.2 : 1.8} />
                {l}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function MarkerTool() {
  const [supported, setSupported] = useState(false);
  const [on, setOn] = useState(false);
  const [marks, setMarks] = useState(0);
  useEffect(() => {
    setSupported('highlights' in CSS && window.matchMedia('(pointer: fine)').matches);
  }, []);
  useEffect(() => {
    if (!on) return;
    const grab = () => {
      const sel = window.getSelection();
      const main = document.getElementById('main');
      if (!sel || sel.isCollapsed || !sel.rangeCount || !main) return;
      const r = sel.getRangeAt(0);
      if (!main.contains(r.commonAncestorContainer)) return;
      const h = CSS.highlights.get('marker') ?? new Highlight();
      h.add(r.cloneRange());
      CSS.highlights.set('marker', h);
      sel.removeAllRanges();
      setMarks((m) => m + 1);
    };
    document.addEventListener('mouseup', grab);
    document.body.classList.add('marking');
    return () => {
      document.removeEventListener('mouseup', grab);
      document.body.classList.remove('marking');
    };
  }, [on]);
  if (!supported) return null;
  const clear = () => { CSS.highlights.delete('marker'); setMarks(0); };
  return (
    <div className="fixed bottom-6 right-6 z-50 hidden items-center gap-2 md:flex print:hidden">
      {marks > 0 && (
        <button type="button" onClick={clear} className="flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-[13px] font-medium shadow-sm">
          <X size={14} aria-hidden /> Clear marks
        </button>
      )}
      <button
        type="button"
        aria-pressed={on}
        onClick={() => setOn((v) => !v)}
        className={`flex items-center gap-2 rounded-full border px-4 py-2.5 text-[14px] font-semibold shadow-[0_6px_20px_-8px_rgba(27,27,31,.45)] transition-colors ${on ? 'border-[var(--bone)] bg-[var(--hl)] text-[var(--bone)]' : 'border-[var(--line)] bg-[var(--panel)] text-[var(--bone)]'}`}
      >
        <Highlighter size={16} aria-hidden />
        {on ? 'Highlighter on: select text' : 'Highlighter'}
      </button>
    </div>
  );
}

function Nav() {
  const links = LINKS;
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[#f2eee4]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6">
        <a href="#top" className="serif text-xl font-semibold tracking-tight">Mayur Jadhav</a>
        <nav className="hidden items-center gap-8 text-[13px] text-[var(--mute)] md:flex">
          {links.map(([l, h]) => (
            <a key={h} href={h} className="quiet">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3 sm:gap-4">
          <a href={GITHUB} target="_blank" rel="me noreferrer" aria-label="GitHub" className="quiet hidden text-[var(--mute)] sm:block"><GitHubIcon size={20} /></a>
          <a href={LINKEDIN} target="_blank" rel="me noreferrer" aria-label="LinkedIn" className="quiet hidden text-[var(--mute)] sm:block"><LinkedInIcon size={20} /></a>
          <a href={TEL} className="btn-accent rounded-full px-4 py-2 text-[14px] font-semibold">Call me</a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="mx-auto max-w-[1280px] px-6 pb-16 pt-28 md:pb-20 md:pt-32">
      <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[var(--mute)]">
        <span className="flex items-center gap-2 text-[var(--bone)]"><i className="live" /> Open to new roles</span>
        <span>Dallas, TX</span>
        <span>Gen AI Engineer @ AT&amp;T</span>
      </div>
      <div className="grid items-center gap-14 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h1 className="display text-[clamp(3rem,7.2vw,6.6rem)] font-extrabold">
            I ship AI
            <br />
            that survives
            <br />
            production.
          </h1>
          <p className="mt-10 max-w-xl text-lg leading-relaxed text-[#4a463e]">
            Gen AI engineer in Dallas, TX building LLM agents, RAG systems and knowledge graphs for enterprises:
            from secure, MCP-connected agents at AT&amp;T to a hybrid RAG platform that cut query latency by <span className="hl">23%</span> at Infosys.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#contact" className="btn-accent inline-block rounded-full px-7 py-4 text-[15px] font-semibold">Hire me for Gen AI work →</a>
            <a href={RESUME} target="_blank" rel="noreferrer" className="rounded-full border border-[var(--line)] px-7 py-4 text-[15px] font-semibold transition-colors hover:border-[var(--bone)]">Résumé (PDF)</a>
          </div>
          <p className="mt-5 text-[15px] text-[var(--mute)]">
            Prefer email? <a href={`mailto:${EMAIL}`} className="callme text-[var(--bone)]">{EMAIL}</a>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={GITHUB} target="_blank" rel="me noreferrer" className="inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] px-4 py-2.5 text-[13px] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"><GitHubIcon size={16} />GitHub</a>
            <a href={LINKEDIN} target="_blank" rel="me noreferrer" className="inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] px-4 py-2.5 text-[13px] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"><LinkedInIcon size={16} />LinkedIn</a>
          </div>
        </div>
        <Reveal delay={150}><AgentTrace /></Reveal>
      </div>
    </section>
  );
}

/* ---------- Story: the numbers, told as sentences ---------- */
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
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setLit(STORY_WORDS.length);
      return;
    }
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // starts as the paragraph enters the lower third, finishes as its end reaches mid-screen
      const p = (vh * 0.8 - r.top) / (r.height + vh * 0.8 - vh * 0.45);
      setLit(Math.round(Math.min(1, Math.max(0, p)) * STORY_WORDS.length));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section id="story" className="mx-auto max-w-[1100px] px-6 pb-24 pt-20 md:pb-32 md:pt-24">
      <Eyebrow>The short version</Eyebrow>
      <p className="mt-5 text-lg font-medium">Software since 2020. Gen AI at Infosys and AT&amp;T. Based in Dallas.</p>
      <p ref={ref} className="serif mt-8 text-[clamp(1.7rem,3.5vw,3.1rem)] leading-[1.22]">
        {STORY_WORDS.map(({ w, num }, i) => (
          <span key={i} className={`sw ${num ? 'num' : ''} ${i < lit ? 'lit' : ''}`}>{w}{' '}</span>
        ))}
      </p>
    </section>
  );
}

const RECEIPTS: { n: string; claim: string; who: string; what: string; stack: string[]; links?: [string, string][] }[] = [
  { n: '23%', claim: 'lower query latency', who: 'Infosys · Gen AI Engineer · 2024–2025', what: 'A hybrid RAG platform across GCP and Azure, built on BigQuery and Azure AI Search.', stack: ['Hybrid RAG', 'BigQuery', 'Azure AI Search'] },
  { n: '+42%', claim: 'cross-functional analytics productivity', who: 'AT&T · Gen AI Engineer · 2025–now', what: 'Deep Agents with autonomous decision-making and adaptive pipelines that learn from how people query.', stack: ['Deep Agents', 'LangGraph'] },
  { n: '+28%', claim: 'query accuracy on domain-specific requests', who: 'AT&T · Gen AI Engineer · 2025–now', what: 'The same Deep Agents system: adaptive pipelines tuned on real query behavior.', stack: ['Deep Agents', 'LangGraph'] },
  { n: '40%', claim: 'less manual data collection', who: 'AT&T · Gen AI Engineer · 2025–now', what: 'A Playwright browser agent on LangGraph that fills forms, scrapes pages and downloads reports.', stack: ['Playwright', 'LangGraph'] },
  { n: '100%', claim: 'compliance across 15+ tools', who: 'AT&T · Gen AI Engineer · 2025–now', what: 'Secured Model Context Protocol connections with authentication, rate limiting and encrypted channels.', stack: ['MCP', 'LangGraph'] },
  { n: '+12%', claim: 'accuracy in generated insights', who: 'Infosys · Gen AI Engineer · 2024–2025', what: 'Dynamic few-shot prompting with HyDE, MMR and LLM re-ranking.', stack: ['HyDE', 'MMR', 'LLM re-ranking'] },
  { n: '+50%', claim: 'ATS match rate in my résumé optimizer', who: 'Personal project · public code and a live demo', what: 'Keyword analysis and rewrite suggestions with OpenAI and Gemini Pro. You can run it yourself and check.', stack: ['OpenAI', 'Gemini Pro', 'Streamlit'], links: [['Live demo', ATS_DEMO], ['Code', ATS_REPO]] as [string, string][] },
];

function CountUp({ value }: { value: string }) {
  const m = value.match(/^([+]?)(\d+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState<number | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !m) return;
    const end = Number(m[2]);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(end); return; }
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

function Receipts() {
  const [open, setOpen] = useState<number[]>([]);
  return (
    <section id="results" className="mx-auto max-w-[1280px] px-6 pb-24 pt-20 md:pb-28 md:pt-24">
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_minmax(0,30rem)] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28">
          <Eyebrow>Results</Eyebrow>
          <h2 className="display mt-8 max-w-xl text-[clamp(2.4rem,5.5vw,5rem)] font-extrabold">Every number comes with its receipt.</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-[#4a463e]">
            Tap a line to see the system behind the result and where it ran. The private ones, I’ll walk you through on a call.
          </p>
          <a href={TEL} className="callme mt-6 inline-block font-semibold text-[var(--accent)]">Call to hear the details ↗</a>
        </Reveal>

        <Reveal delay={120}>
          <div className="receipt-roll mono text-[#2f2c27] drop-shadow-[0_14px_18px_rgba(27,27,31,.14)]">
            <div className="receipt-sheet px-5 pb-14 pt-12 sm:px-8">
              <div className="text-center">
                <div className="serif text-2xl font-semibold tracking-tight">Mayur Jadhav</div>
                <div className="text-[12px] text-[var(--mute)]">Gen AI engineering · Dallas, TX</div>
              </div>
              <div className="my-5 border-t-2 border-dashed border-[#b8b1a0]" />
              <ul>
                {RECEIPTS.map((r, i) => {
                  const on = open.includes(i);
                  return (
                    <li key={r.n + r.claim} className={`job border-b border-dashed border-[#d6cfbe] ${on ? 'open' : ''}`}>
                      <button
                        type="button"
                        aria-expanded={on}
                        aria-controls={`receipt-${i}`}
                        onClick={() => setOpen((o) => (on ? o.filter((x) => x !== i) : [...o, i]))}
                        className="flex min-h-[56px] w-full items-center gap-3 py-3 text-left"
                      >
                        <span className="w-[4.2rem] shrink-0 text-[1.15rem] font-bold sm:w-[4.8rem]"><span className="hl"><CountUp value={r.n} /></span></span>
                        <span className="flex-1 text-[13px] leading-snug sm:text-[14px]">{r.claim}</span>
                        <span className="plus flex size-8 shrink-0 items-center justify-center text-xl leading-none text-[var(--mute)]" aria-hidden>+</span>
                      </button>
                      <div id={`receipt-${i}`} className={`panel ${on ? 'open' : ''}`}>
                        <div>
                          <div className="pb-4 pl-0 text-[13px] leading-relaxed sm:pl-[4.8rem]">
                            <div className="text-[var(--mute)]">{r.who}</div>
                            <p className="mt-1.5">{r.what}</p>
                            <div className="mt-2 text-[var(--mute)]">{r.stack.join(' · ')}</div>
                            {r.links && (
                              <div className="mt-2 flex gap-4 font-bold">
                                {r.links.map(([l, h]) => <a key={l} href={h} target="_blank" rel="noreferrer" className="callme text-[var(--accent)]">{l} ↗</a>)}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-5 flex items-baseline justify-between text-[15px] font-bold">
                <span>TOTAL</span>
                <span>{RECEIPTS.length} results, all shipped</span>
              </div>
              <div className="mt-5 border-t-2 border-dashed border-[#b8b1a0] pt-4 text-center text-[12px] text-[var(--mute)]">
                AT&amp;T and Infosys systems are private.<br />Thank you for reading. Hiring?
              </div>
              <div className="barcode mx-auto mt-4" aria-hidden />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Node({ title, note, mark = false }: { title: string; note: string; mark?: boolean }) {
  return (
    <div className={`rounded-lg border border-[var(--bone)]/70 px-3 py-2 ${mark ? 'bg-[var(--hl)]' : 'bg-[var(--ink)]'}`}>
      <div className="text-[15px] font-semibold leading-tight">{title}</div>
      <div className="mono mt-0.5 text-[12px] leading-snug text-[#4a463e]">{note}</div>
    </div>
  );
}

const Down = () => <div className="py-1 text-center text-lg leading-none text-[var(--mute)]" aria-hidden>↓</div>;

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
    <section id="work" className="mx-auto max-w-[1280px] px-6 pb-20 pt-20 md:pt-24">
      <Reveal><Eyebrow>Selected work</Eyebrow></Reveal>
      <Reveal>
        <div className="relative">
          <h2 className="display mt-8 max-w-3xl text-[clamp(2.4rem,5.5vw,5rem)] font-extrabold">Things I built, end to end.</h2>
          <span className="hand absolute bottom-2 right-4 hidden -rotate-2 text-2xl text-[var(--pencil)] lg:block">both have public code ↓</span>
        </div>
      </Reveal>
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {WORK.map((w, i) => (
          <Reveal key={w.title} delay={i * 120} className="h-full">
            <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--panel)]">
              <div className="border-b border-dashed border-[var(--line)] bg-[var(--ink)]/60">{w.diagram}</div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="text-[13px] font-medium text-[var(--accent)]">{w.tag}</div>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{w.title}</h3>
                <p className="mt-3 leading-relaxed text-[#4a463e]">{w.body}</p>
                <div className="mono mt-5 flex flex-wrap gap-2 text-[11px] text-[var(--mute)]">
                  {w.stack.map((t) => (
                    <span key={t} className="rounded-full border border-[var(--line)] px-3 py-1">{t}</span>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-6 text-[15px] font-semibold">
                  {w.links.map(([l, h]) => (
                    <a key={l} href={h} target="_blank" rel="noreferrer" aria-label={`${l}, ${w.title}`} className="callme py-1 text-[var(--accent)]">{l} ↗</a>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Career: one open at a time ---------- */
const CAREER = [
  {
    role: 'Gen AI Engineer', org: 'AT&T', note: 'private system, so I walk you through it on a call', headline: '+42% analytics productivity, 100% compliant MCP security', when: 'Sep 2025 – now', where: 'Dallas, TX',
    pts: ['Secured Model Context Protocol integration with LangGraph: authentication, rate limiting and encrypted channels, 100% compliant with enterprise security standards across 15+ tools', 'Deep Agents with autonomous decision-making and adaptive pipelines: +42% analytics productivity, +28% query accuracy', 'Playwright browser agent for form filling, scraping and report downloads: 40% less manual data collection'],
  },
  {
    role: 'Gen AI Engineer', org: 'Infosys', note: 'this is the 23% from the receipts', headline: '23% lower query latency on a hybrid RAG platform', when: 'Jun 2024 – Sep 2025', where: 'Richardson, TX',
    pts: ['Hybrid RAG platform on GCP BigQuery and Azure AI Search: 23% lower query latency', 'Dynamic few-shot prompting with HyDE, MMR and LLM re-ranking: +12% insight accuracy, +28% search relevance', 'AI agents for report generation and data analysis: 15% less processing time'],
  },
  {
    role: 'Software Developer', org: 'Xoriant', note: 'where I learned the boring parts matter', headline: 'Led an internal portal for ACCORD Group', when: 'Nov 2020 – Jul 2022', where: 'Remote',
    pts: ['Led an internal portal for ACCORD Group on Angular, Spring Boot, AWS, MySQL and REST APIs', 'Ran on AWS EC2, EMR, DynamoDB and S3 for scalable, highly available deployments'],
  },
  {
    role: 'Web Developer', org: 'Webster Solutions', note: 'where it started', headline: 'Client websites, managed with Git', when: 'Jan 2020 – Aug 2020', where: 'Maharashtra, IN',
    pts: ['Built websites for clients, managing code with Git'],
  },
];

function Career() {
  const [open, setOpen] = useState<number[]>([0]);
  return (
    <section id="career" className="mx-auto max-w-[1280px] px-6 pb-24 pt-20 md:pb-28 md:pt-24">
      <Reveal>
        <Eyebrow>Where I’ve worked</Eyebrow>
        <h2 className="display mt-8 max-w-3xl text-[clamp(2.4rem,5.5vw,5rem)] font-extrabold">Four jobs, one thread: make data answer back.</h2>
      </Reveal>
      <div className="mt-14 border-t border-[var(--line)]">
        {CAREER.map((c, i) => {
          const isOpen = open.includes(i);
          return (
            <div key={c.org} className={`job border-b border-[var(--line)] ${isOpen ? 'open' : ''}`}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`job-${i}`}
                onClick={() => setOpen((o) => (isOpen ? o.filter((x) => x !== i) : [...o, i]))}
                className="flex w-full items-center justify-between gap-6 py-7 text-left"
              >
                <span>
                  <span className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                    <span className="org display text-[clamp(2.2rem,6vw,5.2rem)] font-extrabold">{c.org}</span>
                    {i === 0 && <span className="hand -rotate-3 text-2xl text-[var(--pencil)]">← where I am now</span>}
                  </span>
                  <span className="mt-1 block text-[15px] text-[#4a463e] sm:text-[17px]">{c.headline}</span>
                </span>
                <span className="hidden shrink-0 text-right text-[15px] leading-snug sm:block">
                  <span className="block font-medium">{c.role}</span>
                  <span className="text-[var(--mute)]">{c.when}</span>
                </span>
                <span className="plus mono text-3xl text-[var(--mute)]" aria-hidden>+</span>
              </button>
              <div id={`job-${i}`} role="region" className={`panel ${isOpen ? 'open' : ''}`}>
                <div>
                  <div className="relative grid gap-6 pb-10 md:grid-cols-[1fr_1.4fr]">
                    {i === 0 && <span className="stamp pointer-events-none absolute right-2 top-0 hidden rounded border-2 border-[var(--pencil)] px-2 py-0.5 text-sm font-bold tracking-wide text-[var(--pencil)] lg:block" aria-hidden>IN PRODUCTION</span>}
                    <div className="text-[14px] leading-relaxed text-[var(--mute)] sm:hidden">{c.role} · {c.when}</div>
                    <div className="hidden md:block">
                      <div className="text-[14px] text-[var(--mute)]">{c.where}</div>
                      <div className="hand mt-4 max-w-[16rem] -rotate-2 text-[1.35rem] leading-tight text-[var(--pencil)]">{c.note}</div>
                    </div>
                    <ul className="space-y-3 text-[17px] leading-snug text-[#2f2c27]">
                      {c.pts.map((p) => (
                        <li key={p} className="flex gap-3"><span className="mt-[9px] h-px w-4 shrink-0 bg-[var(--accent)]" />{p}</li>
                      ))}
                    </ul>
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

/* ---------- Toolbox: the stack as the path a request takes ---------- */
interface Layer {
  name: string;
  line: string;
  tools: string[];
  proof: { where: string; text: ReactNode }[];
}

const LAYERS: Layer[] = [
  {
    name: 'Orchestrate',
    line: 'Decide what happens next, safely.',
    tools: ['LangGraph', 'LangChain', 'Deep Agents', 'Model Context Protocol'],
    proof: [
      { where: 'AT&T', text: <>Secured MCP server connections for LangGraph workflows with authentication, rate limiting and encrypted channels: <em>100%</em> compliance with enterprise security standards across <em>15+</em> external tools and services.</> },
    ],
  },
  {
    name: 'Act',
    line: 'Let agents do the work, not just talk about it.',
    tools: ['Deep Agents', 'Playwright', 'Browser Use agent', 'Adaptive pipelines'],
    proof: [
      { where: 'AT&T', text: <>Deep Agents that learn from how people query: <em>+42%</em> cross-functional analytics productivity and <em>+28%</em> query accuracy on domain-specific requests.</> },
      { where: 'AT&T', text: <>A Playwright browser agent on LangGraph that fills forms, scrapes and downloads reports, cutting manual data collection by <em>40%</em>.</> },
      { where: 'Infosys', text: <>Report-generation agents that cut processing time by <em>15%</em>.</> },
    ],
  },
  {
    name: 'Retrieve',
    line: 'Find the right context before the model speaks.',
    tools: ['Hybrid RAG', 'HyDE', 'MMR', 'LLM re-ranking', 'Dynamic few-shot', 'Azure AI Search', 'Knowledge graphs', 'Neo4j', 'Pinecone', 'ChromaDB'],
    proof: [
      { where: 'Infosys', text: <>A hybrid RAG platform across GCP and Azure, using BigQuery and Azure AI Search: <em>23%</em> lower query latency.</> },
      { where: 'Infosys', text: <>Dynamic few-shot prompting with HyDE, MMR and LLM re-ranking: <em>+12%</em> accuracy in generated insights and <em>+28%</em> search relevance.</> },
    ],
  },
  {
    name: 'Run',
    line: 'Keep it up, keep it affordable.',
    tools: ['GCP', 'BigQuery', 'Azure', 'AWS', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'Python', 'FastAPI', 'Streamlit'],
    proof: [
      { where: 'Infosys → Xoriant', text: <>Multi-cloud in practice: GCP and Azure for the RAG platform, and AWS (EC2, EMR, DynamoDB, S3) for high-availability application deployment.</> },
    ],
  },
  {
    name: 'Build',
    line: 'Where I started, and why the boring parts matter.',
    tools: ['Angular', 'Spring Boot', 'REST APIs', 'MySQL', 'AWS', 'Git'],
    proof: [
      { where: 'Xoriant', text: <>Led an internal portal for ACCORD Group, from Angular front end to Spring Boot services and MySQL, handling client and policy management with secure, cloud-based data.</> },
    ],
  },
];

const SCHOOL: [string, string][] = [
  ['M.S. Information Systems, UT Arlington', '3.89 GPA · 2024'],
  ['B.E. Computer Science, University of Pune', '3.60 GPA · 2020'],
  ['Infosys Certified Applied Generative AI Professional', 'May 2025'],
  ['AI Agents in LangGraph', 'Jul 2024'],
  ['First place, Datathon 2023', '250 teams'],
  ['Star Employee Award, from the client', 'Oct 2022'],
];

function LayerDetail({ layer }: { layer: (typeof LAYERS)[number] }) {
  return (
    <div key={layer.name} className="swap">
              <div className="mono flex flex-wrap gap-2 text-[12px]">
                {layer.tools.map((t) => (
                  <span key={t} className="rounded-full border border-[var(--line)] px-3 py-1.5 text-[#2f2c27]">{t}</span>
                ))}
              </div>
              <div className="mt-10 space-y-8">
                {layer.proof.map((p, i) => (
                  <div key={i}>
                    <div className="text-[13px] text-[var(--mute)]">At {p.where}</div>
                    <p className="serif mt-2 text-[clamp(1.25rem,2vw,1.7rem)] leading-snug text-[#4a463e] [&_em]:not-italic [&_em]:bg-[var(--hl)] [&_em]:px-1 [&_em]:text-[var(--bone)]">{p.text}</p>
                  </div>
                ))}
              </div>
            </div>
  );
}

function Toolbox() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number[]>([0]);
  const layer = LAYERS[active];
  return (
    <section id="toolbox" className="mx-auto max-w-[1280px] px-6 pb-24 pt-20 md:pb-28 md:pt-24">
      <Reveal>
        <Eyebrow>Toolbox</Eyebrow>
        <h2 className="display mt-8 max-w-3xl text-[clamp(2.4rem,5.5vw,5rem)] font-extrabold">Follow a request through my stack.</h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#4a463e]">
          Every layer below is something I’ve shipped, with the result that came out of it. Pick one.
        </p>
      </Reveal>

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
                className="flex min-h-[72px] w-full items-center justify-between gap-4 py-4 text-left"
              >
                <span>
                  <span className={`display block text-[2rem] font-extrabold transition-colors ${on ? 'text-[var(--accent)]' : 'text-[var(--bone)]'}`}>{l.name}</span>
                  <span className="mt-1 block text-[14px] text-[var(--mute)]">{l.line}</span>
                </span>
                <span className="plus mono flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-xl leading-none" aria-hidden>+</span>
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

      <div className="mt-14 hidden gap-10 lg:grid lg:grid-cols-[0.8fr_1.3fr]">
        <Reveal>
          <ol className="relative" role="tablist" aria-label="Stack layers">
            <span className="absolute bottom-6 left-[7px] top-6 w-px bg-[var(--line)]" aria-hidden />
            {LAYERS.map((l, i) => {
              const on = i === active;
              return (
                <li key={l.name} role="presentation">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls="layer-panel"
                    id={`layer-tab-${i}`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onKeyDown={(e) => {
                      const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
                      if (!d) return;
                      e.preventDefault();
                      const n = (i + d + LAYERS.length) % LAYERS.length;
                      setActive(n);
                      document.getElementById(`layer-tab-${n}`)?.focus();
                    }}
                    className="group relative flex w-full items-start gap-6 py-4 text-left"
                  >
                    <span className={`relative z-10 mt-[14px] h-[15px] w-[15px] shrink-0 rounded-full border transition-all duration-300 ${on ? 'scale-125 border-[var(--accent)] bg-[var(--accent)]' : 'border-[var(--mute)] bg-[var(--ink)] group-hover:border-[var(--bone)]'}`} />
                    <span>
                      <span className={`display block text-[clamp(1.9rem,3.4vw,3rem)] font-extrabold transition-colors duration-300 ${on ? 'text-[var(--accent)]' : 'text-[#7a7363] group-hover:text-[var(--bone)]'}`}>{l.name}</span>
                      <span className={`mt-1 block text-[15px] transition-all duration-300 ${on ? 'max-h-10 text-[var(--mute)] opacity-100' : 'max-h-0 overflow-hidden opacity-0'}`}>{l.line}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </Reveal>

        <Reveal delay={120}>
          <div id="layer-panel" role="tabpanel" className="sticky top-24 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-7 md:p-10">
            <LayerDetail layer={layer} />
          </div>
        </Reveal>
      </div>

      <Reveal>
        <div className="mt-24 border-t border-[var(--line)] pt-10">
          <Eyebrow>School and proof</Eyebrow>
          <dl className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {SCHOOL.map(([a, b]) => (
              <div key={a}>
                <dt className="text-[15px] text-[#2f2c27]">{a}</dt>
                <dd className="mono mt-0.5 text-[12px] text-[var(--mute)]">{b}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- Ask: a model-free "assistant" that searches the facts on this page ---------- */
interface Fact { id: string; topic: string; keys: string[]; a: string }
const FACTS: Fact[] = [
  { id: 'who', topic: 'About', keys: ['who', 'about', 'mayur', 'yourself', 'introduce', 'summary', 'background', 'engineer'], a: 'Mayur Jadhav is a Gen AI engineer in Dallas, Texas. He builds agentic platforms, RAG systems and knowledge graphs for enterprises. He works at AT&T and previously worked at Infosys.' },
  { id: 'att', topic: 'AT&T', keys: ['att', 'at&t', 'current', 'now', 'today', 'role', 'job', 'working', 'employer'], a: 'Since September 2025 he has been a Gen AI Engineer at AT&T: secure MCP integrations with LangGraph, Deep Agents with adaptive pipelines, and a Playwright browser agent.' },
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
  { id: 'open', topic: 'Availability', keys: ['open', 'available', 'availability', 'looking', 'roles', 'location', 'dallas', 'texas', 'remote', 'where', 'based', 'relocate'], a: 'He is open to new Gen AI, agent and data-platform roles and is based in Dallas, Texas. For location, remote or start-date questions, call or email.' },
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
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setStep(5); setTyped(words.length); return; }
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

  return (
    <section id="ask" className="mx-auto max-w-[1100px] px-6 pb-20 pt-20 md:pt-24">
      <Reveal>
        <Eyebrow>Ask my résumé</Eyebrow>
        <h2 className="display mt-8 max-w-3xl text-[clamp(2.4rem,5.5vw,5rem)] font-extrabold">Ask me anything it says.</h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#4a463e]">
          Type a question. This searches the facts on this page and answers from them. No AI model runs here, so it can’t make anything up.
        </p>
      </Reveal>
      <form
        className="mt-10 flex flex-col gap-3 sm:flex-row"
        onSubmit={(e) => { e.preventDefault(); ask(input); }}
      >
        <label htmlFor="ask-input" className="sr-only">Your question</label>
        <input
          id="ask-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. What did you build with RAG?"
          autoComplete="off"
          className="min-h-[52px] flex-1 rounded-full border-2 border-[var(--bone)] bg-[var(--panel)] px-6 text-[17px] outline-none placeholder:text-[#7a7363] focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        />
        <button type="submit" className="btn-accent min-h-[52px] rounded-full px-8 text-[16px] font-semibold">Ask</button>
      </form>
      <div className="mt-4 flex flex-wrap gap-2">
        {SUGGEST.map((q) => (
          <button key={q} type="button" onClick={() => ask(q)} className="rounded-full border border-[var(--line)] px-4 py-2 text-[14px] transition-colors hover:border-[var(--bone)]">{q}</button>
        ))}
      </div>

      <div className="mt-8 min-h-[16rem] rounded-xl border-2 border-[var(--bone)] bg-[var(--panel)] shadow-[5px_5px_0_var(--line)]" aria-live="polite">
        {!run ? (
          <p className="p-6 text-[var(--mute)]">Pick a question above or type your own. You’ll see each step it takes, then the answer.</p>
        ) : (
          <div className="p-6">
            <div className="mono space-y-1.5 text-[13px] text-[var(--mute)]">
              <div className="text-[var(--bone)]">$ ask &quot;{run.q}&quot;</div>
              {STEPS.map((n, i) => (
                <div key={n} className={i < step ? '' : 'invisible'}>› {n.padEnd(11, '\u00a0')} {lines[i]}</div>
              ))}
            </div>
            <p className="serif mt-6 max-w-2xl text-[clamp(1.2rem,2vw,1.55rem)] leading-snug text-[#2f2c27]">
              {words.slice(0, typed).join(' ')}
              {step >= 5 && typed < words.length && <span className="caret ml-1 inline-block h-[1em] align-text-bottom" aria-hidden />}
            </p>
            {finished && (
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px]">
                {hits.length > 1 && <span className="text-[var(--mute)]">Related:</span>}
                {hits.slice(1).map((h) => (
                  <button key={h.id} type="button" onClick={() => ask(h.topic)} className="callme font-semibold text-[var(--accent)]">{h.topic}</button>
                ))}
                {!hits.length && <a href={TEL} className="callme font-semibold text-[var(--accent)]">Call Mayur</a>}
                {hits.length > 0 && <span className="text-[var(--mute)]">Source: {hits[0].topic} on this page</span>}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function NowStrip() {
  return (
    <div className="border-y border-[var(--line)] bg-[var(--panel)]/60">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-8 gap-y-1 px-6 py-3 text-[14px]">
        <span className="flex items-center gap-2 font-semibold"><i className="live" /> Now</span>
        <span>Building secure, MCP-connected agents at AT&amp;T</span>
        <span className="text-[var(--mute)]">Open to Gen AI, agent and data-platform roles</span>
      </div>
    </div>
  );
}

function Fold() {
  return <div className="fold" aria-hidden />;
}

const PRINCIPLES = [
  ['Measure before shipping.', 'Every result on this page has a number because I set the baseline first.'],
  ['Retrieve before you generate.', 'Good answers start with the right context. That is why my work leans on hybrid search, HyDE and re-ranking.'],
  ['Secure by default.', 'Authentication, rate limits and encrypted channels go in with the first integration, not the last.'],
  ['Respect the boring parts.', 'Auth, deployment and data handling decide whether an agent survives production.'],
];

function HowIWork() {
  return (
    <div className="mt-20 border-t border-[var(--line)] pt-12">
      <Reveal>
        <h3 className="display text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold">How I work.</h3>
        <dl className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {PRINCIPLES.map(([t, d]) => (
            <div key={t}>
              <dt className="serif text-[1.35rem] font-semibold leading-snug"><span className="hl">{t}</span></dt>
              <dd className="mt-2 max-w-md text-[17px] leading-relaxed text-[#4a463e]">{d}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  );
}

function useKonami() {
  useEffect(() => {
    console.log('%cHi, Mayur here. Hiring? +1 (682) 374-5375', 'font: 600 14px Georgia; background:#ffe45c; color:#1b1b1f; padding:4px 8px');
    const seq = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let i = 0;
    const on = (e: KeyboardEvent) => {
      i = e.key === seq[i] ? i + 1 : e.key === seq[0] ? 1 : 0;
      if (i === seq.length) {
        i = 0;
        document.body.classList.add('party');
        setTimeout(() => document.body.classList.remove('party'), 4200);
      }
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, []);
}

function Faq() {
  const [open, setOpen] = useState<number[]>([0]);
  return (
    <section id="faq" className="mx-auto max-w-[1100px] px-6 pb-20 pt-20 md:pt-24">
      <Reveal>
        <Eyebrow>Quick answers</Eyebrow>
        <h2 className="display mt-8 max-w-3xl text-[clamp(2.4rem,5.5vw,5rem)] font-extrabold">Questions people ask.</h2>
      </Reveal>
      <div className="mt-12 border-t border-[var(--line)]">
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
                  className="flex min-h-[64px] w-full items-center justify-between gap-6 py-5 text-left text-xl font-semibold sm:text-2xl"
                >
                  <span>{f.q}</span>
                  <span className="plus flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-xl leading-none text-[var(--mute)]" aria-hidden>+</span>
                </button>
              </h3>
              <div id={`faq-${i}`} role="region" className={`panel ${on ? 'open' : ''}`}>
                <div>
                  <p className="max-w-2xl pb-7 text-[17px] leading-relaxed text-[#2f2c27]">{f.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };
  return (
    <section id="contact" className="border-t border-[var(--line)] pb-12 pt-20 md:pt-24">
      <div className="mx-auto max-w-[1280px] px-6">
        <Reveal>
          <p className="serif max-w-2xl text-[clamp(1.5rem,2.6vw,2.2rem)] leading-snug text-[#5c584e]">
            Hiring for Gen AI, agent or data-platform work?{' '}
            <span className="relative inline-block text-[var(--bone)]">
              Call me.
              <svg className="scribble absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" preserveAspectRatio="none" fill="none" aria-hidden>
                <path d="M2 8 C 30 2, 60 11, 100 6 S 170 3, 198 7" stroke="var(--pencil)" strokeWidth="2.5" strokeLinecap="round" pathLength="1" />
              </svg>
            </span>
          </p>
          <a href={TEL} className="callme display mt-10 inline-block text-[clamp(2.2rem,8vw,7rem)] font-extrabold">{PHONE}</a>
          <div className="hand mt-2 -rotate-1 text-2xl text-[var(--pencil)]">↑ direct line, I pick up</div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-20 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--line)] pt-10">
            <span className="text-[13px] text-[var(--mute)]">Or email</span>
            <a href={`mailto:${EMAIL}`} className="callme text-[clamp(1.4rem,3.2vw,2.6rem)] font-semibold tracking-tight">{EMAIL}</a>
            <button type="button" onClick={copyEmail} className="rounded-full border border-[var(--line)] px-4 py-2 text-[13px] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]" aria-live="polite">
              {copied ? 'Copied ✓' : 'Copy'}
            </button>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {[
              { name: 'LinkedIn', handle: 'in/mayurjv', href: LINKEDIN, icon: <LinkedInIcon /> },
              { name: 'GitHub', handle: 'MayurJadhav-1998', href: GITHUB, icon: <GitHubIcon /> },
            ].map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className="group flex items-center gap-5 rounded-2xl border border-[var(--line)] p-6 transition-colors hover:border-[var(--accent)] hover:bg-[var(--panel)]">
                <span className="text-[var(--bone)] transition-colors group-hover:text-[var(--accent)]">{s.icon}</span>
                <span>
                  <span className="block text-2xl font-semibold tracking-tight">{s.name}</span>
                  <span className="mono mt-1 block text-[12px] text-[var(--mute)]">{s.handle}</span>
                </span>
                <span className="ml-auto text-2xl transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden>↗</span>
              </a>
            ))}
          </div>
        </Reveal>

        <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 text-[13px] text-[var(--mute)]">
          <a href={RESUME} target="_blank" rel="noreferrer" className="quiet">Résumé (PDF) ↗</a>
          <a href={RESUME_DESIGNED} target="_blank" rel="noreferrer" className="quiet">Designed version ↗</a>
          <button type="button" onClick={() => window.print()} className="quiet">Print this page</button>
          <span className="ml-auto">Designed and coded by me · Updated {BUILT}</span>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  useKonami();
  return (
    <div className="pf">
      <a href="#main" className="sr-only z-[60] rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <Nav />
      <TabBar />
      <MarkerTool />
      <main id="main" className="pb-24 md:pb-0">
        <Hero />
        <NowStrip />
        <Ask />
        <Story />
        <Fold />
        <Receipts />
        <Fold />
        <Work />
        <Fold />
        <Career />
        <Fold />
        <Toolbox />
        <Faq />
        <Contact />
      </main>
    </div>
  );
}
