import { useEffect, useState, type ReactNode } from 'react';
import { Bot, Brain, Calendar, Check, Database, FileText, Mail, MessageCircle, Send, Shield, Webhook, Zap } from 'lucide-react';

type NodeSpec = {
  x: number; y: number; w?: number;
  label: string; sub?: string; icon: ReactNode; tone: 'purple' | 'blue' | 'cyan' | 'emerald' | 'slate';
  float?: boolean;
};

const toneStyles = {
  purple: 'border-purple-400/40 bg-[#171130]/95 text-purple-300 shadow-[0_0_32px_-8px_rgba(124,58,237,.65)]',
  blue: 'border-blue-400/40 bg-[#0E1830]/95 text-blue-300 shadow-[0_0_28px_-10px_rgba(37,99,235,.65)]',
  cyan: 'border-cyan-400/40 bg-[#0B1E29]/95 text-cyan-300 shadow-[0_0_28px_-10px_rgba(6,182,212,.65)]',
  emerald: 'border-emerald-400/35 bg-[#0B201B]/95 text-emerald-300',
  slate: 'border-white/12 bg-[#121826]/95 text-slate-300',
};

const iconBg = {
  purple: 'bg-purple-500/20',
  blue: 'bg-blue-500/20',
  cyan: 'bg-cyan-500/20',
  emerald: 'bg-emerald-500/20',
  slate: 'bg-white/10',
};

function GraphNode({ node, core = false }: { node: NodeSpec; core?: boolean }) {
  return (
    <div
      className={`absolute -translate-x-1/2 -translate-y-1/2 ${node.float ? 'animate-float-node' : ''}`}
      style={{ left: `${node.x}%`, top: `${node.y}%`, width: node.w ? `${node.w}%` : undefined, zIndex: core ? 20 : 10 }}
    >
      <div className={`rounded-xl border px-2.5 py-2 backdrop-blur-md sm:px-3 sm:py-2.5 ${toneStyles[node.tone]} ${core ? 'ring-1 ring-purple-400/30' : ''}`}>
        <div className="flex items-center gap-2">
          <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md sm:h-7 sm:w-7 ${iconBg[node.tone]}`}>
            {node.icon}
          </span>
          <div className="min-w-0">
            <div className="truncate font-display text-[10px] font-semibold leading-tight text-white sm:text-xs">{node.label}</div>
            {node.sub && <div className="truncate font-mono text-[8px] text-slate-400 sm:text-[9px]">{node.sub}</div>}
          </div>
          {core && <span className="ml-auto hidden h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee] sm:block" />}
        </div>
      </div>
    </div>
  );
}

const PATHS = [
  'M 17 20 C 29 20, 30 42, 39 47',
  'M 17 50 C 27 50, 29 49, 39 49',
  'M 17 80 C 29 80, 30 58, 39 51',
  'M 61 47 C 70 47, 70 20, 79 20',
  'M 61 49 C 70 49, 70 50, 79 50',
  'M 61 51 C 70 51, 70 80, 79 80',
  'M 50 37 C 50 28, 50 25, 50 17',
  'M 50 61 C 50 69, 50 71, 50 79',
];

export function HeroWorkflow() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => (t + 1) % 4), 2200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-2xl" aria-label="Animated n8n-style AI agent workflow connecting business applications">
      {/* Ambient glow behind canvas */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/20 blur-[90px]" />
      <div className="pointer-events-none absolute right-8 top-8 h-40 w-40 rounded-full bg-cyan-500/15 blur-[70px]" />

      <div className="glass relative overflow-hidden rounded-2xl p-2 sm:p-3 glow-purple">
        {/* Window chrome */}
        <div className="mb-2 flex items-center justify-between rounded-xl border border-white/10 bg-[#0A0F1A] px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[9px] text-slate-400 sm:text-[10px]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            n8n://ai-agent-orchestrator
          </div>
          <span className="font-mono text-[9px] text-cyan-300">LIVE</span>
        </div>

        {/* Canvas */}
        <div className="dot-bg relative h-[370px] w-full overflow-hidden rounded-xl border border-white/[0.06] bg-[#080C16] sm:h-[430px]">
          {/* Connection layer */}
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="edgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7C3AED" />
                <stop offset="50%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
            </defs>
            {PATHS.map((d, i) => (
              <g key={d}>
                <path d={d} fill="none" stroke="url(#edgeGrad)" strokeWidth="1.4" opacity="0.4" vectorEffect="non-scaling-stroke" />
                <path
                  d={d}
                  fill="none"
                  stroke={i < 3 ? '#A78BFA' : '#22D3EE'}
                  strokeWidth="1.6"
                  vectorEffect="non-scaling-stroke"
                  className={i === tick || i === (tick + 4) % 8 ? 'flow-line-fast' : 'flow-line'}
                  opacity={i === tick || i === (tick + 4) % 8 ? '0.95' : '0.35'}
                />
              </g>
            ))}
          </svg>

          <GraphNode node={{ x: 15, y: 20, w: 24, label: 'Webhook', sub: 'event trigger', icon: <Webhook className="h-3.5 w-3.5" />, tone: 'purple' }} />
          <GraphNode node={{ x: 15, y: 50, w: 24, label: 'Gmail', sub: 'incoming mail', icon: <Mail className="h-3.5 w-3.5" />, tone: 'blue' }} />
          <GraphNode node={{ x: 15, y: 80, w: 24, label: 'WhatsApp', sub: 'customer chat', icon: <MessageCircle className="h-3.5 w-3.5" />, tone: 'emerald' }} />

          <GraphNode node={{ x: 50, y: 11, w: 28, label: 'OpenAI · Gemini', sub: 'LLM reasoning', icon: <Brain className="h-3.5 w-3.5" />, tone: 'cyan' }} />
          <GraphNode
            core
            node={{ x: 50, y: 49, w: 32, label: 'AI AGENT', sub: 'n8n orchestration · tools', icon: <Bot className="h-4 w-4" />, tone: 'purple', float: true }}
          />
          <GraphNode node={{ x: 50, y: 88, w: 28, label: 'Memory + Tools', sub: 'context · APIs', icon: <Database className="h-3.5 w-3.5" />, tone: 'blue' }} />

          <GraphNode node={{ x: 85, y: 20, w: 24, label: 'Google Sheets', sub: 'data log', icon: <FileText className="h-3.5 w-3.5" />, tone: 'emerald' }} />
          <GraphNode node={{ x: 85, y: 50, w: 24, label: 'CRM Sync', sub: 'lead pipeline', icon: <Send className="h-3.5 w-3.5" />, tone: 'cyan' }} />
          <GraphNode node={{ x: 85, y: 80, w: 24, label: 'Calendar', sub: 'bookings', icon: <Calendar className="h-3.5 w-3.5" />, tone: 'purple' }} />

          {/* Floating status chips */}
          <div className="absolute bottom-2 left-2 hidden items-center gap-1.5 rounded-lg border border-white/10 bg-black/70 px-2.5 py-1 font-mono text-[9px] text-slate-300 backdrop-blur sm:flex">
            <Zap className="h-3 w-3 text-cyan-400" /> 9 nodes · 3 integrations
          </div>
          <div className="absolute bottom-2 right-2 hidden items-center gap-1.5 rounded-lg border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-1 font-mono text-[9px] text-emerald-300 backdrop-blur sm:flex">
            <Check className="h-3 w-3" /> Execution successful
          </div>
        </div>

        {/* Chat preview strip */}
        <div className="mt-2 flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#0B111D] px-3 py-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500/25 to-cyan-500/25 text-cyan-300">
            <Bot className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate font-mono text-[10px] text-slate-400">▶ Agent prompt</div>
            <div className="caret truncate text-[11px] font-medium text-white sm:text-xs">
              Qualify the new lead, log to Sheets &amp; book a call…
            </div>
          </div>
          <span className="hidden items-center gap-1 rounded-md border border-purple-400/25 bg-purple-500/10 px-2 py-1 font-mono text-[9px] text-purple-200 sm:inline-flex">
            <Shield className="h-3 w-3" /> No-code
          </span>
        </div>
      </div>
    </div>
  );
}

/** Compact animated workflow mockup used on portfolio project cards */
export function MiniWorkflow({ nodes, accent = 'purple' }: { nodes: string[]; accent?: 'purple' | 'blue' | 'cyan' }) {
  const line = accent === 'purple' ? '#A78BFA' : accent === 'blue' ? '#60A5FA' : '#22D3EE';
  return (
    <div className="relative flex items-center justify-between gap-1 rounded-xl border border-white/[0.07] bg-[#090E19] px-2.5 py-3">
      <svg className="pointer-events-none absolute inset-x-6 top-1/2 h-px w-[calc(100%-3rem)] -translate-y-1/2" preserveAspectRatio="none" aria-hidden="true">
        <line x1="0" y1="0" x2="100%" y2="0" stroke={line} strokeWidth="1" opacity="0.35" />
        <line x1="0" y1="0" x2="100%" y2="0" stroke={line} strokeWidth="1.5" className="flow-line-fast" opacity="0.8" />
      </svg>
      {nodes.map((n, i) => (
        <div key={n} className="relative z-10 flex min-w-0 flex-1 flex-col items-center">
          <span
            className="max-w-full truncate rounded-md border bg-[#111827] px-1.5 py-1 font-mono text-[8px] font-medium text-slate-200 shadow-sm"
            style={{ borderColor: i === 1 ? line : 'rgba(255,255,255,.12)' }}
          >
            {n}
          </span>
        </div>
      ))}
    </div>
  );
}
