import { ArrowDown, ArrowRight, Check, RotateCcw } from 'lucide-react';
import type { CaseSection } from '../types';

type Section<K extends CaseSection['kind']> = Extract<CaseSection, { kind: K }>;

const label = 'font-mono text-[10px] font-bold tracking-widest uppercase';

/** How one part of the product changed over time, and what each version taught. */
export function Versions({ versions }: Pick<Section<'versions'>, 'versions'>) {
  return (
    <ol className="mt-6 border-l-2 border-slate-100 space-y-8">
      {versions.map((v) => (
        <li key={v.title} className="relative pl-6">
          <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-brand ring-4 ring-white" />
          <p className={`${label} text-slate-400`}>{v.when}</p>
          <p className="font-bold text-slate-900 mt-1">{v.title}</p>
          <p className="text-sm text-slate-600 mt-1 leading-relaxed max-w-3xl">{v.detail}</p>
          <p className="text-sm text-slate-900 mt-2 leading-relaxed max-w-3xl">{v.outcome}</p>
        </li>
      ))}
    </ol>
  );
}

const card = 'rounded-2xl border p-5 flex-1';

/** The planning agent as a diagram: gather, the agent and checker loop, then save. */
export function AgentLoop({ section }: { section: Section<'agent'> }) {
  return (
    <div className="mt-6 space-y-6">
      <figure className="rounded-3xl bg-[#0E3B2E] text-white p-5 sm:p-8">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          <Node title="Trip details and real places" detail="Code gathers the form, bookings, saved places and map results" />
          <Arrow />
          <div className="rounded-3xl border-2 border-dashed border-[#C6F432]/60 p-4 flex-[2.4]">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Node title="Claude plans" detail="Looks up what it needs with tools, then submits a full plan" accent />
              <span className="self-center flex sm:flex-col items-center gap-1 text-[#C6F432]">
                <ArrowRight className="w-5 h-5 rotate-90 sm:rotate-0" aria-hidden />
                <RotateCcw className="w-5 h-5" aria-hidden />
              </span>
              <Node title="Code checks facts" detail="Lists what is impossible. Never edits the plan" />
            </div>
            <p className="text-sm text-white/80 mt-3 text-center">
              If a fact is wrong, Claude rewrites only the days affected and submits again
            </p>
          </div>
          <Arrow />
          <Node title="Verify and save" detail="Places Claude named itself are looked up on the map first" />
        </div>
      </figure>

      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {section.limits.map((l) => (
          <div key={l.label} className="rounded-2xl border border-slate-100 bg-white p-5">
            <dd className="text-2xl font-display font-extrabold text-slate-900">{l.value}</dd>
            <dt className="text-sm text-slate-500 mt-1">{l.label}</dt>
          </div>
        ))}
      </dl>

      <div className="rounded-2xl border border-slate-100 bg-white p-6">
        <h3 className="font-bold text-slate-900">Five tools Claude can call</h3>
        <dl className="mt-3 divide-y divide-slate-100">
          {section.tools.map((t) => (
            <div key={t.name} className="py-2.5 grid sm:grid-cols-[180px_1fr] gap-x-4">
              <dt className="font-mono text-sm text-brand">{t.name}</dt>
              <dd className="text-sm text-slate-600 leading-relaxed">{t.detail}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <CheckList title="Blocks the plan: hard facts" items={section.blocks} />
        <CheckList title="Only a hint: Claude may disagree" items={section.hints} />
      </div>
    </div>
  );
}

function Node({ title, detail, accent = false }: { title: string; detail: string; accent?: boolean }) {
  return (
    <div className={`${card} ${accent ? 'bg-[#C6F432] border-[#C6F432] text-[#0E3B2E]' : 'bg-white/5 border-white/15'}`}>
      <p className="font-bold">{title}</p>
      <p className={`text-sm mt-1 leading-relaxed ${accent ? 'text-[#0E3B2E]' : 'text-white/80'}`}>{detail}</p>
    </div>
  );
}

function Arrow() {
  return (
    <span className="self-center text-white/60">
      <ArrowDown className="w-5 h-5 lg:-rotate-90" aria-hidden />
    </span>
  );
}

function CheckList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6">
      <h3 className="font-bold text-slate-900">{title}</h3>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm text-slate-600 leading-relaxed">
            <Check className="w-4 h-4 mt-0.5 shrink-0 text-brand" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A problem, why it happened and what changed. */
export function Findings({ findings }: Pick<Section<'findings'>, 'findings'>) {
  return (
    <ul className="mt-6 space-y-4">
      {findings.map((f) => (
        <li key={f.title} className="rounded-2xl border border-slate-100 bg-white p-6">
          <h3 className="font-bold text-slate-900">{f.title}</h3>
          <dl className="grid md:grid-cols-3 gap-4 md:gap-6 mt-4">
            {(
              [
                ['Problem', f.problem],
                ['Cause', f.cause],
                ['What changed', f.fix],
              ] as const
            ).map(([term, text]) => (
              <div key={term}>
                <dt className={`${label} text-slate-400`}>{term}</dt>
                <dd className="text-sm text-slate-600 mt-1 leading-relaxed">{text}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
  );
}

export function StackLayers({ layers }: Pick<Section<'stack'>, 'layers'>) {
  return (
    <dl className="mt-6 rounded-2xl border border-slate-100 bg-white divide-y divide-slate-100">
      {layers.map((l) => (
        <div key={l.layer} className="p-5 grid sm:grid-cols-[140px_1fr] gap-3">
          <dt className="font-bold text-slate-900 text-sm">{l.layer}</dt>
          <dd className="flex flex-wrap gap-2">
            {l.parts.map((p) => (
              <span key={p.name} className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-100 text-sm text-slate-800">
                {p.name}
                {p.note && <span className="text-slate-500"> · {p.note}</span>}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
