"use client"

export default function Activity2Page() {
  return (
    <div className="max-w-4xl mx-auto px-6 md:px-12 py-16 md:py-24 space-y-6 bg-[var(--bg)] min-h-screen">
      <div>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-[var(--accent)] mb-2">
          Biogas System — 100-Cattle Dairy Farm
        </h1>
        <p className="text-sm text-[var(--muted)]">Block diagram · Key components · 150–200 words</p>
      </div>

      {/* Key Components Section */}
      <section className="mx-auto w-full max-w-3xl px-4 md:px-6 space-y-4">
        <h2 className="text-[var(--text)] font-semibold text-xl md:text-2xl">Key Components</h2>
        <ul className="list-disc pl-6 marker:text-[var(--accent)] text-[var(--text)] space-y-1">
          <li>Manure Collection & Mixing Tank (1:1 water)</li>
          <li>Anaerobic Digester (CSTR/Flexi-dome)</li>
          <li>Gas Holder / Dome</li>
          <li>H₂S Scrubber (iron oxide) & Moisture Trap</li>
          <li>Pressure Regulator & Flame Arrester</li>
          <li>Biogas Utilization: Stove Line / Biogas Engine–Generator (15–25 kW)</li>
          <li>Slurry Outlet → Slurry Pit / Dewatering → Bio-slurry Compost</li>
          <li>SCADA/Monitoring (gas flow, pressure, digester temp, pH)</li>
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
              aria-label="Biogas system block diagram"
              preserveAspectRatio="xMidYMid meet"
              className="block w-full h-auto"
            >
              <defs>
                <marker id="arr2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <path d="M0,0 L10,3 L0,6 Z" fill="currentColor" />
                </marker>
                <style>
                  {`.box{fill:transparent;stroke:currentColor;stroke-width:1.2;rx:8;ry:8}
                  .txt{font:13px system-ui, -apple-system, Segoe UI, Roboto, Arial; fill:currentColor}
                  .flow{stroke:currentColor;stroke-width:1.2;fill:none;marker-end:url(#arr2)}`}
                </style>
              </defs>
              {/* collection box */}
              <rect className="box" x="20" y="90" width="160" height="50" />
              <text className="txt" x="100" y="120" textAnchor="middle">
                Collection &amp; Mixing
              </text>

              {/* digester box */}
              <rect className="box" x="200" y="90" width="160" height="50" />
              <text className="txt" x="280" y="120" textAnchor="middle">
                Anaerobic Digester
              </text>

              {/* gas holder box */}
              <rect className="box" x="390" y="90" width="140" height="50" />
              <text className="txt" x="460" y="120" textAnchor="middle">
                Gas Holder
              </text>

              {/* scrubber box */}
              <rect className="box" x="560" y="90" width="150" height="50" />
              <text className="txt" x="635" y="120" textAnchor="middle">
                H₂S Scrubber
              </text>

              {/* regulator box */}
              <rect className="box" x="740" y="90" width="170" height="50" />
              <text className="txt" x="825" y="120" textAnchor="middle">
                Moisture Trap &amp; Reg.
              </text>

              {/* stove line box */}
              <rect className="box" x="650" y="190" width="150" height="50" />
              <text className="txt" x="725" y="220" textAnchor="middle">
                Stove Line
              </text>

              {/* genset box */}
              <rect className="box" x="830" y="190" width="110" height="50" />
              <text className="txt" x="885" y="220" textAnchor="middle">
                Engine–Genset
              </text>

              {/* slurry pit box */}
              <rect className="box" x="250" y="190" width="170" height="50" />
              <text className="txt" x="335" y="220" textAnchor="middle">
                Slurry Pit / Dewater
              </text>

              {/* compost box */}
              <rect className="box" x="450" y="190" width="170" height="50" />
              <text className="txt" x="535" y="220" textAnchor="middle">
                Bio-slurry Compost
              </text>

              {/* main flow paths */}
              <path className="flow" d="M180,115 L200,115" />
              <path className="flow" d="M360,115 L390,115" />
              <path className="flow" d="M530,115 L560,115" />
              <path className="flow" d="M710,115 L740,115" />

              {/* down to utilities */}
              <path className="flow" d="M740,140 L725,190" />
              <path className="flow" d="M280,140 L335,190" />
              <path className="flow" d="M420,190 L450,215" />
            </svg>
          </div>
          <figcaption className="mt-3 text-sm text-[var(--muted)] text-center">
            Block diagram — Manure is mixed and digested anaerobically; biogas is scrubbed, dried and used for cooking
            or power; nutrient-rich effluent becomes compost.
          </figcaption>
        </figure>
      </section>

      {/* Explanation Section */}
      <section className="mx-auto w-full max-w-3xl px-4 md:px-6 space-y-4">
        <h2 className="text-[var(--text)] font-semibold text-2xl">Explanation</h2>
        <p className="text-[var(--text)] leading-relaxed" style={{ textAlign: "justify" }}>
          For a herd of ~100 cattle, daily manure mixed 1:1 with water forms a uniform slurry that feeds a mesophilic
          anaerobic digester. Inside the sealed reactor, microbes convert volatile solids to biogas (~55–65% CH₄) and a
          nutrient-rich digestate. Gas collects under a flexible dome or in a holder and is routed through an iron-oxide
          H₂S scrubber and a moisture trap to protect burners and engines. A regulator and flame arrester maintain safe,
          steady delivery. The biogas can be sent to a kitchen stove line or a small biogas engine–generator (about
          15–25 kW depending on loading and gas yield) to power lights, pumps and chilling on the farm. The digestate
          overflows to a slurry pit for dewatering; the resulting bio-slurry is an excellent fertilizer that returns
          nutrients to fodder plots, closing the loop. A simple monitoring panel logs gas flow, pressure, digester
          temperature and pH to keep the biology stable. Compared with unmanaged manure, the system cuts odour and
          methane releases while providing useful energy and soil amendments.
        </p>
      </section>
    </div>
  )
}
