import { useId, type ReactNode } from "react";

// Drawn app windows with sample data. They follow each product's own colours; they are not real screenshots.
type Theme = { back: string; bg: string; panel: string; ink: string; mute: string; line: string; accent: string };

const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";
const OK = "#22a06b", BAD = "#e5484d", WARN = "#e5a50a";

function T({ x, y, s = 14, b, f, a, m, children }: { x: number; y: number; s?: number; b?: boolean; f: string; a?: "middle" | "end"; m?: boolean; children: ReactNode }) {
  return <text x={x} y={y} fontSize={s} fontWeight={b ? 700 : 400} fill={f} textAnchor={a} fontFamily={m ? MONO : undefined}>{children}</text>;
}
function R({ x, y, w, h, r = 6, f = "none", s }: { x: number; y: number; w: number; h: number; r?: number; f?: string; s?: string }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={f} stroke={s} />;
}
function Button({ x, y, w, f, ink = "#fff", children }: { x: number; y: number; w: number; f: string; ink?: string; children: ReactNode }) {
  return <><R x={x} y={y} w={w} h={28} f={f} /><T x={x + w / 2} y={y + 19} s={13} b f={ink} a="middle">{children}</T></>;
}
function Badge({ x, y, w, f, children }: { x: number; y: number; w: number; f: string; children: ReactNode }) {
  return <><rect x={x} y={y} width={w} height={20} rx={4} fill={f} fillOpacity={0.16} /><T x={x + w / 2} y={y + 14} s={12} b f={f} a="middle">{children}</T></>;
}
function Line({ d, c, w = 2.5, fill = "none" }: { d: string; c: string; w?: number; fill?: string }) {
  return <path d={d} stroke={c} strokeWidth={w} fill={fill} strokeLinecap="round" strokeLinejoin="round" />;
}
function Side({ t, items, on = 0, title }: { t: Theme; items: string[]; on?: number; title: string }) {
  return <><rect width={136} height={300} fill={t.panel} /><path d="M136 0V300" stroke={t.line} /><T x={16} y={30} s={15} b f={t.ink}>{title}</T>
    {items.map((item, i) => <g key={item}>{i === on && <R x={8} y={48 + i * 30} w={120} h={26} f={t.accent + "2b"} />}<T x={18} y={66 + i * 30} s={13} b={i === on} f={i === on ? t.accent : t.mute}>{item}</T></g>)}</>;
}
function Stat({ t, x, y, w, label, value, color }: { t: Theme; x: number; y: number; w: number; label: string; value: string; color?: string }) {
  return <><R x={x} y={y} w={w} h={62} f={t.panel} s={t.line} /><T x={x + 12} y={y + 22} s={12} f={t.mute}>{label}</T><T x={x + 12} y={y + 48} s={20} b f={color || t.ink}>{value}</T></>;
}
function Code({ x, y, lines, size = 13, gap = 21 }: { x: number; y: number; lines: [string, string][]; size?: number; gap?: number }) {
  return <>{lines.map(([text, color], i) => <text key={i} x={x} y={y + i * gap} fontSize={size} fill={color} fontFamily={MONO} xmlSpace="preserve">{text}</text>)}</>;
}

const dark = (accent: string, back: string, bg = "#0d1117"): Theme => ({ back, bg, panel: "#161b22", ink: "#f0f3f6", mute: "#8d96a0", line: "#2a313a", accent });
const light = (accent: string, back: string, bg = "#ffffff", panel = "#f6f7f8"): Theme => ({ back, bg, panel, ink: "#17201b", mute: "#66706a", line: "#dfe3e0", accent });

type Art = { url: string; t: Theme; draw: (t: Theme) => ReactNode };

const art: Record<string, Art> = {
  FlagTGL: { url: "app.flagtgl.com/flags", t: light("#2748d9", "#cfd6f2", "#f5f4ee", "#ffffff"), draw: (t) => <>
    <T x={22} y={34} s={19} b f={t.ink}>Feature flags</T><Button x={450} y={14} w={90} f={t.accent}>New flag</Button>
    {[["New checkout", "checkout-v2", 100], ["Dark mode", "ui-dark", 45], ["AI search", "search-ai", 10], ["Annual billing", "billing-annual", 0]].map(([name, key, pct], i) => { const y = 58 + i * 58, on = Number(pct) > 0; return <g key={key}>
      <R x={22} y={y} w={518} h={48} f={t.panel} s={t.line} /><T x={38} y={y + 21} s={14} b f={t.ink}>{name}</T><T x={38} y={y + 38} s={12} m f={t.mute}>{key}</T>
      <R x={250} y={y + 21} w={140} h={6} r={3} f={t.line} /><R x={250} y={y + 21} w={Number(pct) * 1.4} h={6} r={3} f={t.accent} /><T x={404} y={y + 29} s={13} f={t.mute}>{pct}%</T>
      <R x={478} y={y + 12} w={44} h={24} r={12} f={on ? t.accent : "#c3c8c4"} /><circle cx={on ? 510 : 490} cy={y + 24} r={9} fill="#fff" /></g>; })}
  </> },
  "AI Agent Lens": { url: "aiagentlens.com/decisions", t: light("#1f7a57", "#bfd9cb", "#f4f5ee", "#ffffff"), draw: (t) => <>
    <Side t={t} title="Agent Lens" items={["Decisions", "Policies", "Agents", "Evidence"]} /><T x={156} y={32} s={18} b f={t.ink}>Agent decisions</T><Badge x={462} y={17} w={80} f={t.accent}>Enforcing</Badge>
    {[["git status", "Allowed", OK], ["cat ~/.ssh/id_ed25519", "Blocked", BAD], ["npm test", "Allowed", OK], ["mcp: send_email", "Needs review", "#a66f00"], ["curl unknown-host.sh", "Blocked", BAD]].map(([command, state, color], i) => <g key={command}>
      <R x={156} y={50 + i * 46} w={386} h={38} f={t.panel} s={t.line} /><T x={170} y={74 + i * 46} s={13} m f={t.ink}>{command}</T><Badge x={438} y={59 + i * 46} w={94} f={color}>{state}</Badge></g>)}
  </> },
  TaskAI: { url: "taskai.cc/app/projects/1", t: light("#5b5fd0", "#d3d4f0"), draw: (t) => <>
    <Side t={t} title="My workspace" items={["Board", "Roadmap", "Wiki", "Sprints", "Memories"]} /><T x={156} y={32} s={17} b f={t.ink}>Sprint 3</T><Badge x={428} y={17} w={114} f={t.accent}>MCP connected</Badge>
    {[["To do", ["Set up auth flow", "Design tokens"]], ["In progress", ["MCP integration", "Drag and drop"]], ["Done", ["GitHub sync", "Wiki editor"]]].map(([column, tasks], c) => { const x = 156 + c * 131; return <g key={String(column)}>
      <T x={x} y={64} s={13} b f={[t.mute, "#a66f00", OK][c]}>{column}</T>
      {(tasks as string[]).map((task, i) => <g key={task}><R x={x} y={76 + i * 92} w={123} h={82} f="#fff" s={t.line} /><T x={x + 10} y={98 + i * 92} s={12.5} b f={t.ink}>{task}</T><Badge x={x + 10} y={122 + i * 92} w={58} f={[OK, t.accent][(c + i) % 2]}>{["backend", "ai"][(c + i) % 2]}</Badge><circle cx={x + 105} cy={132 + i * 92} r={9} fill={["#e79c6b", "#6ba8a0", "#8d7bd0"][(c + i) % 3]} /></g>)}</g>; })}
  </> },
  "llm-brain & Brain Hub": { url: "localhost/hub", t: dark("#7cc4a0", "#28483a", "#0e1512"), draw: (t) => <>
    <Side t={t} title="Brain Hub" items={["Sessions", "Queue", "Memory", "Reviews"]} /><T x={156} y={32} s={17} b f={t.ink}>3 agents at work</T>
    {[["Claude Code", "Fix login redirect", "Working"], ["Codex", "Review pull request 42", "Review"], ["Antigravity", "Update API docs", "Done"]].map(([agent, task, state], i) => <g key={agent}>
      <R x={156} y={48 + i * 56} w={386} h={48} f={t.panel} s={t.line} /><circle cx={174} cy={72 + i * 56} r={5} fill={[OK, WARN, "#5b8def"][i]} /><T x={190} y={68 + i * 56} s={13.5} b f={t.ink}>{agent}</T><T x={190} y={86 + i * 56} s={12.5} f={t.mute}>{task}</T><Badge x={462} y={62 + i * 56} w={68} f={[OK, WARN, "#7ea6f5"][i]}>{state}</Badge></g>)}
    <R x={156} y={218} w={386} h={62} f={t.panel} s={t.line} /><T x={170} y={240} s={12.5} b f={t.accent}>Shared memory</T><T x={170} y={262} s={13} f={t.ink}>Run migrations before the test suite.</T>
  </> },
  Nods: { url: "nods.fyi", t: light("#5636d3", "#d9d0f7", "#ffffff", "#f7f5ff"), draw: (t) => <>
    <Side t={t} title="Nods" items={["Today", "Meetings", "People", "Settings"]} on={1} /><T x={156} y={32} s={17} b f={t.ink}>Design review</T><T x={542} y={32} s={13} a="end" f={t.mute}>24:18</T>
    <R x={156} y={46} w={386} h={70} f={t.panel} />{Array.from({ length: 58 }, (_, i) => { const h = 6 + Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.17)) * 46; return <R key={i} x={168 + i * 6.3} y={81 - h / 2} w={3} h={h} r={1.5} f={i < 34 ? t.accent : "#c5b9f2"} />; })}
    <T x={156} y={146} s={14} b f={t.ink}>Summary</T><T x={156} y={168} s={13} f={t.mute}>The team chose the shorter sign-up form.</T><T x={156} y={188} s={13} f={t.mute}>Testing starts on Monday.</T>
    <T x={156} y={220} s={14} b f={t.ink}>Next steps</T>{["Send the new form to Maya", "Book five test calls"].map((step, i) => <g key={step}><R x={156} y={232 + i * 26} w={16} h={16} r={4} f={i ? "#fff" : t.accent} s={t.accent} />{!i && <Line d="M160 240l3 3 6-6" c="#fff" w={2} />}<T x={182} y={245 + i * 26} s={13} f={t.ink}>{step}</T></g>)}
  </> },
  Biswise: { url: "biswise.ca", t: light("#fa501a", "#f5cdbd"), draw: (t) => <>
    <rect x={320} width={240} height={300} fill="#161616" /><T x={24} y={34} s={16} b f={t.ink}>Biswise</T><T x={106} y={34} s={12} f={t.mute}>Services</T><T x={166} y={34} s={12} f={t.mute}>Example</T><Button x={440} y={14} w={100} f={t.accent} ink="#161616">Get in touch</Button>
    <T x={24} y={110} s={30} b f={t.ink}>Find and fix</T><T x={24} y={144} s={30} b f={t.ink}>your biggest</T><T x={24} y={178} s={30} b f={t.ink}>security threats.</T><T x={24} y={208} s={13} f={t.mute}>Applications, cloud and AI agents</T><Button x={24} y={228} w={150} f={t.accent} ink="#161616">Discuss your security</Button>
    {Array.from({ length: 40 }, (_, i) => <ellipse key={i} cx={440} cy={168} rx={88} ry={42} transform={`rotate(${i * 4.5} 440 168)`} fill="none" stroke={t.accent} strokeWidth={0.8} />)}
  </> },
  Pingrly: { url: "pingrly.com/status", t: light("#f2550f", "#f3cdb8", "#fbf9f3", "#ffffff"), draw: (t) => <>
    <R x={22} y={18} w={518} h={46} f="#17382f" /><circle cx={44} cy={41} r={7} fill="#4ade80" /><T x={62} y={46} s={16} b f="#fff">All systems operational</T><T x={524} y={46} s={12.5} a="end" f="#b9cfc5">Checked 20 s ago</T>
    {[["Website", "99.99%", "84 ms"], ["API", "99.97%", "112 ms"], ["Nightly backup", "100%", "OK"]].map(([name, up, ms], r) => <g key={name}><R x={22} y={76 + r * 70} w={518} h={60} f={t.panel} s={t.line} /><T x={38} y={99 + r * 70} s={14} b f={t.ink}>{name}</T><T x={524} y={99 + r * 70} s={13} b a="end" f={OK}>{up}</T><T x={450} y={99 + r * 70} s={12.5} a="end" f={t.mute}>{ms}</T>
      {Array.from({ length: 60 }, (_, i) => <R key={i} x={38 + i * 8.1} y={108 + r * 70} w={5.4} h={18} r={1.5} f={(r === 1 && i === 41) || (r === 0 && i === 17) ? t.accent : "#4cb58a"} />)}</g>)}
  </> },
  TickrAPI: { url: "tickrapi.com/docs", t: dark("#f5b041", "#5b4420"), draw: (t) => <>
    <T x={22} y={34} s={16} b f={t.ink}>AAPL</T><T x={70} y={34} s={13} f={t.mute}>Daily close, sample data</T><T x={300} y={34} s={16} b a="end" f={OK}>+1.24%</T>
    {[80, 130, 180, 230].map((y) => <path key={y} d={`M22 ${y}H300`} stroke={t.line} />)}
    {[150, 138, 146, 128, 134, 116, 124, 104, 112, 92, 98, 78].map((y, i) => { const up = i % 2 === 1 || i === 0; return <g key={i}><path d={`M${36 + i * 22.6} ${y - 14}V${y + 44}`} stroke={up ? OK : BAD} /><R x={31 + i * 22.6} y={y} w={10} h={28} r={1} f={up ? OK : BAD} /></g>; })}
    <T x={22} y={272} s={12} f={t.mute}>Sep</T><T x={155} y={272} s={12} f={t.mute}>Oct</T><T x={280} y={272} s={12} f={t.mute}>Nov</T>
    <R x={320} y={18} w={220} h={262} f={t.panel} s={t.line} /><Code x={334} y={44} lines={[["GET /v1/bars/AAPL", t.accent], ["", ""], ["{", t.mute], ['  "symbol": "AAPL",', t.ink], ['  "range": "3mo",', t.ink], ['  "bars": [', t.ink], ['    { "c": 231.4 },', "#8fd3b6"], ['    { "c": 234.3 }', "#8fd3b6"], ["  ]", t.ink], ["}", t.mute]]} />
  </> },
  Folioworth: { url: "folioworth.com/app", t: light("#14776a", "#c2ddd6", "#fbf7ea", "#ffffff"), draw: (t) => <>
    <Side t={t} title="FolioWorth" items={["Net worth", "Accounts", "Investments", "Budget", "Reports"]} /><T x={156} y={30} s={13} f={t.mute}>Household net worth, sample data</T><T x={156} y={62} s={28} b f={t.ink}>$482,150</T><Badge x={300} y={43} w={64} f={OK}>+6.2%</Badge>
    <path d="M156 168C190 160 206 166 236 148S296 142 326 124 388 128 420 104 492 96 542 78V178H156Z" fill={t.accent} fillOpacity={0.14} /><Line d="M156 168C190 160 206 166 236 148S296 142 326 124 388 128 420 104 492 96 542 78" c={t.accent} />
    {[["Registered accounts", "$214,300", 0.72], ["Home equity", "$186,000", 0.6], ["Savings", "$81,850", 0.28]].map(([name, value, share], i) => <g key={name}><T x={156} y={204 + i * 32} s={13} f={t.ink}>{name}</T><T x={542} y={204 + i * 32} s={13} b a="end" f={t.ink}>{value}</T><R x={156} y={211 + i * 32} w={386} h={5} r={2.5} f={t.line} /><R x={156} y={211 + i * 32} w={386 * Number(share)} h={5} r={2.5} f={t.accent} /></g>)}
  </> },
  "anshumanbiswas.com": { url: "anshumanbiswas.com", t: light("#1d5c3f", "#c4d8cb"), draw: (t) => <>
    <rect width={560} height={112} fill="#1d4a35" /><T x={24} y={28} s={13} b f="#fff">Anshuman Biswas</T><T x={536} y={28} s={12} a="end" f="#dbe6df">Blog   Guides   Books   Papers</T><text x={24} y={76} fontSize={28} fill="#fff" fontFamily="var(--font-serif), serif">Engineering Insights</text><T x={24} y={97} s={12.5} f="#dbe6df">Cybersecurity, AI agents and cloud infrastructure</T>
    {[["AI security", "MCP is everywhere.", "So are its attack surfaces.", "#28594a"], ["AI", "The knowledge spine:", "why context beats size", "#8a6a2c"]].map(([tag, one, two, color], i) => <g key={tag}><R x={24} y={128 + i * 84} w={118} h={70} r={4} f={color} /><Line d={i ? `M42 ${238 + 20}l22-20 20 12 34-26` : "M83 142l24 9v14c0 14-11 21-24 25-13-4-24-11-24-25v-14z"} c="#ffffffb8" w={2.5} /><T x={160} y={144 + i * 84} s={12} b f={t.accent}>{tag}</T><text x={160} y={166 + i * 84} fontSize={18} fill={t.ink} fontFamily="var(--font-serif), serif">{one}</text><text x={160} y={188 + i * 84} fontSize={18} fill={t.ink} fontFamily="var(--font-serif), serif">{two}</text></g>)}
  </> },
  "Trading Pod": { url: "trade.folioworth.com", t: dark("#2dd4a0", "#1d4b43", "#0b1014"), draw: (t) => <>
    <T x={22} y={34} s={17} b f={t.ink}>Trading Pod</T><Badge x={136} y={19} w={78} f={t.accent}>Paper</Badge><R x={424} y={14} w={116} h={28} f="#3a1519" s={BAD} /><T x={482} y={33} s={13} b a="middle" f="#ff8b8f">Kill switch</T>
    <Stat t={t} x={22} y={56} w={122} label="Regime" value="Risk on" color={t.accent} /><Stat t={t} x={154} y={56} w={122} label="Exposure" value="42%" /><Stat t={t} x={286} y={56} w={122} label="Drawdown" value="-3.1%" /><Stat t={t} x={418} y={56} w={122} label="Drift check" value="Pass" color={t.accent} />
    <R x={22} y={130} w={518} h={152} f={t.panel} s={t.line} /><T x={36} y={152} s={12.5} f={t.mute}>Live versus backtest, sample data</T><T x={458} y={152} s={12} f={t.accent}>Live</T><T x={490} y={152} s={12} f="#7c93b8">Test</T>
    {[180, 210, 240].map((y) => <path key={y} d={`M36 ${y}H526`} stroke={t.line} />)}<Line d="M36 262L78 252 120 256 162 238 204 242 246 224 288 230 330 210 372 214 414 196 456 200 498 184 526 178" c="#7c93b8" w={2} /><Line d="M36 264L78 256 120 248 162 244 204 232 246 236 288 220 330 216 372 204 414 206 456 188 498 190 526 170" c={t.accent} />
  </> },
  "Questrade Reserve": { url: "questrade.folioworth.com", t: dark("#34b27b", "#23463a", "#0b0f12"), draw: (t) => <>
    <T x={22} y={34} s={17} b f={t.ink}>Today&apos;s session</T><Badge x={452} y={19} w={88} f={WARN}>Dry run</Badge>
    <T x={22} y={66} s={13} f={t.mute}>Trades in the last 12 months</T><T x={540} y={66} s={13} b a="end" f={t.ink}>148 of 200</T><R x={22} y={76} w={518} h={10} r={5} f={t.line} /><R x={22} y={76} w={383} h={10} r={5} f={t.accent} />
    <T x={22} y={118} s={12} f={t.mute}>Account</T><T x={190} y={118} s={12} f={t.mute}>Buy</T><T x={330} y={118} s={12} f={t.mute}>Cash check</T>
    {[["TFSA", "1 × XEQT", "Ready", true], ["RRSP", "1 × VFV", "Ready", true], ["RESP", "1 × XIC", "Cash floor", false]].map(([account, order, state, ok], i) => <g key={String(account)}><R x={22} y={128 + i * 48} w={518} h={40} f={t.panel} s={t.line} /><T x={36} y={153 + i * 48} s={14} b f={t.ink}>{account}</T><T x={190} y={153 + i * 48} s={13.5} m f={t.ink}>{order}</T><circle cx={336} cy={148 + i * 48} r={5} fill={ok ? OK : WARN} /><T x={350} y={153 + i * 48} s={13} f={t.mute}>{state}</T><T x={526} y={153 + i * 48} s={13} b a="end" f={ok ? t.accent : t.mute}>{ok ? "Approve" : "Skipped"}</T></g>)}
  </> },
  "llm-learn": { url: "localhost/courses/coffee", t: light("#b4552d", "#ecd2c4", "#fffaf5", "#fbf0e8"), draw: (t) => <>
    <Side t={t} title="Coffee" items={["1. The bean", "2. Roasting", "3. Grinding", "4. Brewing", "Quiz"]} on={2} /><T x={156} y={34} s={19} b f={t.ink}>Why grind size matters</T><T x={156} y={64} s={14} f={t.mute}>Water pulls flavour from the surface.</T><R x={154} y={74} w={212} h={22} r={4} f="#f7d9c8" /><T x={158} y={90} s={14} f={t.ink}>A finer grind has more surface,</T><T x={156} y={114} s={14} f={t.mute}>so the flavour comes out faster.</T>
    <R x={156} y={134} w={386} h={62} f={t.panel} /><circle cx={184} cy={165} r={16} fill={t.accent} /><path d="M179 157l13 8-13 8z" fill="#fff" /><R x={214} y={163} w={270} h={4} r={2} f="#e6cdbf" /><R x={214} y={163} w={118} h={4} r={2} f={t.accent} /><circle cx={332} cy={165} r={6} fill={t.accent} /><T x={496} y={170} s={12.5} f={t.mute}>4:12</T>
    <R x={156} y={212} w={386} h={68} f="#fff" s={t.line} /><T x={170} y={236} s={13} b f={t.accent}>You asked</T><T x={170} y={260} s={14} f={t.ink}>What if my coffee tastes bitter?</T>
  </> },
  LifeAI: { url: "lifeai.cc/today", t: light("#2f7050", "#c5dccf", "#ffffff", "#f3f8f5"), draw: (t) => <>
    <T x={22} y={34} s={19} b f={t.ink}>Today</T><T x={540} y={34} s={13} a="end" f={t.mute}>Sample day</T>
    {[["Protein", 0.78, "118 g"], ["Movement", 0.6, "42 min"], ["Sleep", 0.9, "7 h 20"]].map(([name, share, value], i) => { const x = 70 + i * 104, c = 2 * Math.PI * 34; return <g key={String(name)}><circle cx={x} cy={98} r={34} fill="none" stroke="#e1ebe5" strokeWidth={9} /><circle cx={x} cy={98} r={34} fill="none" stroke={[t.accent, "#e08a3c", "#5b78c7"][i]} strokeWidth={9} strokeLinecap="round" strokeDasharray={`${c * Number(share)} ${c}`} transform={`rotate(-90 ${x} 98)`} /><T x={x} y={103} s={13} b a="middle" f={t.ink}>{value}</T><T x={x} y={156} s={13} a="middle" f={t.mute}>{name}</T></g>; })}
    <R x={336} y={52} w={204} h={110} f={t.panel} /><T x={350} y={76} s={13} b f={t.ink}>Resting heart rate</T><T x={350} y={102} s={20} b f={t.accent}>58 bpm</T><Line d="M350 144l26-8 26 5 26-12 26 4 26-9 26 3 18-7" c={t.accent} />
    {[["Breakfast", "Oats, yogurt, berries", "420 kcal"], ["Workout", "Upper body, 5 exercises", "42 min"], ["Lunch", "Chicken, rice, greens", "610 kcal"]].map(([name, detail, value], i) => <g key={name}><path d={`M22 ${178 + i * 38}H540`} stroke={t.line} /><T x={22} y={202 + i * 38} s={14} b f={t.ink}>{name}</T><T x={112} y={202 + i * 38} s={13} f={t.mute}>{detail}</T><T x={540} y={202 + i * 38} s={13} b a="end" f={t.ink}>{value}</T></g>)}
  </> },
  "75 Hard": { url: "75hard.biswas.me", t: dark("#ff6b35", "#6b3420", "#0c0b0b"), draw: (t) => <>
    <T x={22} y={38} s={22} b f={t.ink}>Day 48</T><T x={104} y={38} s={14} f={t.mute}>of 75</T><Badge x={452} y={20} w={88} f={t.accent}>4 of 6 done</Badge>
    {Array.from({ length: 75 }, (_, i) => <R key={i} x={22 + (i % 15) * 17.4} y={58 + Math.floor(i / 15) * 17.4} w={14} h={14} r={3} f={i < 47 ? t.accent : i === 47 ? "#ffb596" : "#262120"} />)}
    <R x={300} y={56} w={240} h={90} f={t.panel} s={t.line} /><T x={314} y={80} s={13} f={t.mute}>Calories today</T><T x={314} y={106} s={20} b f={t.ink}>1,640</T><R x={314} y={120} w={212} h={7} r={3} f={t.line} /><R x={314} y={120} w={152} h={7} r={3} f={t.accent} />
    {["Outdoor workout", "Second workout", "Follow the diet", "Drink the water", "Read 10 pages", "Progress photo"].map((task, i) => { const x = 22 + (i % 2) * 264, y = 162 + Math.floor(i / 2) * 42; return <g key={task}><R x={x} y={y} w={254} h={34} f={t.panel} s={t.line} /><R x={x + 12} y={y + 9} w={16} h={16} r={4} f={i < 4 ? t.accent : "none"} s={t.accent} />{i < 4 && <Line d={`M${x + 16} ${y + 17}l3 3 6-6`} c="#0c0b0b" w={2} />}<T x={x + 40} y={y + 22} s={13} f={i < 4 ? t.mute : t.ink}>{task}</T></g>; })}
  </> },
  Pool: { url: "pool.biswas.me", t: dark("#2fd0c4", "#1a4f58", "#080c14"), draw: (t) => <>
    <T x={22} y={34} s={17} b f={t.ink}>Backyard pool</T><Button x={440} y={14} w={100} f={t.accent} ink="#06201e">Log a test</Button>
    <Stat t={t} x={22} y={56} w={122} label="Water quality" value="82 / 100" color={t.accent} /><Stat t={t} x={154} y={56} w={122} label="Season spend" value="$1,284" /><Stat t={t} x={286} y={56} w={122} label="Last test" value="Today" /><Stat t={t} x={418} y={56} w={122} label="Water" value="27 °C" />
    {[["pH", 0.52, "7.5"], ["Free chlorine", 0.38, "2.1 ppm"], ["Alkalinity", 0.6, "96 ppm"], ["Salt", 0.82, "3,650 ppm"]].map(([name, at, value], i) => <g key={String(name)}><T x={22} y={154 + i * 36} s={13.5} f={t.ink}>{name}</T><R x={140} y={145 + i * 36} w={290} h={8} r={4} f={t.line} /><R x={230} y={145 + i * 36} w={116} h={8} r={4} f="#1c6b66" /><circle cx={140 + 290 * Number(at)} cy={149 + i * 36} r={7} fill={i === 3 ? WARN : t.accent} /><T x={540} y={154 + i * 36} s={13.5} b a="end" f={i === 3 ? WARN : t.ink}>{value}</T></g>)}
  </> },
  Learn: { url: "learn.biswas.me/read", t: light("#8a3f1c", "#e3d3bf", "#f8f2e7", "#f1e7d6"), draw: (t) => <>
    <Side t={t} title="Contents" items={["1. Consistency", "2. Replication", "3. Sharding", "4. Queues", "5. Caching"]} on={1} />
    <text x={160} y={42} fontSize={24} fill={t.ink} fontFamily="var(--font-serif), serif">Replication</text>{["A replica is a copy of the same data on another", "machine. Copies keep a service available when one", "machine fails, and they put data near its readers."].map((line, i) => <text key={line} x={160} y={72 + i * 22} fontSize={15} fill="#4d463c" fontFamily="var(--font-serif), serif">{line}</text>)}
    <R x={160} y={134} w={380} h={82} f={t.panel} />{["Leader", "Replica A", "Replica B"].map((name, i) => <g key={name}><R x={176 + i * 122} y={158} w={100} h={34} f="#fff" s={i ? "#d5c5ab" : t.accent} /><T x={226 + i * 122} y={180} s={13} b a="middle" f={i ? t.mute : t.accent}>{name}</T>{i < 2 && <Line d={`M${278 + i * 122} 175h16`} c={t.accent} w={2} />}</g>)}
    <R x={160} y={230} w={380} h={50} f="#fff" s="#dccfb9" /><T x={174} y={250} s={12.5} b f={t.accent}>Ask about this page</T><T x={174} y={269} s={13} f={t.mute}>When does a replica fall behind?</T>
  </> },
  "go-ai": { url: "github.com/anchoo2kewl/go-ai", t: dark("#a78bfa", "#3a3160"), draw: (t) => <>
    <R x={22} y={18} w={270} h={262} f={t.panel} s={t.line} /><Code x={36} y={46} lines={[["client := ai.New(", t.ink], ["  ai.Claude(key),", "#c4b5fd"], ["  ai.OpenAI(key),", "#c4b5fd"], ["  ai.Gemini(key),", "#c4b5fd"], [")", t.ink], ["", ""], ["reply, err :=", t.ink], ["  client.Chat(ctx, msg)", "#8fd3b6"], ["", ""], ["// tries the next one", t.mute], ["// when a provider fails", t.mute]]} />
    {[["Claude", "Timed out", BAD], ["OpenAI", "Answered, 1.2 s", OK], ["Gemini", "Standby", t.mute]].map(([name, state, color], i) => <g key={name}><R x={316} y={30 + i * 84} w={224} h={60} f={t.panel} s={i === 1 ? t.accent : t.line} /><circle cx={336} cy={60 + i * 84} r={6} fill={color} /><T x={354} y={56 + i * 84} s={15} b f={t.ink}>{name}</T><T x={354} y={76 + i * 84} s={12.5} f={t.mute}>{state}</T>{i < 2 && <Line d={`M428 ${92 + i * 84}v18m-5-5l5 5 5-5`} c={t.mute} w={2} />}</g>)}
  </> },
  "go-learn": { url: "github.com/anchoo2kewl/go-learn", t: dark("#e59a6f", "#5c3a28", "#14100e"), draw: (t) => <>
    <Code x={24} y={42} lines={[["$ go-learn serve --topic \"tides\"", t.accent], ["planning   6 lessons", t.mute], ["speech     local voice ready", t.mute], ["listening  http://localhost:8080", "#8fd3b6"]]} />
    <R x={22} y={128} w={518} h={152} f={t.panel} s={t.line} /><T x={40} y={156} s={15} b f={t.ink}>Lesson 2: Why there are two tides</T>{Array.from({ length: 78 }, (_, i) => { const h = 5 + Math.abs(Math.sin(i * 0.41) * Math.sin(i * 0.13 + 1)) * 48; return <R key={i} x={40 + i * 6.2} y={204 - h / 2} w={3.2} h={h} r={1.6} f={i < 31 ? t.accent : "#4a3a31"} />; })}<T x={40} y={262} s={13} f={t.mute}>Playing 1:48 of 4:30</T><T x={522} y={262} s={13} a="end" f={t.ink}>Ask a question</T>
  </> },
  "go-wiki": { url: "localhost/wiki/deploy", t: light("#1673b1", "#c0d9ea"), draw: (t) => <>
    <rect width={280} height={300} fill={t.panel} /><path d="M280 0V300M0 38H560" stroke={t.line} /><T x={20} y={25} s={13} b f={t.accent}>Markdown</T><T x={300} y={25} s={13} b f={t.accent}>Preview</T><T x={540} y={25} s={12.5} a="end" f={OK}>Saved</T>
    <Code x={20} y={68} lines={[["# Deploy guide", t.accent], ["", ""], ["Run the checks **first**.", t.ink], ["", ""], ["1. Build the image", t.ink], ["2. Push to staging", t.ink], ["3. Check the site", t.ink], ["", ""], ["`make deploy`", "#a0451f"]]} />
    <T x={300} y={76} s={24} b f={t.ink}>Deploy guide</T><text x={300} y={110} fontSize={14} fill={t.ink}>Run the checks <tspan fontWeight={700}>first</tspan>.</text>{["Build the image", "Push to staging", "Check the site"].map((step, i) => <g key={step}><T x={304} y={146 + i * 26} s={14} b f={t.accent}>{i + 1}.</T><T x={324} y={146 + i * 26} s={14} f={t.ink}>{step}</T></g>)}<R x={300} y={218} w={110} h={28} f="#eef1f3" /><T x={312} y={237} s={13} m f="#a0451f">make deploy</T>
  </> },
  "go-draw": { url: "draw.biswas.me", t: light("#5b57e0", "#cfd0f2"), draw: (t) => <>
    {Array.from({ length: 14 * 7 }, (_, i) => <circle key={i} cx={30 + (i % 14) * 39} cy={62 + Math.floor(i / 14) * 38} r={1} fill="#c9ced3" />)}<R x={150} y={10} w={260} h={32} r={8} f="#fff" s={t.line} /><R x={156} y={14} w={26} h={24} f={t.accent} /><path d="M165 20l9 6-5 1-2 5z" fill="#fff" /><rect x={196} y={19} width={15} height={13} fill="none" stroke={t.ink} /><circle cx={237} cy={26} r={7.5} fill="none" stroke={t.ink} /><path d="M263 32l14-12M294 32l14-12m-7 0h7v7" stroke={t.ink} fill="none" /><T x={326} y={31} s={15} b f={t.ink}>T</T><T x={356} y={30} s={13} b f={t.accent}>Share</T>
    <Line d="M52 96q60-5 118 1 3 30-1 58-58 5-116 0-4-30-1-59z" c="#2a62c9" fill="#dbe8ff" /><T x={111} y={131} s={15} b a="middle" f="#1e4a9b">Browser</T><Line d="M226 100q58-6 112 0 4 28 0 56-56 6-112 0-3-28 0-56z" c="#2f8a5c" fill="#d9f2e4" /><T x={282} y={134} s={15} b a="middle" f="#1f6643">API</T><Line d="M412 108c0-16 90-16 90 0v44c0 16-90 16-90 0zM412 108c0 16 90 16 90 0" c="#b5641b" fill="#fdebd3" /><T x={457} y={146} s={15} b a="middle" f="#8b4a10">Data</T>
    <Line d="M174 127q22-6 46 0m-9-7l10 7-10 8M344 129q30-6 60 0m-9-7l10 7-10 8" c={t.ink} w={2} /><Line d="M282 162q-4 32 2 50m-8-8l8 9 6-11" c={t.ink} w={2} /><Line d="M204 220q80-7 158 0 3 24 0 46-80 6-158 0-3-24 0-46z" c="#7a4fc0" fill="#ece2fb" /><T x={283} y={249} s={15} b a="middle" f="#57349a">Background jobs</T>
  </> },
  "go-blog": { url: "localhost/blog", t: light("#c2334d", "#efccd3"), draw: (t) => <>
    <T x={24} y={38} s={20} b f={t.ink}>Field journal</T><T x={536} y={37} s={13} a="end" f={t.accent}>RSS</T>
    {[["Shipping small changes", "How short reviews keep a team fast.", "4 min"], ["Notes on Go templates", "Blocks, defaults and safe escaping.", "6 min"], ["A quieter build log", "Show the one line that matters.", "3 min"]].map(([title, text, time], i) => <g key={title}><path d={`M24 ${56 + i * 78}H536`} stroke={t.line} /><R x={24} y={70 + i * 78} w={74} h={50} r={4} f={["#f3dbe0", "#dde7f3", "#e6efdc"][i]} /><Line d={[`M36 108l14-18 11 11 10-15 14 22`, `M42 164l-10 9 10 9m36-18l10 9-10 9m-14-22l-8 26`, `M38 242h46m-46 10h34m-34 10h40`][i]} c={["#c2334d", "#3b6db0", "#5b8a34"][i]} w={2.5} /><T x={116} y={88 + i * 78} s={16} b f={t.ink}>{title}</T><T x={116} y={110 + i * 78} s={13} f={t.mute}>{text}</T><T x={536} y={88 + i * 78} s={12.5} a="end" f={t.mute}>{time}</T></g>)}
  </> },
  "go-email": { url: "email.biswas.me/logs", t: dark("#3b82f6", "#25406b"), draw: (t) => <>
    <Side t={t} title="go-email" items={["Send log", "Domains", "API keys", "Limits"]} /><T x={156} y={32} s={17} b f={t.ink}>Send log</T><T x={542} y={32} s={12.5} a="end" f={t.mute}>Last 24 hours</T>
    {[["Reset your password", "ana@example.com", "Sent", OK], ["Your weekly report", "sam@example.com", "Sent", OK], ["Invoice 1042", "billing@example.com", "Sent", OK], ["Welcome aboard", "typo@example.con", "Bounced", BAD], ["New sign-in", "lee@example.com", "Queued", WARN]].map(([subject, to, state, color], i) => <g key={subject}><R x={156} y={48 + i * 47} w={386} h={40} f={t.panel} s={t.line} /><T x={170} y={66 + i * 47} s={13} b f={t.ink}>{subject}</T><T x={170} y={81 + i * 47} s={12} f={t.mute}>{to}</T><Badge x={462} y={58 + i * 47} w={68} f={color}>{state}</Badge></g>)}
  </> },
  "go-backup": { url: "localhost/admin/backups", t: light("#13795b", "#bfdfd2"), draw: (t) => <>
    <T x={22} y={34} s={18} b f={t.ink}>Backups</T><Button x={434} y={14} w={106} f={t.accent}>Back up now</Button><R x={22} y={54} w={518} h={46} f="#e6f4ee" /><circle cx={44} cy={77} r={8} fill={OK} /><Line d="M40 77l3 3 5-6" c="#fff" w={2} /><T x={64} y={82} s={14} b f={t.ink}>Last backup finished at 02:00</T><T x={524} y={82} s={13} a="end" f={t.mute}>Next: 02:00 tomorrow</T>
    <T x={36} y={126} s={12} f={t.mute}>File</T><T x={270} y={126} s={12} f={t.mute}>Size</T><T x={360} y={126} s={12} f={t.mute}>Stored in</T>{["app-2026-12-23.sql.gz", "app-2026-12-22.sql.gz", "app-2026-12-21.sql.gz", "app-2026-12-20.sql.gz"].map((file, i) => <g key={file}><path d={`M22 ${136 + i * 37}H540`} stroke={t.line} /><T x={36} y={160 + i * 37} s={13} m f={t.ink}>{file}</T><T x={270} y={160 + i * 37} s={13} f={t.mute}>{["48.2", "48.0", "47.7", "47.5"][i]} MB</T><T x={360} y={160 + i * 37} s={13} f={t.mute}>{i % 2 ? "Google Drive" : "Local disk"}</T><T x={526} y={160 + i * 37} s={13} b a="end" f={t.accent}>Restore</T></g>)}
  </> },
  "go-login": { url: "localhost/signin", t: light("#c0397f", "#efcadd", "#fbf7f9", "#ffffff"), draw: (t) => <>
    <R x={150} y={14} w={260} h={272} r={8} f="#fff" s={t.line} /><T x={280} y={48} s={20} b a="middle" f={t.ink}>Welcome back</T><T x={280} y={70} s={13} a="middle" f={t.mute}>Sign in to your account</T>
    <R x={170} y={86} w={220} h={34} f="#fff" s="#cfd5d1" /><text x={204} y={108} fontSize={16} fontWeight={700} fill="#4285f4" textAnchor="middle">G</text><T x={220} y={108} s={13} b f={t.ink}>Continue with Google</T><R x={170} y={128} w={220} h={34} f="#1f2328" /><circle cx={204} cy={145} r={7} fill="#fff" /><T x={220} y={150} s={13} b f="#fff">Continue with GitHub</T>
    <path d="M170 180H262M298 180H390" stroke={t.line} /><T x={280} y={184} s={12} a="middle" f={t.mute}>or</T><R x={170} y={196} w={220} h={34} f="#fff" s="#cfd5d1" /><T x={182} y={218} s={13} f={t.mute}>you@example.com</T><R x={170} y={240} w={220} h={34} f={t.accent} /><T x={280} y={262} s={14} b a="middle" f="#fff">Send me a link</T>
  </> },
  "go-photo": { url: "localhost/photos", t: light("#28805f", "#c3dfd3"), draw: (t) => <>
    <R x={22} y={18} w={300} h={186} r={6} f="#a9d3ea" /><circle cx={258} cy={62} r={20} fill="#fff3c4" /><path d="M22 150l70-66 52 48 46-34 78 62 54-30v68q0 6-6 6H28q-6 0-6-6z" fill="#3f7d64" /><path d="M22 178l84-34 90 32 72-18 54 18v22q0 6-6 6H28q-6 0-6-6z" fill="#285c48" />
    {["1600", "800", "400"].map((size, i) => <g key={size}><R x={22 + i * 102} y={216} w={92} h={42} r={4} f={["#5f9f86", "#7db5a0", "#9dcab9"][i]} /><path d={`M${22 + i * 102} 250l28-20 22 14 16-10 26 16v4q0 4-4 4H${26 + i * 102}q-4 0-4-4z`} fill="#285c48" /><T x={68 + i * 102} y={276} s={12} a="middle" f={t.mute}>{size} px</T></g>)}
    <T x={346} y={36} s={16} b f={t.ink}>lake.jpg</T>{["Decoded", "Rotated upright", "Resized to 3 sizes", "Location data removed", "Stored"].map((step, i) => <g key={step}><circle cx={354} cy={64 + i * 34} r={8} fill={OK} /><Line d={`M350 ${64 + i * 34}l3 3 5-6`} c="#fff" w={2} /><T x={372} y={69 + i * 34} s={14} f={t.ink}>{step}</T></g>)}<R x={346} y={232} w={194} h={46} f="#e8f4ee" /><T x={360} y={251} s={12.5} f={t.mute}>File size</T><T x={360} y={269} s={14} b f={t.accent}>4.8 MB → 312 KB</T>
  </> },
  "go-api": { url: "localhost/settings/tokens", t: dark("#ec7fb4", "#5a2c46", "#121016"), draw: (t) => <>
    <T x={22} y={34} s={18} b f={t.ink}>API tokens</T><Button x={444} y={14} w={96} f={t.accent} ink="#2b0f1e">New token</Button>
    {[["Laptop scripts", "tok_7fa2…", "Read"], ["Build server", "tok_c91e…", "Read, write"], ["Phone shortcut", "tok_04bd…", "Read"]].map(([name, token, scope], i) => <g key={name}><R x={22} y={56 + i * 50} w={518} h={42} f={t.panel} s={t.line} /><T x={36} y={82 + i * 50} s={14} b f={t.ink}>{name}</T><T x={180} y={82 + i * 50} s={13} m f={t.mute}>{token}</T><Badge x={330} y={67 + i * 50} w={i === 1 ? 90 : 52} f={i === 1 ? WARN : "#7fb4ec"}>{scope}</Badge><T x={526} y={82 + i * 50} s={13} a="end" f="#ff8b8f">Revoke</T></g>)}
    <R x={22} y={212} w={518} h={68} f="#0a090d" s={t.line} /><Code x={36} y={238} lines={[['curl -H "Authorization: Bearer $TOKEN" \\', t.ink], ["  localhost/api/v1/projects", t.accent]]} gap={24} />
  </> },
  me: { url: "me — zsh", t: dark("#e8c04a", "#54471f", "#0f0f11"), draw: (t) => <Code x={24} y={42} size={15} gap={25} lines={[["$ me up blog", t.accent], ["✓ postgres   running", "#7bd3a4"], ["✓ backend    :8080", "#7bd3a4"], ["✓ frontend   :3000", "#7bd3a4"], ["", ""], ["$ me status", t.accent], ["PROJECT     LOCAL   STAGING   PROD", t.mute], ["blog        up      a4f19c2   a4f19c2", t.ink], ["taskai      down    7be0d31   51c9e08", t.ink], ["pool        up      e2210fa   e2210fa", t.ink]]} /> },
  BuildMe: { url: "build.biswas.me", t: dark("#22d3ee", "#1c4a55", "#0a0d12"), draw: (t) => <>
    <T x={22} y={34} s={17} b f={t.ink}>All builds</T><T x={130} y={34} s={13} f={t.accent}>Running 1</T><T x={206} y={34} s={13} f={t.mute}>Failed 1</T><circle cx={438} cy={30} r={4} fill={OK} /><T x={540} y={34} s={12.5} a="end" f={t.mute}>Live updates</T>
    {[["api-service", "main", "1m 42s", "Passed", OK], ["frontend", "feat/search", "0m 38s", "Running", t.accent], ["worker", "main", "4m 11s", "Failed", BAD], ["docs-site", "main", "0m 54s", "Passed", OK], ["analytics", "staging", "2m 07s", "Passed", OK]].map(([name, branch, time, state, color], i) => <g key={name}><R x={22} y={50 + i * 47} w={518} h={39} f={t.panel} s={t.line} /><R x={22} y={50 + i * 47} w={4} h={39} r={2} f={color} /><T x={42} y={74 + i * 47} s={14} b f={t.ink}>{name}</T><T x={190} y={74 + i * 47} s={13} m f={t.mute}>{branch}</T><T x={400} y={74 + i * 47} s={13} a="end" f={t.mute}>{time}</T><Badge x={456} y={59 + i * 47} w={72} f={color}>{state}</Badge></g>)}
  </> },
  Gate: { url: "Gate", t: dark("#5eead4", "#194559", "#0b1827"), draw: (t) => <>
    <T x={24} y={36} s={20} b f={t.ink}>Network activity</T>
    <Badge x={468} y={20} w={68} f={t.accent}>Live</Badge>
    <R x={24} y={58} w={512} h={100} f={t.panel} />
    <Line d="M32 137 L76 132 96 116 123 128 160 77 178 103 205 97 223 122 286 126 330 86 360 109 380 104 403 125 456 120 479 81 528 114" c={t.accent} />
    <Line d="M32 146 L87 140 112 143 160 118 207 139 264 142 291 133 315 137 346 121 395 145 445 138 479 106 528 135" c="#70a5ff" />
    {["Safari", "Mail", "Music"].map((app, i) => <g key={app} transform={`translate(24 ${192 + i * 40})`}>
      <circle cy={-5} cx={5} r={4} fill={t.accent} />
      <T x={22} y={0} b f={t.ink}>{app}</T>
      <T x={172} y={0} m f={t.mute}>{["example.org", "mail.example.org", "audio.example.org"][i]}</T>
      <T x={512} y={0} a="end" m f={t.ink}>{["58 KB", "4 KB", "2 MB"][i]}</T>
    </g>)}
  </> },
  Nearglass: { url: "Nearglass", t: dark("#c4b5fd", "#423866", "#201b38"), draw: (t) => <>
    <T x={24} y={31} s={17} b f={t.ink}>Studio Mac</T>
    <T x={536} y={31} a="end" f={t.accent}>Direct · HEVC</T>
    <R x={24} y={50} w={512} h={232} f="#937ddc" />
    <circle cx={368} cy={136} r={55} fill="#ffe1ae" />
    <path d="M24 206 L155 105 220 163 270 135 363 210 466 126 536 192 V282 H24Z" fill="#5d50ad" />
    <path d="M24 224 L142 166 301 241 422 181 536 214 V282 H24Z" fill="#342e73" />
    <Line d="M302 147 l8 44 10 -14 17 -3 Z" c="#fff" fill="#151532" />
    <R x={192} y={242} w={176} h={32} r={10} f="#ffffff44" />
    {["#48beff","#53d5ac","#ffab66","#fd779b","#a690ff","#ebedf9"].map((f,i) => <R key={f} x={200+i*28} y={248} w={20} h={20} f={f} />)}
  </> },
  Booth: { url: "Booth", t: dark("#ff7a59", "#5b352b", "#17171a"), draw: (t) => <>
    <rect width={112} height={300} fill="#1f1f23" /><T x={14} y={28} s={12} f={t.mute}>Projects</T>{["Launch video", "Demo, take 2", "Tutorial 4"].map((name, i) => <g key={name}>{!i && <R x={6} y={38} w={100} h={26} f="#35353c" />}<T x={14} y={56 + i * 30} s={12.5} f={i ? t.mute : t.ink}>{name}</T></g>)}
    <R x={126} y={14} w={276} h={156} f="#2a3b47" /><R x={164} y={42} w={200} h={100} f="#e8eef1" /><R x={176} y={56} w={80} h={9} r={3} f="#7c97a5" /><R x={176} y={74} w={176} h={5} r={2} f="#c2ced4" /><R x={176} y={86} w={150} h={5} r={2} f="#c2ced4" /><R x={176} y={106} w={54} h={20} r={4} f={t.accent} />
    <T x={416} y={32} s={12} f={t.mute}>Teleprompter</T><T x={416} y={62} s={15} b f={t.ink}>Meet the new</T><T x={416} y={83} s={15} b f={t.ink}>dashboard.</T><T x={416} y={112} s={14} f={t.mute}>It shows every</T><T x={416} y={131} s={14} f={t.mute}>build in one place.</T><circle cx={430} cy={156} r={9} fill="#ff453a" /><T x={446} y={161} s={13} b f={t.ink}>0:14.2</T>
    <path d="M112 184H560" stroke={t.line} />{["Voice", "Music"].map((name, r) => <g key={name}><T x={126} y={217 + r * 46} s={12} f={t.mute}>{name}</T><R x={170} y={196 + r * 46} w={r ? 372 : 290} h={36} f={r ? "#27374a" : "#4a2b22"} />{Array.from({ length: r ? 60 : 46 }, (_, i) => { const h = 4 + Math.abs(Math.sin(i * (r ? 0.9 : 0.5)) * Math.cos(i * 0.21)) * (r ? 14 : 26); return <R key={i} x={176 + i * 6.1} y={214 + r * 46 - h / 2} w={3} h={h} r={1.5} f={r ? "#7fb0e6" : t.accent} />; })}</g>)}<path d="M318 188V288" stroke="#fff" strokeWidth={1.5} /><path d="M312 186h12l-6 8z" fill="#fff" />
  </> },
  Awake: { url: "", t: light("#3478f6", "#d8c7a8", "#7d9bb8"), draw: (t) => <>
    <rect y={-28} width={560} height={30} fill="#f2f2f4" /><T x={18} y={-8} s={13} b f={t.ink}>Finder</T><T x={76} y={-8} s={13} f={t.ink}>File</T><T x={112} y={-8} s={13} f={t.ink}>Edit</T><R x={326} y={-25} w={76} h={24} r={4} f="#d5d9e0" /><path d="M336-18h13v8q0 4-4 4h-5q-4 0-4-4zM349-16h3q3 0 3 3t-3 3h-3" fill="none" stroke={t.ink} strokeWidth={1.6} /><T x={362} y={-8} s={13} f={t.ink}>1:24</T><T x={544} y={-8} s={13} a="end" f={t.ink}>Wed 9:41 AM</T>
    <path d="M0 220l130-90 100 70 120-100 210 130v70H0z" fill="#5f7f9e" /><path d="M0 262l160-60 150 50 130-40 120 40v48H0z" fill="#486783" />
    <R x={300} y={10} w={244} h={262} r={8} f="#f7f7f9" s="#c9ccd2" /><T x={318} y={36} s={13.5} b f={t.ink}>Awake for 1 h 24 min</T><path d="M312 48H532M312 208H532" stroke="#d9dbe0" /><T x={318} y={72} s={14} f={t.ink}>Keep awake indefinitely</T><R x={306} y={82} w={232} h={27} r={5} f={t.accent} /><T x={318} y={101} s={14} f="#fff">Keep awake for</T><Line d="M520 90l5 5-5 5" c="#fff" w={2} /><T x={318} y={130} s={14} f={t.ink}>Add 30 minutes</T><T x={318} y={160} s={14} f={t.ink}>Show countdown</T><Line d="M514 154l4 4 8-9" c={t.ink} w={2} /><T x={318} y={190} s={14} f={t.ink}>Open at login</T><T x={318} y={232} s={14} f={t.ink}>Stop</T><T x={318} y={258} s={14} f={t.ink}>Quit Awake</T>
    <R x={150} y={58} w={142} h={150} r={8} f="#f7f7f9" s="#c9ccd2" />{["15 minutes", "1 hour", "2 hours", "8 hours", "Custom…"].map((time, i) => <T key={time} x={166} y={84 + i * 27} s={14} f={t.ink}>{time}</T>)}
  </> },
  OpenClaw: { url: "Telegram", t: dark("#68ceff", "#204960", "#112333"), draw: (t) => <>
    <T x={22} y={34} s={18} b f={t.ink}>OpenClaw</T>
    <T x={536} y={34} a="end" f={t.mute}>bot</T>
    <R x={256} y={60} w={280} h={52} r={12} f="#236296" />
    <T x={272} y={91} s={16} f="#fff">Run the tests for the new menu.</T>
    <R x={22} y={128} w={340} h={82} r={12} f={t.panel} s={t.line} />
    <T x={38} y={159} s={16} b f={t.accent}>All 12 tests passed.</T>
    <T x={38} y={187} s={15} f={t.ink}>Should I check the mobile layout too?</T>
    <R x={22} y={242} w={514} h={40} r={16} f={t.panel} s={t.line} />
    <T x={38} y={267} f={t.mute}>Message</T><T x={518} y={267} b a="end" f={t.accent}>Send</T>
  </> },
};

export function ProjectArtwork({ name }: { name: string }) {
  const { url, t, draw } = art[name];
  const clip = useId();
  const isDark = t.ink === "#f0f3f6";
  return (
    <svg viewBox="0 0 640 360" role="img" aria-label={`${name} interface illustration`} fontFamily="var(--font-sans), Arial, sans-serif">
      <rect width="640" height="360" fill={t.back} />
      <svg x="40" y="30" width="560" height="330" viewBox="0 -28 560 330">
        <defs><clipPath id={clip}><rect y={-28} width={560} height={360} rx={8} /></clipPath></defs>
        <g clipPath={`url(#${clip})`}>
          <rect y={-28} width={560} height={360} fill={t.bg} />
          {url && <><rect y={-28} width={560} height={28} fill={isDark ? "#20262e" : "#e9ebea"} />{["#ec6a5e", "#f4bf4f", "#61c554"].map((color, i) => <circle key={color} cx={16 + i * 16} cy={-14} r={5} fill={color} />)}<T x={280} y={-9} s={12} a="middle" f={t.mute}>{url}</T></>}
          {draw(t)}
        </g>
      </svg>
    </svg>
  );
}
