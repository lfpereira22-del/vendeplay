import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import { appConfig } from "@/config/app.config";
import { Providers } from "@/components/providers/Providers";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${appConfig.name} · ${appConfig.tagline}`,
  description: "Microlições gamificadas para vender com lucro no Mercado Livre, Shopee e TikTok Shop.",
  applicationName: appConfig.name,
  appleWebApp: { capable: true, title: appConfig.name, statusBarStyle: "default" },
  icons: {
    icon: [{ url: "/icons/icon.svg", type: "image/svg+xml" }],
    apple: "/icons/icon-192.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: appConfig.theme.bg,
};

/** Converte o tema do config em CSS variables (--vp-primary-dark etc). */
const themeVars = Object.fromEntries(
  Object.entries(appConfig.theme).map(([k, v]) => [`--vp-${k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}`, v]),
) as React.CSSProperties;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={nunito.variable} style={themeVars}>
      <body className="app-backdrop">
        <Providers>
          <div className="relative mx-auto min-h-dvh w-full max-w-[430px] bg-bg shadow-[0_0_0_1px_rgb(226_232_240),0_30px_80px_rgb(15_23_42/0.12)]">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
