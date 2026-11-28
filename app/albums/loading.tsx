// Shown by Next.js while the albums route is loading.
export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Loading albums">
      <div className="mb-8 h-10 w-64 animate-pulse rounded-full bg-surface" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="aspect-[3/4] animate-pulse rounded-2xl bg-surface" />
        ))}
      </div>
    </div>
  );
}
