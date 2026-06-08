"use client";

import { useState, useEffect } from "react";
import { CatererShell } from "@/components/caterer/caterer-shell";
import { KPICards } from "@/components/caterer/kpi-cards";
import { ActionCards } from "@/components/caterer/action-cards";
import { ActivityFeed } from "@/components/caterer/activity-feed";
import { WeekPreview } from "@/components/caterer/week-preview";

export default function CatererDashboard() {
  const [isLoading, setIsLoading] = useState(true);

  // Simulate data loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <CatererShell>
      {/* Hero Greeting */}
      <div className="mb-6">
            <h1 className="text-xl lg:text-2xl font-semibold text-foreground">
              안녕하세요, 운영자님 <span className="inline-block">👋</span>
            </h1>
            <p className="text-muted-foreground mt-1">오늘 운영 현황입니다</p>
          </div>

          {/* Desktop: 2-column layout */}
          <div className="lg:grid lg:grid-cols-3 lg:gap-6">
            {/* Left Column - Main content */}
            <div className="lg:col-span-2 space-y-6">
              {/* KPI Cards */}
              <section>
                <h2 className="text-lg font-semibold text-foreground mb-4">오늘의 운영</h2>
                <KPICards
                  isLoading={isLoading}
                  lunchRegistered={true}
                  dinnerRegistered={false}
                  wasteKg={14.2}
                  wastePercent={12.4}
                  wasteTrend={-2.1}
                  activeVotes={2}
                  nextVoteLabel="다음 주 메뉴 투표"
                  nextVoteDeadline="3시간 후 마감"
                  avgRating={4.2}
                />
              </section>

              {/* Action Cards */}
              <section>
                <ActionCards />
              </section>

              {/* Week Preview - Bottom of left column */}
              <section>
                <WeekPreview />
              </section>
            </div>

            {/* Right Column - Activity Feed (Desktop sidebar, Mobile stacked below) */}
            <div className="mt-6 lg:mt-0">
              <ActivityFeed />
            </div>
          </div>
    </CatererShell>
  );
}
