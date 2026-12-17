"use client";

import { DailyGoalCard } from "@/components/home/DailyGoalCard";
import { AppFooter } from "@/components/layout/AppFooter";
import { BottomNav } from "@/components/layout/BottomNav";
import { RequireOnboarding } from "@/components/layout/RequireOnboarding";
import { TopBar } from "@/components/layout/TopBar";
import { TrackMap } from "@/components/map/TrackMap";

export default function HomePage() {
  return (
    <RequireOnboarding>
      <TopBar />
      <main className="pb-32">
        <DailyGoalCard />
        <div className="mt-6">
          <TrackMap />
        </div>
        <AppFooter className="mt-10" />
      </main>
      <BottomNav />
    </RequireOnboarding>
  );
}
