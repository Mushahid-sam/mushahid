import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ML_PIPELINE_STAGES,
  MODEL_COMPARISON_DATA,
  SCIML_CAPABILITIES,
  type ModelComparisonPoint,
} from '../data/portfolio';

const COHORT_COLOR: Record<ModelComparisonPoint['cohort'], string> = {
  'Stage 2 OOF': '#3B82C4',
  'Blind Validation': '#10243A',
  'Dynamics / SINDy': '#173B5E',
};

export function ScientificMLSection() {
  const [scaleMode, setScaleMode] = useState<'zoomed' | 'full'>('zoomed');
  const [hoveredModel, setHoveredModel] = useState<string | null>(null);

  const minDomain = scaleMode === 'zoomed' ? 0.985 : 0.0;
  const maxDomain = 1.0;
  const range = maxDomain - minDomain;

  const ticks =
    scaleMode === 'zoomed'
      ? [0.985, 0.99, 0.995, 1.0]
      : [0.0, 0.25, 0.5, 0.75, 1.0];

  const activePoint = hoveredModel
    ? MODEL_COMPARISON_DATA.find((d) => d.name === hoveredModel) ?? null
    : MODEL_COMPARISON_DATA[0];

  return (
    <section id="sciml" className="scroll-mt-20 space-y-6">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#3B82C4] font-semibold">
          Methodology &amp; Validation
        </p>
        <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#10243A]">
          Scientific Machine Learning
        </h2>
        <p className="mt-2 max-w-3xl text-[14.5px] leading-relaxed text-[#516173]">
          Physics-guided surrogate modelling, sparse system identification, and calibrated uncertainty quantification built to complement high-cost transient CFD simulations rather than replace physical verification.
        </p>
      </div>

      {/* Capabilities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {SCIML_CAPABILITIES.map((block) => (
          <div
            key={block.group}
            className="rounded-lg border border-[#DCE3EA] bg-white p-5"
          >
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-[#173B5E]">
              {block.group}
            </h3>
            <ul className="mt-3 space-y-1.5 text-[13.5px] text-[#263445]">
              {block.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#3B82C4]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* 8-Stage Research Pipeline Diagram */}
      <div className="rounded-lg border border-[#DCE3EA] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h3 className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#10243A]">
            End-to-End CFD &amp; Scientific ML Research Pipeline
          </h3>
          <span className="font-mono text-[11px] text-[#516173]">8 sequential stages</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {ML_PIPELINE_STAGES.map((stage, idx) => {
            const isTerminal = idx === ML_PIPELINE_STAGES.length - 1;
            return (
              <div
                key={stage.step}
                className={`relative rounded-md border p-3.5 transition-colors ${
                  isTerminal
                    ? 'border-[#10243A] bg-[#10243A] text-white'
                    : 'border-[#DCE3EA] bg-[#F8FAFC] text-[#10243A]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[10.5px] font-semibold tabular-nums ${
                      isTerminal ? 'text-[#9BC4EA]' : 'text-[#3B82C4]'
                    }`}
                  >
                    {stage.step}
                  </span>
                  {idx < ML_PIPELINE_STAGES.length - 1 && (
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[#9AA8B8] hidden sm:inline"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p className="mt-1.5 text-[13px] font-bold leading-snug">{stage.title}</p>
                <p
                  className={`mt-1 text-[11.5px] leading-snug ${
                    isTerminal ? 'text-white/75' : 'text-[#516173]'
                  }`}
                >
                  {stage.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Model Comparison Bar Chart (Verified R² Metrics) */}
      <div className="rounded-lg border border-[#DCE3EA] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
          <div>
            <h3 className="text-[15.5px] font-bold text-[#10243A]">
              Surrogate &amp; Dynamics Model Comparison (R²)
            </h3>
            <p className="mt-1 text-[12.5px] text-[#516173]">
              Reported coefficient of determination across Stage-2 cross-validation, blind Fluent hold-out, and SINDy v2 identification.
            </p>
          </div>

          <div
            role="group"
            aria-label="Chart axis scale"
            className="inline-flex rounded-md border border-[#DCE3EA] bg-[#F4F6F8] p-0.5 text-[11.5px] font-mono"
          >
            <button
              type="button"
              onClick={() => setScaleMode('zoomed')}
              className={`rounded px-2.5 py-1 transition-colors ${
                scaleMode === 'zoomed'
                  ? 'bg-[#10243A] text-white font-medium'
                  : 'text-[#516173] hover:text-[#10243A]'
              }`}
            >
              Zoomed [0.985–1.0]
            </button>
            <button
              type="button"
              onClick={() => setScaleMode('full')}
              className={`rounded px-2.5 py-1 transition-colors ${
                scaleMode === 'full'
                  ? 'bg-[#10243A] text-white font-medium'
                  : 'text-[#516173] hover:text-[#10243A]'
              }`}
            >
              Full [0–1.0]
            </button>
          </div>
        </div>

        {/* Legend */}
        <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] text-[#516173]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#3B82C4]" aria-hidden="true" />
            Stage 2 OOF (n = 101)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#10243A]" aria-hidden="true" />
            Blind Fluent Validation (n = 10)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#173B5E]" aria-hidden="true" />
            Dynamics / SINDy v2
          </span>
        </div>

        {/* Horizontal Bars */}
        <div className="space-y-2.5">
          {MODEL_COMPARISON_DATA.map((item) => {
            const clampedPct = Math.max(0, Math.min(100, ((item.r2 - minDomain) / range) * 100));
            const isHighlighted = hoveredModel === item.name;
            const barColor = COHORT_COLOR[item.cohort];

            return (
              <button
                key={item.name}
                type="button"
                onMouseEnter={() => setHoveredModel(item.name)}
                onFocus={() => setHoveredModel(item.name)}
                onMouseLeave={() => setHoveredModel(null)}
                className={`w-full grid grid-cols-12 items-center gap-2 sm:gap-3 rounded px-2 py-1.5 text-left transition-colors ${
                  isHighlighted ? 'bg-[#F4F6F8]' : 'hover:bg-[#F8FAFC]'
                }`}
              >
                <span className="col-span-4 sm:col-span-3 truncate text-[12.5px] font-medium text-[#10243A]">
                  {item.name}
                </span>

                <div className="col-span-6 sm:col-span-7 relative h-5 bg-[#EDF1F5] rounded-xs overflow-hidden">
                  <div
                    className="h-full rounded-xs transition-all duration-300"
                    style={{
                      width: `${clampedPct}%`,
                      backgroundColor: barColor,
                    }}
                  />
                </div>

                <span className="col-span-2 text-right font-mono text-[12.5px] font-semibold tabular-nums text-[#10243A]">
                  {item.r2.toFixed(4)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Axis Ticks */}
        <div className="mt-2 grid grid-cols-12 gap-2 sm:gap-3 px-2">
          <div className="col-span-4 sm:col-span-3" />
          <div className="col-span-6 sm:col-span-7 flex justify-between font-mono text-[10.5px] tabular-nums text-[#516173]">
            {ticks.map((tick) => (
              <span key={tick}>{tick.toFixed(scaleMode === 'zoomed' ? 3 : 2)}</span>
            ))}
          </div>
          <div className="col-span-2 text-right font-mono text-[10.5px] text-[#516173]">R²</div>
        </div>

        {/* Active Model Readout */}
        {activePoint && (
          <div className="mt-4 border-t border-[#EDF1F5] pt-3.5 flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
            <p className="text-[#263445]">
              <span className="font-semibold text-[#10243A]">{activePoint.name}</span>
              <span className="mx-2 text-[#9AA8B8]">·</span>
              <span className="text-[#516173]">{activePoint.detail}</span>
            </p>
            <span className="font-mono text-[12px] font-semibold tabular-nums text-[#173B5E]">
              {activePoint.cohort} — R² = {activePoint.r2.toFixed(4)}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
