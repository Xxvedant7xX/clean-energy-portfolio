"use client"

import Link from "next/link"

const activities = [
  {
    id: "activity1",
    title: "Activity 1 — Tidal Power Plant",
    description: "Village-scale tidal architecture using predictable coastal currents.",
    href: "/activity-1",
  },
  {
    id: "activity2",
    title: "Activity 2 — Biogas for Dairy Farm",
    description: "Manure-to-biogas with cleanup and useful outputs.",
    href: "/activity-2",
  },
  {
    id: "activity3",
    title: "Activity 3 — OTEC + Freshwater",
    description: "Closed-cycle OTEC with hybrid desalination.",
    href: "/activity-3",
  },
]

export default function HomePage() {
  return (
    <div className="w-full bg-[var(--bg)] pt-16 lg:pt-0">
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-12 md:py-20 lg:py-24 text-center">
        <h1 className="text-[var(--accent)] tracking-tight font-semibold text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
          Clean and Green Energy Portfolio
        </h1>

        <div className="space-y-4">
          <p
            className="text-base md:text-lg text-[var(--text)] leading-relaxed mx-auto max-w-3xl"
            style={{ textAlign: "justify" }}
          >
            Clean and green energy focuses on technologies that lower emissions, reduce pollution, and use resources
            responsibly. This portfolio presents three concise designs—tidal power for a coastal village, biogas for a
            dairy farm, and an OTEC system that also produces freshwater. Each activity highlights the energy source,
            the conversion path from resource to usable output, and the real-world use cases for communities.
          </p>

          <p
            className="text-base md:text-lg text-[var(--text)] leading-relaxed mx-auto max-w-3xl"
            style={{ textAlign: "justify" }}
          >
            This portfolio presents three design activities aligned with the FT-IV brief. Each page includes a clean
            block diagram and a short explanation covering the energy source, conversion process, outputs, and
            relevance. Use the navigation or the cards below to open Activity 1, Activity 2, and Activity 3.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-0 md:py-0 -mb-32">
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {activities.map((activity) => (
            <Link
              key={activity.id}
              href={activity.href}
              aria-label={`Open ${activity.title}`}
              className="block rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm transition hover:shadow-md hover:translate-y-[-2px] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/60 focus:ring-offset-2 focus:ring-offset-[var(--bg)]"
            >
              <h3 className="font-semibold text-[var(--text)] mb-2 text-base">{activity.title}</h3>
              <p className="text-sm text-[var(--text)] mb-4 leading-relaxed">{activity.description}</p>
              <span className="text-sm text-[var(--accent)] underline-offset-4">Open →</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer with user details */}
      <div className="w-full bg-[var(--surface)]/50 border-t border-[var(--border)] py-8 md:py-12 mt-32">
        <div className="max-w-3xl mx-auto px-4 md:px-6 flex flex-col md:flex-row md:items-center md:justify-center gap-4">
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 justify-center">
            <p className="text-xl md:text-2xl text-[var(--accent)] font-semibold">Vedant Agrawal</p>
            <span className="hidden md:block text-[var(--muted)]">•</span>
            <p className="text-lg md:text-xl text-[var(--accent)] font-medium">RA2311027010116</p>
          </div>
        </div>
      </div>
    </div>
  )
}
