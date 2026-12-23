import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import { appConfig } from "@/config/app.config";
import { Providers } from "@/components/providers/Providers";
import { INSTALL_CAPTURE_SCRIPT, transferImportScript } from "@/lib/install";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-nunito",
  display: "swap",
});

const description = "Microlições gamificadas para vender com lucro no Mercado Livre, Shopee e TikTok Shop.";

export const metadata: Metadata = {
  metadataBase: new URL(appConfig.url),
  title: `${appConfig.name} · ${appConfig.tagline}`,
  description,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: appConfig.name,
    title: `${appConfig.name} · ${appConfig.tagline}`,
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${appConfig.name}: aprenda a vender online` }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
  applicationName: appConfig.name,
  appleWebApp: { capable: true, title: appConfig.name, statusBarStyle: "default" },
  icons: {
    icon: [{ url: "/icons/favicon-64.png", sizes: "64x64", type: "image/png" }],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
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
      <head>
        {/* Antes do React: guarda o convite de instalação do Chrome e traz o progresso pro app instalado no iPhone */}
        <script dangerouslySetInnerHTML={{ __html: INSTALL_CAPTURE_SCRIPT + transferImportScript(`${appConfig.track.id}:progress:v1`) }} />
      </head>
      <body className="app-backdrop">
        <Providers>
          <div className="relative mx-auto min-h-dvh w-full max-w-[var(--vp-center)] bg-bg shadow-[0_0_0_1px_rgb(226_232_240),0_30px_80px_rgb(15_23_42/0.12)]">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
