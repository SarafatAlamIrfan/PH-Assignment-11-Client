export default function CardSkeleton({ count = 3 }) {
  return Array.from({ length: count }).map((_, i) => (
    <div key={i} className="overflow-hidden rounded-box border border-mist bg-white">
      <div className="skeleton aspect-[16/10] rounded-none" />
      <div className="space-y-3 p-4">
        <div className="skeleton h-5 w-4/5" />
        <div className="skeleton h-4 w-1/3" />
        <div className="skeleton h-3 w-full" />
      </div>
    </div>
  ));
}
