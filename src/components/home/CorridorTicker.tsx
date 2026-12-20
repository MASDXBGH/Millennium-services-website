const TICKER_ITEMS = [
  "Dubai HQ · Sheikh Zayed Road",
  "GBS Dubai · Alpha, Titan & Daytona",
  "Portugal 1-Year & 2-Year Work Permits",
  "Poland Type-D Schengen Work Visa",
  "Albania 5-Star Hospitality Permits",
  "UAE 10-Year Golden Visa Advisory",
  "Canada PR · IRCC & Provincial Nominations",
  "Dubai Mainland & Lisbon Company Setup",
];

function TickerTrack({ hidden }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-8 pr-8"
    >
      {TICKER_ITEMS.map((item) => (
        <span
          key={item}
          className="inline-flex items-center gap-8 text-sm font-medium text-ink-secondary whitespace-nowrap"
        >
          <span>{item}</span>
          <span
            aria-hidden="true"
            className="inline-block h-1 w-1 rounded-full bg-brand-red/70"
          />
        </span>
      ))}
    </div>
  );
}

export function CorridorTicker() {
  return (
    <div
      className="mt-10 lg:mt-12 w-full overflow-hidden border-y border-border-hairline bg-surface-subtle/80 py-3"
      aria-label="Active immigration, education, and corporate corridors"
    >
      <div className="animate-ticker-scroll">
        <TickerTrack />
        <TickerTrack hidden />
      </div>
    </div>
  );
}
