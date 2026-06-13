'use client';

export function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm animate-pulse">
      <div className="relative h-48 w-full bg-gray-100" />
      <div className="p-6">
        <div className="mb-4 h-4 w-24 rounded bg-gray-200" />
        <div className="h-6 w-3/4 rounded bg-gray-200 mt-4" />
        <div className="mt-3 h-4 w-full rounded bg-gray-100" />
      </div>
    </div>
  );
}
