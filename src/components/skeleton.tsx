export function SkeletonCard() {
  return (
    <div className="glass-card p-6 space-y-4">
      <div className="skeleton h-48 rounded-xl" />
      <div className="skeleton h-6 w-3/4 rounded-lg" />
      <div className="skeleton h-4 w-full rounded-lg" />
      <div className="skeleton h-4 w-2/3 rounded-lg" />
      <div className="flex gap-2 mt-4">
        <div className="skeleton h-6 w-16 rounded-full" />
        <div className="skeleton h-6 w-20 rounded-full" />
        <div className="skeleton h-6 w-14 rounded-full" />
      </div>
    </div>
  );
}

export function SkeletonTestimonial() {
  return (
    <div className="glass-card p-8 space-y-4">
      <div className="flex items-center gap-4">
        <div className="skeleton w-16 h-16 rounded-full" />
        <div className="space-y-2">
          <div className="skeleton h-5 w-32 rounded-lg" />
          <div className="skeleton h-4 w-24 rounded-lg" />
        </div>
      </div>
      <div className="skeleton h-4 w-full rounded-lg" />
      <div className="skeleton h-4 w-full rounded-lg" />
      <div className="skeleton h-4 w-3/4 rounded-lg" />
    </div>
  );
}

export function SkeletonTeamCard() {
  return (
    <div className="glass-card p-6 text-center space-y-3">
      <div className="skeleton w-24 h-24 rounded-full mx-auto" />
      <div className="skeleton h-5 w-32 rounded-lg mx-auto" />
      <div className="skeleton h-4 w-24 rounded-lg mx-auto" />
    </div>
  );
}
