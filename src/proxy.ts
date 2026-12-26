import { NextResponse, type NextRequest } from "next/server";
import { BLOCKED_UA } from "@/lib/blocked-bots";

/**
 * Barra no servidor os robôs de IA e os programas de copiar site que se identificam.
 * (Quem esconde a identidade não é barrado aqui: para isso, a proteção contra robôs da Vercel.)
 */
export function proxy(request: NextRequest) {
  const ua = request.headers.get("user-agent") ?? "";
  if (BLOCKED_UA.test(ua) && request.nextUrl.pathname !== "/robots.txt") {
    return new NextResponse("Acesso automatizado não permitido. Conteúdo protegido · VendePlay.", {
      status: 403,
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
    });
  }
  return NextResponse.next();
}

export const config = {
  // Não roda nos arquivos do próprio app (JS, CSS, imagens, ícones)
  matcher: ["/((?!_next/static|_next/image|images/|icons/|favicon|.*\\.(?:webp|png|jpg|jpeg|svg|ico|mp3|woff2?)$).*)"],
};
