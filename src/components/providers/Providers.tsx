"use client";

import { useEffect } from "react";
import { PaywallProvider } from "@/components/paywall/PaywallProvider";
import { ProgressProvider } from "./ProgressProvider";

function ServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => undefined);
  }, []);
  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ProgressProvider>
      <PaywallProvider>
        <ServiceWorker />
        {children}
      </PaywallProvider>
    </ProgressProvider>
  );
}
