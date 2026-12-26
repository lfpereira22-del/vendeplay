"use client";

import { DailyGoalCard } from "@/components/home/DailyGoalCard";
import { MissionHomeCard } from "@/components/home/MissionHomeCard";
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
        <MissionHomeCard />
        {/* No computador a novidade e o Pro ficam no painel da direita */}
        <div className="lg:hidden">
          <NewsHomeCard />
          <ProCard />
        </div>
        <div className="mt-6">
          <TrackMap />
        </div>
        <AppFooter className="mt-10" />
      </main>
      <BottomNav />
    </RequireOnboarding>
  );
}
