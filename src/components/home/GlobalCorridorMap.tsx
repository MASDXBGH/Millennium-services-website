"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { geoNaturalEarth1, geoPath, geoGraticule10 } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import countriesData from "world-atlas/countries-110m.json";
import { buildWhatsAppUrl, CORRIDOR_NODES, type CorridorNode } from "@/data/site-config";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useConsultation } from "@/components/providers/ConsultationProvider";
import { Reveal } from "@/components/motion/ScrollMotion";

const MAP_WIDTH = 1000;
const MAP_HEIGHT = 470;

// ISO 3166-1 numeric codes for our 5 office countries
const OFFICE_COUNTRY_IDS: Record<string, string> = {
  "784": "dubai", // United Arab Emirates
  "356": "new-delhi", // India
  "620": "lisbon", // Portugal
  "124": "toronto", // Canada
  "008": "tirana", // Albania
};

function buildArcPath(from: [number, number], to: [number, number]): string {
  const midX = (from[0] + to[0]) / 2;
  const dist = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const lift = Math.min(110, Math.max(24, dist * 0.3));
  const midY = Math.min(from[1], to[1]) - lift;
  return `M ${from[0].toFixed(1)} ${from[1].toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${to[0].toFixed(1)} ${to[1].toFixed(1)}`;
}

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

  const { countries, graticulePath, project } = useMemo(() => {
    const topo = countriesData as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    const fc = feature(topo, topo.objects.countries);

    // Exclude Antarctica (010) for balanced cartographic framing
    const filteredFeatures = fc.features.filter((f) => String(f.id) !== "010");
    const filteredCollection = {
      type: "FeatureCollection" as const,
      features: filteredFeatures,
    };

    const projection = geoNaturalEarth1().fitExtent(
      [
        [10, 14],
        [MAP_WIDTH - 10, MAP_HEIGHT - 10],
      ],
      filteredCollection
    );

    const pathGenerator = geoPath(projection);

    const renderedCountries = filteredFeatures.map((f) => {
      const id = String(f.id ?? "").padStart(3, "0");
      return {
        id,
        d: pathGenerator(f) ?? "",
        officeId: OFFICE_COUNTRY_IDS[id] ?? null,
      };
    });

    const grat = pathGenerator(geoGraticule10()) ?? "";

    const proj = (lon: number, lat: number): [number, number] => {
      const p = projection([lon, lat]);
      return p ? [p[0], p[1]] : [0, 0];
    };

    return { countries: renderedCountries, graticulePath: grat, project: proj };
  }, []);

  const dubaiNode = CORRIDOR_NODES.find((n) => n.id === "dubai") ?? CORRIDOR_NODES[0];
  const dubaiPos = project(dubaiNode.coordinates.lon, dubaiNode.coordinates.lat);

  const selectedNode: CorridorNode =
    CORRIDOR_NODES.find((n) => n.id === selectedId) ?? CORRIDOR_NODES[2];

  const whatsappHref = buildWhatsAppUrl(
    `Hello Millennium Advisory, I would like information about your ${selectedNode.city} (${selectedNode.country}) office.`
  );

  // Label offsets tuned cleanly for Natural Earth 1 projection
  const LABEL_OFFSETS: Record<string, { dx: number; dy: number; anchor: "start" | "end" | "middle" }> = {
    dubai: { dx: 11, dy: 16, anchor: "start" },
    "new-delhi": { dx: 10, dy: 4, anchor: "start" },
    lisbon: { dx: -11, dy: 4, anchor: "end" },
    toronto: { dx: -10, dy: -10, anchor: "end" },
    tirana: { dx: 0, dy: -12, anchor: "middle" },
  };

  return (
    <section
      id="global-corridors"
      aria-labelledby="global-corridors-heading"
      className="bg-brand-navy text-white py-20 lg:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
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
        </Reveal>

        {/* City Switcher Pills */}
        <div
          role="tablist"
          aria-label="Select global office"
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
          {/* High-Precision Natural Earth SVG World Map */}
          <div className="lg:col-span-8 rounded-2xl border border-white/10 bg-[#071434] p-2 sm:p-4 overflow-hidden">
            <svg
              viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
              className="w-full h-auto block"
              role="img"
              aria-label="Natural Earth world map highlighting Millennium Advisory offices in Dubai HQ, New Delhi, Lisbon, Toronto, and Tirana"
            >
              {/* Crisp cartographic graticule */}
              <path
                d={graticulePath}
                fill="none"
                stroke="rgba(255,255,255,0.045)"
                strokeWidth="0.7"
              />

              {/* Real Natural Earth countries */}
              <g>
                {countries.map((country) => {
                  const isOfficeCountry = Boolean(country.officeId);
                  const isActiveCountry = country.officeId === selectedId;
                  return (
                    <path
                      key={country.id}
                      d={country.d}
                      fill={
                        isActiveCountry
                          ? "#2653b8"
                          : isOfficeCountry
                          ? "#1b3f8c"
                          : "#102554"
                      }
                      stroke={
                        isActiveCountry
                          ? "rgba(255,255,255,0.45)"
                          : isOfficeCountry
                          ? "rgba(255,255,255,0.22)"
                          : "rgba(148,163,184,0.16)"
                      }
                      strokeWidth={isActiveCountry ? "0.9" : "0.5"}
                      onClick={
                        country.officeId
                          ? () => setSelectedId(country.officeId as string)
                          : undefined
                      }
                      className={
                        isOfficeCountry
                          ? "cursor-pointer transition-[fill,stroke] duration-200 hover:fill-[#2653b8]"
                          : undefined
                      }
                    />
                  );
                })}
              </g>

              {/* Background streaming flight arcs from Dubai HQ */}
              {CORRIDOR_NODES.filter((n) => n.id !== "dubai").map((node) => {
                const pos = project(node.coordinates.lon, node.coordinates.lat);
                const d = buildArcPath(dubaiPos, pos);
                const isSelected = node.id === selectedId;
                return (
                  <path
                    key={`arc-bg-${node.id}`}
                    d={d}
                    fill="none"
                    stroke={isSelected ? "rgba(200,20,68,0.25)" : "rgba(255,255,255,0.26)"}
                    strokeWidth={isSelected ? "1.8" : "1"}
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
                      strokeWidth="2.4"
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

              {/* Office Pins */}
              {CORRIDOR_NODES.map((node) => {
                const [x, y] = project(node.coordinates.lon, node.coordinates.lat);
                const isSelected = node.id === selectedId;
                const isHQ = node.id === "dubai";
                const offset = LABEL_OFFSETS[node.id] ?? { dx: 10, dy: 4, anchor: "start" };

                return (
                  <g
                    key={node.id}
                    transform={`translate(${x}, ${y})`}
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
                        r={isHQ ? 11 : 9.5}
                        fill={isSelected ? "rgba(200,20,68,0.28)" : "rgba(255,255,255,0.18)"}
                      />
                    )}
                    <circle
                      r={isHQ ? 5.5 : isSelected ? 5 : 4}
                      fill="#c81444"
                      stroke="#ffffff"
                      strokeWidth={isSelected || isHQ ? "2" : "1.5"}
                    />
                    <text
                      x={offset.dx}
                      y={offset.dy}
                      textAnchor={offset.anchor}
                      fontSize="12"
                      fontWeight={isSelected || isHQ ? "600" : "500"}
                      fill="#ffffff"
                      style={{
                        paintOrder: "stroke",
                        stroke: "#071434",
                        strokeWidth: 3.5,
                        strokeLinejoin: "round",
                      }}
                    >
                      {isHQ ? "Dubai HQ" : node.city}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Active Office Dossier Panel */}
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
                    routeTitle: `${selectedNode.city} (${selectedNode.country}) desk`,
                    source: `Global Office Map: ${selectedNode.city}`,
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
