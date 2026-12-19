import type { MetadataRoute } from "next";
import { appConfig } from "@/config/app.config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${appConfig.name} · ${appConfig.tagline}`,
    short_name: appConfig.name,
    description: "Microlições gamificadas de e-commerce e vendas online.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: appConfig.theme.bg,
    theme_color: appConfig.theme.primary,
    lang: "pt-BR",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
