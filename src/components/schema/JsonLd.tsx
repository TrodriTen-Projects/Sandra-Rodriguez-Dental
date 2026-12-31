/**
 * Inyecta un bloque de datos estructurados (JSON-LD) en el HTML.
 *
 * Se renderiza como <script> plano (no next/script), por lo que queda dentro
 * del HTML estático del export —legible por Google y por crawlers de IA que no
 * ejecutan JavaScript (GPTBot, PerplexityBot, etc.)—. Sirve tanto en Server
 * como en Client Components.
 */
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
