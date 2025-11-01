"use client"

export default function Activity3Page() {
  return (
    <div className="max-w-4xl mx-auto px-6 md:px-12 py-16 md:py-24 space-y-6 bg-[var(--bg)] min-h-screen">
      <div>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-[var(--accent)] mb-2">
          OTEC — Electricity + Freshwater (Closed-Cycle)
        </h1>
        <p className="text-sm text-[var(--muted)]">Block diagram · Key components · 150–200 words</p>
      </div>

      {/* Key Components Section */}
      <section className="mx-auto w-full max-w-3xl px-4 md:px-6 space-y-4">
        <h2 className="text-[var(--text)] font-semibold text-xl md:text-2xl">Key Components</h2>
        <ul className="list-disc pl-6 marker:text-[var(--accent)] text-[var(--text)] space-y-1">
          <li>Warm Surface Seawater Intake (25–30 °C) with screens</li>
          <li>Closed-Cycle Working Fluid (Ammonia) Loop</li>
          <li>Evaporator (plate heat exchanger)</li>
          <li>Turbine–Generator</li>
          <li>Condenser (cold deep seawater 4–8 °C @ 800–1000 m)</li>
          <li>Seawater Pumps & Intake/Return Pipes</li>
          <li>Power Conditioning & Step-up Transformer</li>
          <li>Low-temperature Desal Unit (uses OTEC waste heat)</li>
          <li>Monitoring & Safety (NH₃ detection, pressure relief)</li>
        </ul>
        <div className="mb-6" />
      </section>

      {/* Diagram Section */}
      <section className="mx-auto w-full max-w-3xl px-4 md:px-6">
        <figure className="block mx-auto w-full">
          <div className="mx-auto w-[min(860px,100%)]">
            <svg
              viewBox="0 0 960 280"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Closed-cycle OTEC block diagram"
              preserveAspectRatio="xMidYMid meet"
              className="block w-full h-auto"
            >
              <defs>
                <marker id="arr3" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <path d="M0,0 L10,3 L0,6 Z" fill="currentColor" />
                </marker>
                <style>
                  {`.box{fill:transparent;stroke:currentColor;stroke-width:1.2;rx:8;ry:8}
                  .txt{font:13px system-ui, -apple-system, Segoe UI, Roboto, Arial; fill:currentColor}
                  .flow{stroke:currentColor;stroke-width:1.2;fill:none;marker-end:url(#arr3)}`}
                </style>
              </defs>
              {/* TOP ROW: warm seawater → evaporator → turbine → condenser → power grid */}
              <rect className="box" x="20" y="80" width="150" height="50" />
              <text className="txt" x="95" y="110" textAnchor="middle">
                Warm SW
              </text>

              <rect className="box" x="190" y="80" width="150" height="50" />
              <text className="txt" x="265" y="110" textAnchor="middle">
                Evaporator
              </text>

              <rect className="box" x="360" y="80" width="160" height="50" />
              <text className="txt" x="440" y="110" textAnchor="middle">
                Turbine–Gen
              </text>

              <rect className="box" x="550" y="80" width="160" height="50" />
              <text className="txt" x="630" y="110" textAnchor="middle">
                Condenser
              </text>

              <rect className="box" x="750" y="80" width="150" height="50" />
              <text className="txt" x="825" y="110" textAnchor="middle">
                Power → Grid
              </text>

              {/* BOTTOM ROW: cold seawater intake & desalination */}
              <rect className="box" x="550" y="180" width="160" height="50" />
              <text className="txt" x="630" y="210" textAnchor="middle">
                Cold SW Intake
              </text>

              <rect className="box" x="310" y="180" width="160" height="50" />
              <text className="txt" x="390" y="210" textAnchor="middle">
                Desal Unit
              </text>

              {/* TOP ROW FLOWS */}
              <path className="flow" d="M170,105 L190,105" />
              <path className="flow" d="M340,105 L360,105" />
              <path className="flow" d="M520,105 L550,105" />
              <path className="flow" d="M710,105 L750,105" />

              {/* DOWN FLOWS TO BOTTOM ROW */}
              <path className="flow" d="M630,130 L630,180" />
              <path className="flow" d="M265,130 L390,180" />

              {/* LOOP BACK */}
              <path className="flow" d="M470,130 L470,145 L310,145 L310,180" />
            </svg>
          </div>
          <figcaption className="mt-3 text-sm text-[var(--muted)] text-center">
            Block diagram — Warm surface seawater vaporizes a working fluid; the vapor drives a turbine–generator, then
            condenses using deep cold seawater. Waste heat supports low-temperature desalination.
          </figcaption>
        </figure>
      </section>

      {/* Explanation Section */}
      <section className="mx-auto w-full max-w-3xl px-4 md:px-6 space-y-4">
        <h2 className="text-[var(--text)] font-semibold text-2xl">Explanation</h2>
        <p className="text-[var(--text)] leading-relaxed" style={{ textAlign: "justify" }}>
          Ocean Thermal Energy Conversion exploits the small but steady temperature difference between warm surface
          water and cold deep water. In a closed-cycle plant, a low-boiling working fluid such as ammonia circulates in
          a sealed loop. Warm surface seawater heats the evaporator, vaporizing the working fluid, which expands through
          a turbine–generator to produce electricity. The vapor then enters a condenser cooled by deep seawater
          (typically 4–8 °C drawn from 800–1000 m), returning the fluid to a liquid. A pump closes the loop by feeding
          the liquid back to the evaporator. Electrical output passes through power conditioning and a transformer
          before export to a microgrid or shore connection. Because the warm-cold gradient is continuous, OTEC can
          deliver baseload power with minimal variability. The plant also rejects low-grade heat that can drive a
          low-temperature distillation stage to produce freshwater, valuable for islands and coastal communities. Key
          engineering concerns include large-diameter intake pipes, pump energy, marine growth, and safe handling of
          ammonia. Where the thermal gradient and bathymetry are favorable, OTEC offers clean electricity and
          co-produced freshwater with modest land use and 24/7 availability.
        </p>
      </section>
    </div>
  )
}
