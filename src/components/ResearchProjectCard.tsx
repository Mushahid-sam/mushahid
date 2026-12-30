import { useState } from 'react';
import { ChevronDown, ChevronUp, Expand, Info } from 'lucide-react';
import type { ResearchFigure, ResearchProject } from '../data/portfolio';

interface ResearchProjectCardProps {
  project: ResearchProject;
  defaultExpanded?: boolean;
  onSelectFigure: (figure: ResearchFigure) => void;
}

export function ResearchProjectCard({
  project,
  defaultExpanded = false,
  onSelectFigure,
}: ResearchProjectCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const isPrimary = project.tier === 'primary';

  return (
    <article
      id={project.id}
      className={`rounded-lg border transition-colors ${
        isPrimary
          ? 'bg-white border-[#CFD8E2] hover:border-[#3B82C4]/60'
          : 'bg-[#F8FAFC] border-[#DCE3EA]'
      }`}
    >
      {/* Header */}
      <div className={isPrimary ? 'p-5 sm:p-7' : 'p-5 sm:p-6'}>
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] font-mono">
          <p className="text-[#173B5E] font-medium tracking-wide">
            <span>{project.code}</span>
            <span className="mx-2 text-[#9AA8B8]">/</span>
            <span className="text-[#516173]">{project.phase}</span>
          </p>
          {!isPrimary && (
            <span className="text-[#516173] uppercase tracking-wider text-[10.5px]">
              Undergraduate Capstone
            </span>
          )}
        </div>

        <h3
          className={`mt-2.5 font-bold tracking-tight text-[#10243A] leading-snug ${
            isPrimary ? 'text-xl sm:text-[22px]' : 'text-lg'
          }`}
        >
          {project.title}
        </h3>

        <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#516173]">
          {project.shortTagline}
        </p>

        <p className="mt-3 font-mono text-[11.5px] text-[#3B82C4]">{project.domainLine}</p>

        {/* Key Metrics Row */}
        {project.metrics.length > 0 && (
          <div
            className={`mt-5 grid gap-3 border-t border-[#E6ECF2] pt-4 ${
              project.metrics.length >= 4
                ? 'grid-cols-2 sm:grid-cols-4'
                : 'grid-cols-2 sm:w-fit sm:gap-8'
            }`}
          >
            {project.metrics.map((metric) => (
              <div key={metric.label} className="min-w-0">
                <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#516173]">
                  {metric.label}
                </p>
                <p className="mt-1 font-mono text-base sm:text-lg font-semibold tabular-nums text-[#10243A]">
                  {metric.value}
                  {metric.unit && (
                    <span className="ml-1 text-xs font-normal text-[#516173]">{metric.unit}</span>
                  )}
                </p>
                {metric.note && (
                  <p className="mt-0.5 text-[11.5px] text-[#516173]">{metric.note}</p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Always-Visible Research Figures (Genuine Extracted Assets) */}
        {project.figures.length > 0 && (
          <div className="mt-5 border-t border-[#E6ECF2] pt-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#173B5E]">
                Simulation &amp; Validation Figures
              </h4>
              <span className="font-mono text-[11px] text-[#516173]">
                {project.figures.length} verified figures · click to enlarge
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.figures.map((fig) => (
                <figure
                  key={fig.id}
                  className={`group rounded-md border border-[#DCE3EA] bg-white overflow-hidden flex flex-col ${
                    fig.span === 'full' ? 'md:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectFigure(fig)}
                    className="relative w-full bg-white overflow-hidden text-left focus-visible:outline-offset-[-2px]"
                    aria-label={`Enlarge ${fig.label}`}
                  >
                    <img
                      src={fig.src}
                      alt={fig.alt}
                      className={`w-full object-contain bg-white transition-transform duration-300 group-hover:scale-[1.015] ${
                        fig.span === 'full' ? 'max-h-[340px]' : 'h-[220px] sm:h-[240px]'
                      }`}
                    />
                    <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded bg-[#10243A]/85 px-2 py-1 text-[10.5px] font-mono text-white opacity-80 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                      <Expand className="h-3 w-3" />
                      Zoom
                    </span>
                  </button>
                  <figcaption className="border-t border-[#EDF1F5] bg-[#FAFBFD] px-3.5 py-2.5 text-[12px] leading-relaxed text-[#516173]">
                    <span className="font-mono font-medium text-[#173B5E]">{fig.label}</span>
                    <span className="mx-1.5 text-[#9AA8B8]">—</span>
                    <span>{fig.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {/* Expand / Collapse Trigger */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6ECF2] pt-4">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-[13px] font-semibold transition-colors ${
              expanded
                ? 'bg-[#10243A] text-white hover:bg-[#173B5E]'
                : 'bg-[#F4F6F8] text-[#10243A] border border-[#DCE3EA] hover:border-[#3B82C4] hover:text-[#173B5E]'
            }`}
          >
            <span>{expanded ? 'Hide Technical Details' : 'View Technical Details'}</span>
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Expandable Technical Details */}
      {expanded && (
        <div className="border-t border-[#DCE3EA] bg-[#FAFBFD] px-5 py-6 sm:px-7 sm:py-7 space-y-6 animate-fade-in">
          {/* Problem */}
          <div>
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#173B5E]">
              Problem Statement
            </h4>
            <p className="mt-2 text-[14px] leading-relaxed text-[#263445]">{project.problem}</p>
          </div>

          {/* Methodology & Key Findings */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#173B5E]">
                Methodology
              </h4>
              <ul className="mt-2.5 space-y-2 text-[13.5px] leading-relaxed text-[#263445]">
                {project.methodology.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#3B82C4]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#173B5E]">
                Key Findings
              </h4>
              <ul className="mt-2.5 space-y-2 text-[13.5px] leading-relaxed text-[#263445]">
                {project.keyFindings.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#10243A]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ML Prediction vs Fresh CFD Verification Table (Project 02) */}
          {project.verificationTable && (
            <div className="rounded-md border border-[#CFD8E2] bg-white overflow-hidden">
              <div className="border-b border-[#DCE3EA] bg-[#F4F6F8] px-4 py-2.5">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#10243A]">
                  Surrogate Prediction vs. Independent CFD Verification
                </h4>
                <p className="mt-0.5 text-[12px] text-[#516173]">
                  {project.verificationTable.caption}
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[13px]">
                  <thead>
                    <tr className="border-b border-[#DCE3EA] bg-white text-[11.5px] font-mono text-[#516173]">
                      {project.verificationTable.headers.map((header) => (
                        <th key={header} className="px-4 py-2.5 font-medium whitespace-nowrap">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {project.verificationTable.rows.map((row) => (
                      <tr key={row[0]} className="border-b last:border-b-0 border-[#EDF1F5]">
                        {row.map((cell, idx) => (
                          <td
                            key={`${row[0]}-${idx}`}
                            className={`px-4 py-3 ${
                              idx === 0
                                ? 'font-semibold text-[#10243A]'
                                : idx === 1
                                ? 'font-mono tabular-nums text-[#3B82C4]'
                                : idx === 2
                                ? 'font-mono tabular-nums font-medium text-[#10243A]'
                                : 'font-mono tabular-nums text-[#516173]'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Database Reconciliation Note (Project 02) */}
          {project.reconciliationNote && (
            <div className="flex items-start gap-3 rounded-md border border-[#DCE3EA] bg-white px-4 py-3.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82C4]" />
              <div className="text-[13px] leading-relaxed">
                <p className="font-semibold text-[#10243A]">{project.reconciliationNote.title}</p>
                <p className="mt-1 text-[#516173]">{project.reconciliationNote.body}</p>
              </div>
            </div>
          )}

          {/* Control Strategy Comparison Schematic (Project 03 — no fake CFD images) */}
          {project.controlComparison && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#173B5E]">
                  Control Strategy Comparison · Schematic Summary
                </h4>
                <span className="font-mono text-[10.5px] text-[#516173]">
                  Illustrative logic comparison (no CFD contour image attached)
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-md border border-[#3B82C4]/50 bg-white p-4">
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#3B82C4] font-semibold">
                    Strategy A · Recommended
                  </p>
                  <h5 className="mt-1 text-[14.5px] font-bold text-[#10243A]">
                    {project.controlComparison.eventTriggered.title}
                  </h5>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#263445]">
                    {project.controlComparison.eventTriggered.mechanism}
                  </p>
                  <div className="mt-3 pt-3 border-t border-[#E6ECF2] text-[12.5px]">
                    <p className="text-[#516173]">
                      <strong className="text-[#10243A]">Outcome:</strong>{' '}
                      {project.controlComparison.eventTriggered.outcome}
                    </p>
                    <p className="mt-1 font-mono text-[#173B5E] font-semibold tabular-nums">
                      Cost: {project.controlComparison.eventTriggered.cost}
                    </p>
                  </div>
                </div>

                <div className="rounded-md border border-[#DCE3EA] bg-white p-4">
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#516173] font-semibold">
                    Strategy B · Benchmark
                  </p>
                  <h5 className="mt-1 text-[14.5px] font-bold text-[#10243A]">
                    {project.controlComparison.continuousFeedback.title}
                  </h5>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#263445]">
                    {project.controlComparison.continuousFeedback.mechanism}
                  </p>
                  <div className="mt-3 pt-3 border-t border-[#E6ECF2] text-[12.5px]">
                    <p className="text-[#516173]">
                      <strong className="text-[#10243A]">Outcome:</strong>{' '}
                      {project.controlComparison.continuousFeedback.outcome}
                    </p>
                    <p className="mt-1 font-mono text-[#9A3412] font-semibold tabular-nums">
                      Result: {project.controlComparison.continuousFeedback.cost}
                    </p>
                  </div>
                </div>
              </div>

              {/* Clean Pitchfork State Switching Diagram (SVG text schematic) */}
              <div className="rounded-md border border-[#DCE3EA] bg-white p-4">
                <p className="mb-3 font-mono text-[10.5px] uppercase tracking-wider text-[#516173]">
                  Observed Reversible Three-State Switching (Pulsed DOE · P1–P12 Sequence)
                </p>
                <svg
                  viewBox="0 0 680 96"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Schematic showing reversible switching between -12.3 degrees, -0.9 degrees, and +12.9 degrees states"
                >
                  <defs>
                    <marker
                      id="switchArrow"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#3B82C4" />
                    </marker>
                  </defs>
                  <rect x="16" y="20" width="164" height="54" rx="6" fill="#F4F6F8" stroke="#173B5E" strokeWidth="1.2" />
                  <text x="98" y="42" textAnchor="middle" fill="#10243A" fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                    −12.3°
                  </text>
                  <text x="98" y="60" textAnchor="middle" fill="#516173" fontSize="10.5" fontFamily="Manrope, sans-serif">
                    Lower Asymmetric State
                  </text>

                  <line x1="186" y1="47" x2="252" y2="47" stroke="#3B82C4" strokeWidth="1.5" markerStart="url(#switchArrow)" markerEnd="url(#switchArrow)" />
                  <text x="219" y="37" textAnchor="middle" fill="#3B82C4" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                    Pulse
                  </text>

                  <rect x="258" y="20" width="164" height="54" rx="6" fill="#EAF2F9" stroke="#3B82C4" strokeWidth="1.5" />
                  <text x="340" y="42" textAnchor="middle" fill="#10243A" fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                    −0.9°
                  </text>
                  <text x="340" y="60" textAnchor="middle" fill="#173B5E" fontSize="10.5" fontFamily="Manrope, sans-serif">
                    Central / Symmetric Branch
                  </text>

                  <line x1="428" y1="47" x2="494" y2="47" stroke="#3B82C4" strokeWidth="1.5" markerStart="url(#switchArrow)" markerEnd="url(#switchArrow)" />
                  <text x="461" y="37" textAnchor="middle" fill="#3B82C4" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                    Pulse
                  </text>

                  <rect x="500" y="20" width="164" height="54" rx="6" fill="#F4F6F8" stroke="#173B5E" strokeWidth="1.2" />
                  <text x="582" y="42" textAnchor="middle" fill="#10243A" fontSize="14" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                    +12.9°
                  </text>
                  <text x="582" y="60" textAnchor="middle" fill="#516173" fontSize="10.5" fontFamily="Manrope, sans-serif">
                    Upper Asymmetric State
                  </text>
                </svg>
              </div>
            </div>
          )}

          {/* Dissemination Footnote */}
          {project.dissemination && (
            <div className="border-t border-[#DCE3EA] pt-4 text-[12.5px] text-[#516173]">
              <span className="font-mono uppercase tracking-wider text-[10.5px] font-semibold text-[#173B5E]">
                Dissemination:
              </span>{' '}
              <span>{project.dissemination}</span>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
