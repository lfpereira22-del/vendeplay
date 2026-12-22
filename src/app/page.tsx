"use client";

import { DailyGoalCard } from "@/components/home/DailyGoalCard";
import { NewsHomeCard } from "@/components/home/NewsHomeCard";
import { MentorGreeting } from "@/components/mentor/MentorGreeting";
import { ProCard } from "@/components/home/ProCard";
import { ReviewCard } from "@/components/home/ReviewCard";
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
        <MentorGreeting />
        <DailyGoalCard />
        <ReviewCard />
        <NewsHomeCard />
        <ProCard />
        <div className="mt-6">
          <TrackMap />
        </div>
        <AppFooter className="mt-10" />
      </main>
      <BottomNav />
    </RequireOnboarding>
  );
}
