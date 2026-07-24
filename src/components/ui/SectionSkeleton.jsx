// Minimal skeleton fallback for lazy-loaded sections.
// ponytail: one generic skeleton — add per-section skeletons if shimmer detail matters
const SectionSkeleton = () => (
  <div className="py-16 md:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="mb-12 h-8 w-64 animate-pulse rounded-lg bg-white/5" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-40 animate-pulse rounded-2xl bg-white/5" />
        ))}
      </div>
    </div>
  </div>
)

export { SectionSkeleton }
