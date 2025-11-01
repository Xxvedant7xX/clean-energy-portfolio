"use client"

export default function Activity1Page() {
  return (
    <div className="max-w-4xl mx-auto px-6 md:px-12 py-16 md:py-24 space-y-6 bg-[var(--bg)] min-h-screen">
      <div>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-[var(--accent)] mb-2">
          Tidal Power Plant — Coastal Village
        </h1>
        <p className="text-sm text-[var(--muted)]">Block diagram · Key components · 150–200 words</p>
      </div>

      {/* Key Components Section */}
      <section className="mx-auto w-full max-w-3xl px-4 md:px-6 space-y-4">
        <h2 className="text-[var(--text)] font-semibold text-xl md:text-2xl">Key Components</h2>
        <ul className="list-disc pl-6 marker:text-[var(--accent)] text-[var(--text)] space-y-1">
          <li>Tide Basin / Sluice Gates or Tidal Turbines</li>
          <li>Trash Rack & Screens</li>
          <li>Gearbox / Generator</li>
          <li>Power Conditioning (Rectifier–Inverter)</li>
          <li>Step-up Transformer</li>
          <li>Village Microgrid & Loads</li>
          <li>SCADA / Protection</li>
        </ul>
        <div className="mb-6" />
      </section>

      {/* Diagram Section */}
      <section className="mx-auto w-full max-w-3xl px-4 md:px-6">
        <figure className="block mx-auto w-full">
          <div className="mx-auto w-[min(860px,100%)]">
            <svg
              viewBox="0 0 960 280"
              role="img"
              aria-label="Tidal power plant block diagram"
              preserveAspectRatio="xMidYMid meet"
              className="block w-full h-auto"
            >
              <defs>
                <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <path d="M0,0 L10,3 L0,6 Z" fill="currentColor"></path>
                </marker>
                <style>
                  {`.box{fill:transparent;stroke:currentColor;stroke-width:1.2;rx:8;ry:8}
                  .txt{font:13px system-ui, -apple-system, Segoe UI, Roboto, Arial; fill:currentColor}
                  .flow{stroke:currentColor;stroke-width:1.2;fill:none;marker-end:url(#arrow)}`}
                </style>
              </defs>
              {/* Tidal Basin box */}
              <rect className="box" x="20" y="90" width="140" height="50" />
              <text className="txt" x="90" y="120" textAnchor="middle">
                Tidal Basin
              </text>

              {/* Trash Rack & Screens box */}
              <rect className="box" x="180" y="90" width="160" height="50" />
              <text className="txt" x="260" y="120" textAnchor="middle">
                Trash Rack &amp; Screens
              </text>

              {/* Turbine-Generator box */}
              <rect className="box" x="360" y="90" width="160" height="50" />
              <text className="txt" x="440" y="120" textAnchor="middle">
                Turbine–Generator
              </text>

              {/* Power Conditioning box */}
              <rect className="box" x="540" y="90" width="170" height="50" />
              <text className="txt" x="625" y="120" textAnchor="middle">
                Power Conditioning
              </text>

              {/* Transformer box */}
              <rect className="box" x="730" y="90" width="140" height="50" />
              <text className="txt" x="800" y="120" textAnchor="middle">
                Transformer
              </text>

              {/* Village Microgrid box */}
              <rect className="box" x="890" y="90" width="50" height="50" />
              <text className="txt" x="915" y="120" textAnchor="middle">
                Village
              </text>

              {/* SCADA box at bottom - below Trash Rack */}
              <rect className="box" x="180" y="190" width="160" height="50" />
              <text className="txt" x="260" y="220" textAnchor="middle">
                SCADA / Protection
              </text>

              {/* Main flow paths */}
              <path className="flow" d="M160,115 L180,115" />
              <path className="flow" d="M340,115 L360,115" />
              <path className="flow" d="M520,115 L540,115" />
              <path className="flow" d="M710,115 L730,115" />
              <path className="flow" d="M870,115 L890,115" />

              {/* SCADA connection from Trash Rack down */}
              <path className="flow" d="M260,140 L260,190" />
            </svg>
          </div>
          <figcaption className="mt-3 text-sm text-[var(--muted)] text-center">
            Block diagram — Tidal flow drives a turbine–generator; power is conditioned, transformed and supplied to a
            village microgrid with SCADA supervision.
          </figcaption>
        </figure>
      </section>

      {/* Explanation Section */}
      <section className="mx-auto w-full max-w-3xl px-4 md:px-6 space-y-4">
        <h2 className="text-[var(--text)] font-semibold text-2xl">Explanation</h2>
        <p className="text-[var(--text)] leading-relaxed" style={{ textAlign: "justify" }}>
          Tidal energy harnesses predictable rise–fall and coastal currents. For a village-scale plant, either a compact
          barrage with sluice gates or tidal-stream turbines drive a low-speed generator. Debris is stopped by trash
          racks before flow reaches the runner. Electrical output is conditioned through a rectifier–inverter to deliver
          stable AC, then matched by a transformer to the village microgrid. Typical end-uses include clinic
          refrigeration, lighting, pumps and community facilities. A simple SCADA panel monitors tide windows, turbine
          speed, voltage and protection trips (overcurrent, earth fault). Because tides are forecastable, dispatch
          planning for evening peaks is easier than with wind or solar. Environmental care includes fish-friendly
          screening and timing gate operations to limit habitat disturbance. Where tidal range or currents are adequate,
          this architecture yields reliable, low-carbon electricity with modest maintenance. Pairing with a small
          battery smooths generation between flood and ebb cycles and supports short outages.
        </p>
      </section>
    </div>
  )
}
