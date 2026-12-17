import { createRoot } from "react-dom/client";
import HomePage from "@/app/page";
import LessonScreenModule from "./lesson-screen";
import OnboardingPage from "@/app/onboarding/page";
import ProfilePage from "@/app/perfil/page";
import ReviewPage from "@/app/revisar/page";
import PracticePage from "@/app/revisar/praticar/page";
import { Providers } from "@/components/providers/Providers";
import { MemoryRouter, useNav } from "./router";

function Routes() {
  const path = useNav().path.split("?")[0];
  if (path.startsWith("/onboarding")) return <OnboardingPage />;
  if (path.startsWith("/licao/")) {
    const id = path.split("/")[2];
    return <LessonScreenModule key={id} id={id} />;
  }
  if (path.startsWith("/revisar/praticar")) return <PracticePage />;
  if (path.startsWith("/revisar")) return <ReviewPage />;
  if (path.startsWith("/perfil")) return <ProfilePage />;
  return <HomePage />;
}

createRoot(document.getElementById("root")!).render(
  <MemoryRouter initial="/">
    <Providers>
      <div className="relative mx-auto min-h-dvh w-full max-w-[430px] bg-bg shadow-[0_0_0_1px_rgb(226_232_240),0_30px_80px_rgb(15_23_42/0.12)]">
        <Routes />
      </div>
    </Providers>
  </MemoryRouter>,
);
