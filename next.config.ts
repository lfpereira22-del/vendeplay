import type { NextConfig } from "next";

/**
 * Cabeçalhos de segurança em todas as páginas.
 * - Ninguém pode mostrar o VendePlay dentro de outro site (cópia disfarçada e clique falso).
 * - O navegador não "adivinha" tipo de arquivo, não manda o endereço completo para outros
 *   sites e não libera câmera, microfone nem localização.
 * - noai/noimageai: pedido para robôs de IA não usarem o conteúdo (quem respeita, respeita).
 */
const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-Robots-Tag", value: "noai, noimageai" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Painel: nunca nos buscadores
      { source: "/painel", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noai, noimageai" }] },
    ];
  },
};

export default nextConfig;
