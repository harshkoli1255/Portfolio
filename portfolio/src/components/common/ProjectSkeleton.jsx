import React from 'react';

export default function ProjectSkeletonGrid() {
  return (
    <div className="mt-8 space-y-8 animate-pulse" aria-label="Loading projects" role="status">
      {/* Featured Project Skeleton */}
      <div className="rounded-2xl bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[300px]">
        <div className="lg:col-span-6 bg-black/[0.06] dark:bg-white/[0.06] min-h-[220px] lg:min-h-full" />
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <div className="h-4 w-28 rounded-full bg-black/[0.08] dark:bg-white/[0.08]" />
            <div className="h-8 w-3/4 rounded-xl bg-black/[0.1] dark:bg-white/[0.1]" />
            <div className="space-y-2 pt-2">
              <div className="h-4 w-full rounded bg-black/[0.06] dark:bg-white/[0.06]" />
              <div className="h-4 w-5/6 rounded bg-black/[0.06] dark:bg-white/[0.06]" />
            </div>
          </div>
          <div className="flex items-center gap-2 pt-4">
            <div className="h-7 w-20 rounded-full bg-black/[0.08] dark:bg-white/[0.08]" />
            <div className="h-7 w-20 rounded-full bg-black/[0.08] dark:bg-white/[0.08]" />
            <div className="h-7 w-24 rounded-full bg-black/[0.08] dark:bg-white/[0.08]" />
          </div>
        </div>
      </div>

      {/* 2-column Grid Skeletons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[1, 2].map((i) => (
          <div
            key={i}
            className="rounded-2xl bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] overflow-hidden flex flex-col"
          >
            <div className="h-48 bg-black/[0.06] dark:bg-white/[0.06]" />
            <div className="p-6 space-y-4">
              <div className="h-4 w-24 rounded-full bg-black/[0.08] dark:bg-white/[0.08]" />
              <div className="h-6 w-2/3 rounded-lg bg-black/[0.1] dark:bg-white/[0.1]" />
              <div className="h-4 w-full rounded bg-black/[0.06] dark:bg-white/[0.06]" />
              <div className="flex gap-2 pt-2">
                <div className="h-6 w-16 rounded-full bg-black/[0.08] dark:bg-white/[0.08]" />
                <div className="h-6 w-16 rounded-full bg-black/[0.08] dark:bg-white/[0.08]" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
