import { appConfig } from "@/config/app.config";

// Arquivo pequeno com a versão publicada. O app compara com a versão que está rodando
// e recarrega sozinho quando o celular ficou com uma cópia antiga (aba aberta há dias).
export const dynamic = "force-static";

export function GET() {
  return Response.json({ version: appConfig.release.version });
}
