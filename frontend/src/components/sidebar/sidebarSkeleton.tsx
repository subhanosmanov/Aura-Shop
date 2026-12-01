export function SidebarSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="space-y-1.5" role="status" aria-label="Kateqoriyalar yüklənir">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="h-[40px] px-3.5 py-2.5 rounded-lg bg-gray-100 flex items-center justify-between animate-pulse"
        >
          <span className="h-3.5 w-28 rounded bg-gray-200" />
          <span className="h-3 w-3 rounded bg-gray-200" />
        </div>
      ))}
    </div>
  );
}