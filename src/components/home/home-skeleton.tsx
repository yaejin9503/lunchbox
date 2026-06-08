"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";

export function HomeSkeleton() {
  return (
    <div className="min-h-screen bg-background">
      {/* Top bar skeleton */}
      <header className="sticky top-0 z-50 flex items-center justify-between bg-background px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2">
          <Skeleton className="h-6 w-6 rounded" />
          <Skeleton className="h-5 w-20" />
        </div>
        <div className="flex items-center gap-3">
          <Skeleton className="h-9 w-9 rounded-full" />
          <Skeleton className="h-8 w-8 rounded-full" />
        </div>
      </header>

      {/* Greeting skeleton */}
      <div className="px-4 py-4">
        <Skeleton className="h-7 w-48 mb-2" />
        <Skeleton className="h-4 w-32" />
      </div>

      {/* Cards skeleton */}
      <div className="px-4 space-y-4">
        {/* Meal card */}
        <Card className="rounded-2xl border border-border">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Skeleton className="h-16 w-16 rounded-xl flex-shrink-0" />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <Skeleton className="h-5 w-24" />
                  <Skeleton className="h-7 w-24 rounded-full" />
                </div>
                <div className="space-y-1.5">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-16" />
                </div>
              </div>
            </div>
            <Skeleton className="h-4 w-16 mt-3" />
          </CardContent>
        </Card>

        {/* Vote card */}
        <Card className="rounded-2xl border border-primary/30 bg-primary/5">
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <Skeleton className="h-5 w-28" />
              <Skeleton className="h-5 w-20 rounded-full" />
            </div>
            <Skeleton className="h-4 w-40 mb-4" />
            <div className="space-y-3">
              {[1, 2].map((i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-4 w-8" />
                  </div>
                  <Skeleton className="h-2 w-full rounded-full" />
                </div>
              ))}
            </div>
            <Skeleton className="h-3 w-20 mt-3 mb-4" />
            <Skeleton className="h-10 w-full rounded-md" />
          </CardContent>
        </Card>

        {/* Rating card */}
        <Card className="rounded-2xl border border-border">
          <CardContent className="p-4">
            <Skeleton className="h-5 w-32 mb-3" />
            <div className="flex items-center justify-center gap-2 mb-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-8 w-8 rounded" />
              ))}
            </div>
            <Skeleton className="h-10 w-full rounded-md" />
          </CardContent>
        </Card>
      </div>

      {/* Posts section skeleton */}
      <section className="px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="h-4 w-16" />
        </div>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border"
            >
              <Skeleton className="h-9 w-9 rounded-full flex-shrink-0" />
              <div className="flex-1">
                <Skeleton className="h-4 w-full max-w-48 mb-1" />
                <Skeleton className="h-3 w-16" />
              </div>
              <Skeleton className="h-4 w-8" />
            </div>
          ))}
        </div>
      </section>

      {/* Bottom tabs skeleton */}
      <nav className="sticky bottom-0 z-50 bg-card border-t border-border">
        <div className="flex items-center justify-around px-2 py-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex flex-col items-center gap-0.5 px-3 py-1.5">
              <Skeleton className="h-5 w-5 rounded" />
              <Skeleton className="h-2.5 w-8" />
            </div>
          ))}
        </div>
      </nav>
    </div>
  );
}
