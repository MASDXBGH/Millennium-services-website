"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { buildWhatsAppUrl, CORRIDOR_NODES, type CorridorNode } from "@/data/site-config";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useConsultation } from "@/components/providers/ConsultationProvider";

const MAP_WIDTH = 1000;
const MAP_HEIGHT = 480;

function project(lon: number, lat: number): { x: number; y: number } {
  const x = ((lon + 180) / 360) * MAP_WIDTH;
  const clampedLat = Math.max(-58, Math.min(76, lat));
  const y = ((76 - clampedLat) / (76 + 58)) * MAP_HEIGHT;
  return { x, y };
}

function buildArcPath(from: { x: number; y: number }, to: { x: number; y: number }): string {
  const midX = (from.x + to.x) / 2;
  const dist = Math.hypot(to.x - from.x, to.y - from.y);
  const lift = Math.min(125, Math.max(28, dist * 0.34));
  const midY = Math.min(from.y, to.y) - lift;
  return `M ${from.x.toFixed(1)} ${from.y.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${to.x.toFixed(1)} ${to.y.toFixed(1)}`;
}

// Simplified accurate equirectangular-projected continent outlines (viewBox 1000x480)
const LANDMASS_PATHS = [
  // North America
  "M 45 58 L 125 46 L 195 42 L 265 56 L 302 92 L 296 124 L 268 148 L 254 176 L 236 196 L 210 210 L 185 224 L 182 246 L 196 260 L 178 265 L 154 244 L 138 214 L 116 196 L 106 168 L 96 138 L 76 112 L 42 96 Z",
  // Greenland
  "M 315 26 L 378 22 L 408 42 L 382 78 L 344 82 L 320 56 Z",
  // South America
  "M 232 268 L 278 266 L 318 294 L 342 332 L 326 376 L 300 416 L 278 446 L 258 438 L 246 398 L 240 352 L 224 316 Z",
  // Europe
  "M 468 78 L 516 58 L 570 52 L 606 66 L 614 98 L 592 122 L 566 136 L 542 146 L 518 140 L 494 148 L 474 144 L 464 128 L 478 110 L 466 96 Z",
  // UK & Ireland
  "M 476 102 L 490 98 L 494 118 L 478 122 Z",
  // Africa
  "M 468 164 L 512 156 L 562 162 L 602 184 L 622 216 L 634 252 L 614 294 L 594 338 L 574 374 L 546 382 L 528 346 L 520 302 L 502 274 L 472 262 L 452 232 L 454 192 Z",
  // Madagascar
  "M 624 316 L 638 308 L 642 340 L 626 352 Z",
  // Asia
  "M 594 64 L 680 48 L 780 48 L 876 58 L 936 82 L 908 112 L 874 134 L 844 162 L 826 196 L 800 222 L 774 236 L 748 258 L 728 242 L 716 218 L 696 226 L 672 212 L 644 206 L 626 188 L 600 176 L 592 148 L 608 122 L 598 94 Z",
  // Japan
  "M 874 136 L 892 126 L 898 148 L 882 162 Z",
  // SE Asia islands
  "M 764 268 L 812 268 L 826 286 L 784 290 Z",
  // Australia
  "M 812 318 L 866 306 L 916 320 L 938 354 L 920 392 L 878 400 L 836 386 L 806 364 Z",
  // New Zealand
  "M 946 410 L 964 402 L 968 424 L 948 432 Z",
];

function getCityTime(timezone: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "--:--";
  }
}

export function GlobalCorridorMap() {
  const { t } = useLanguage();
  const { openConsultation } = useConsultation();
  const prefersReduced = useReducedMotion();

  const [selectedId, setSelectedId] = useState<string>("lisbon");
  const [cityTimes, setCityTimes] = useState<Record<string, string>>({});

  useEffect(() => {
    const update = () => {
      const next: Record<string, string> = {};
      for (const node of CORRIDOR_NODES) {
        next[node.id] = getCityTime(node.timezone);
      }
      setCityTimes(next);
    };
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const dubaiNode = CORRIDOR_NODES.find((n) => n.id === "dubai") ?? CORRIDOR_NODES[0];
  const dubaiPos = useMemo(
    () => project(dubaiNode.coordinates.lon, dubaiNode.coordinates.lat),
    [dubaiNode]
  );

  const selectedNode: CorridorNode =
    CORRIDOR_NODES.find((n) => n.id === selectedId) ?? CORRIDOR_NODES[2];

  const whatsappHref = buildWhatsAppUrl(
    `Hello Millennium Advisory, I would like information about your ${selectedNode.city} (${selectedNode.country}) corridor pathways.`
  );

  return (
    <section
      id="global-corridors"
      aria-labelledby="global-corridors-heading"
      className="bg-brand-navy text-white py-20 lg:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[660px]">
            <h2
              id="global-corridors-heading"
              className="font-display text-[var(--text-heading)] font-semibold leading-[1.15] tracking-[-0.025em] text-white"
            >
              {t.sections.mapTitle}
            </h2>
            <p className="mt-3 text-base text-white/75 max-w-[58ch]">
              {t.sections.mapLead}
            </p>
          </div>

          <div className="flex items-center gap-6 text-sm text-white/70">
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-brand-red" aria-hidden="true" />
              <span>Office location (5)</span>
            </span>
          </div>
        </div>

        {/* Mobile/Tablet Quick Switcher Pills */}
        <div
          role="tablist"
          aria-label="Select global office or corridor"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CORRIDOR_NODES.map((node) => {
            const isSelected = node.id === selectedId;
            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(node.id)}
                className={`min-h-[40px] rounded-lg px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer border ${
                  isSelected
                    ? "bg-brand-red border-brand-red text-white"
                    : "bg-white/5 border-white/15 text-white/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                {node.city}
                {node.id === "dubai" ? " (HQ)" : ""}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Pure SVG Vector Map */}
          <div className="lg:col-span-8 rounded-2xl border border-white/10 bg-[#08163a] p-3 sm:p-5 overflow-hidden">
            <svg
              viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
              className="w-full h-auto block"
              role="img"
              aria-label="World office map linking Dubai HQ to New Delhi, Lisbon, Toronto, and Tirana"
            >
              {/* Subtle longitude/latitude gridlines */}
              <g stroke="rgba(255,255,255,0.05)" strokeWidth="1">
                {[120, 240, 360].map((y) => (
                  <line key={`h-${y}`} x1="0" y1={y} x2={MAP_WIDTH} y2={y} />
                ))}
                {[200, 400, 600, 800].map((x) => (
                  <line key={`v-${x}`} x1={x} y1="0" x2={x} y2={MAP_HEIGHT} />
                ))}
              </g>

              {/* Landmasses */}
              <g fill="#142e68" stroke="#2c53a8" strokeWidth="1">
                {LANDMASS_PATHS.map((d, i) => (
                  <path key={i} d={d} />
                ))}
              </g>

              {/* Inactive faint flight arcs from Dubai HQ (constantly streaming) */}
              {CORRIDOR_NODES.filter((n) => n.id !== "dubai").map((node) => {
                const pos = project(node.coordinates.lon, node.coordinates.lat);
                const d = buildArcPath(dubaiPos, pos);
                const isSelected = node.id === selectedId;
                return (
                  <path
                    key={`arc-bg-${node.id}`}
                    d={d}
                    fill="none"
                    stroke={isSelected ? "rgba(200,20,68,0.28)" : "rgba(255,255,255,0.22)"}
                    strokeWidth={isSelected ? "2" : "1"}
                    strokeDasharray="4 6"
                    className="animate-corridor-flow"
                  />
                );
              })}

              {/* Animated active arc from Dubai HQ + continuous transit dot */}
              {selectedNode.id !== "dubai" && (() => {
                const targetPos = project(
                  selectedNode.coordinates.lon,
                  selectedNode.coordinates.lat
                );
                const activeArc = buildArcPath(dubaiPos, targetPos);
                return (
                  <g key={`active-arc-group-${selectedNode.id}`}>
                    <motion.path
                      d={activeArc}
                      fill="none"
                      stroke="#c81444"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      initial={prefersReduced ? false : { pathLength: 0, opacity: 0.4 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: prefersReduced ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
                    />
                    {!prefersReduced && (
                      <circle r="3.5" fill="#ffffff" stroke="#c81444" strokeWidth="1.5">
                        <animateMotion dur="3.4s" repeatCount="indefinite" path={activeArc} />
                      </circle>
                    )}
                  </g>
                );
              })()}

              {/* Office & Corridor Nodes */}
              {CORRIDOR_NODES.map((node) => {
                const pos = project(node.coordinates.lon, node.coordinates.lat);
                const isSelected = node.id === selectedId;
                const isHQ = node.id === "dubai";
                const isOffice = node.kind === "office";

                return (
                  <g
                    key={node.id}
                    transform={`translate(${pos.x}, ${pos.y})`}
                    onClick={() => setSelectedId(node.id)}
                    onMouseEnter={() => setSelectedId(node.id)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${node.city}, ${node.country}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(node.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <circle r="18" fill="transparent" />
                    {isHQ && (
                      <circle
                        r="11"
                        fill="none"
                        stroke="rgba(255,255,255,0.65)"
                        strokeWidth="1.2"
                        className="animate-hq-radar"
                      />
                    )}
                    {(isSelected || isHQ) && (
                      <circle
                        r={isHQ ? 12 : 10}
                        fill={isSelected ? "rgba(200,20,68,0.28)" : "rgba(255,255,255,0.18)"}
                      />
                    )}
                    <circle
                      r={isHQ ? 6.5 : isSelected ? 6 : 4.5}
                      fill={isOffice ? "#c81444" : "#1844b0"}
                      stroke="#ffffff"
                      strokeWidth={isSelected || isHQ ? "2" : "1.5"}
                    />
                  </g>
                );
              })}

              {/* City Labels for Primary Offices (offset to avoid overlap) */}
              <g fontSize="13" fontWeight="500" fill="rgba(255,255,255,0.88)">
                <text x={project(55.27, 25.2).x + 12} y={project(55.27, 25.2).y + 18}>
                  Dubai HQ
                </text>
                <text x={project(77.21, 28.61).x + 10} y={project(77.21, 28.61).y + 4}>
                  New Delhi
                </text>
                <text x={project(-9.14, 38.72).x - 54} y={project(-9.14, 38.72).y + 5}>
                  Lisbon
                </text>
                <text x={project(-79.38, 43.65).x - 24} y={project(-79.38, 43.65).y - 14}>
                  Toronto
                </text>
                <text x={project(19.82, 41.33).x + 10} y={project(19.82, 41.33).y + 16}>
                  Tirana
                </text>
              </g>
            </svg>
          </div>

          {/* Active Corridor Dossier Panel */}
          <div className="lg:col-span-4 rounded-2xl border border-white/12 bg-brand-navy-elevated p-6 sm:p-7 flex flex-col justify-between min-h-[360px]">
            <div>
              <div className="sig-rule-dark mb-5" />

              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-[1.5rem] font-semibold tracking-[-0.02em] text-white">
                    {selectedNode.city}
                  </h3>
                  <p className="text-sm text-white/70">{selectedNode.country}</p>
                </div>
                <span className="text-sm tabular text-white/80 shrink-0">
                  {cityTimes[selectedNode.id] ?? "--:--"} local
                </span>
              </div>

              <div className="mt-5 flex items-start gap-2.5 text-sm text-white/80">
                <MapPin className="h-4 w-4 mt-0.5 text-brand-red shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="font-medium text-white">{selectedNode.role}</p>
                  <p className="mt-0.5 text-white/70">{selectedNode.address}</p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/12">
                <p className="text-sm text-white/60">Primary visa pathways</p>
                <ul className="mt-3 space-y-2 text-sm text-white/90">
                  {selectedNode.pathways.map((item) => (
                    <li key={item} className="flex items-baseline gap-2">
                      <span className="h-1 w-1 rounded-full bg-brand-red shrink-0 translate-y-[-2px]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 pt-4 border-t border-white/12 flex items-center justify-between text-sm">
                <span className="text-white/60">Typical timeline</span>
                <span className="font-semibold text-white tabular">{selectedNode.timeline}</span>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() =>
                  openConsultation({
                    routeTitle: `${selectedNode.city} (${selectedNode.country}) corridor`,
                    source: `Global Corridor Map: ${selectedNode.city}`,
                  })
                }
                className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-brand-red px-5 text-sm font-medium text-white hover:bg-brand-red-hover transition-colors cursor-pointer"
              >
                Consult {selectedNode.city} desk
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-full items-center justify-center gap-1.5 text-sm font-medium text-white/80 hover:text-white transition-colors"
              >
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
