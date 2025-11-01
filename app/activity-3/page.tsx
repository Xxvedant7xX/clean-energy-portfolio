import { Suspense } from "react"
import Activity3Page from "@/components/pages/activity-3-page"

function LoadingFallback() {
  return (
    <div className="max-w-4xl mx-auto px-6 md:px-12 py-16 md:py-24 flex items-center justify-center min-h-[400px]">
      <div className="text-center">
        <div className="w-8 h-8 border-4 border-[var(--accent)]/30 border-t-[var(--accent)] rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[var(--text)]">Loading...</p>
      </div>
    </div>
  )
}

export default function Page() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Activity3Page />
    </Suspense>
  )
}
