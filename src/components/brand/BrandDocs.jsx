const ENDPOINT = 'https://style-me-your-ai-fashion-companio-2945c724.base44.app/functions/brandApi';

const EXAMPLES = [
  {
    title: 'Lister les articles',
    code: `curl -X POST ${ENDPOINT} \\
  -H "x-api-key: sm_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{"action":"products","limit":20}'`,
  },
  {
    title: 'Lancer un essayage',
    code: `curl -X POST ${ENDPOINT} \\
  -H "x-api-key: sm_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{"action":"tryon","productId":"123456","personImage":"https://.../client.jpg"}'`,
  },
  {
    title: 'Relire un résultat',
    code: `curl -X POST ${ENDPOINT} \\
  -H "x-api-key: sm_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{"action":"status","jobId":"..."}'`,
  },
];

export default function BrandDocs() {
  return (
    <div className="space-y-4">
      <div className="surface space-y-2.5 p-5 text-sm leading-relaxed text-muted-foreground">
        <p>Appelez l'API <b className="text-foreground">depuis le serveur de votre site</b> (jamais depuis le navigateur) avec l'en-tête <code className="rounded bg-white/[0.08] px-1.5 py-0.5 text-[12px] text-foreground">x-api-key</code>. Toutes les requêtes sont en POST JSON.</p>
        <p><code className="rounded bg-white/[0.08] px-1.5 py-0.5 text-[12px] text-foreground">personImage</code> : URL https ou image base64 au format <code className="rounded bg-white/[0.08] px-1.5 py-0.5 text-[12px] text-foreground">data:image/jpeg;base64,...</code> (6 Mo max).</p>
        <p>L'essayage est généré dans la requête (comptez 20 à 60 secondes) et renvoie <code className="rounded bg-white/[0.08] px-1.5 py-0.5 text-[12px] text-foreground">resultUrl</code> (lien temporaire) et les informations d'achat de l'article (<code className="rounded bg-white/[0.08] px-1.5 py-0.5 text-[12px] text-foreground">purchase_url</code>, <code className="rounded bg-white/[0.08] px-1.5 py-0.5 text-[12px] text-foreground">price</code>, <code className="rounded bg-white/[0.08] px-1.5 py-0.5 text-[12px] text-foreground">available</code>). Erreurs : 401 clé invalide, 404 article inconnu, 409 indisponible, 429 quota atteint.</p>
      </div>
      {EXAMPLES.map((e) => (
        <div key={e.title} className="surface p-5">
          <p className="mb-2.5 font-display text-[15px] font-semibold text-foreground">{e.title}</p>
          <pre className="overflow-x-auto rounded-xl border border-white/[0.08] bg-black/40 p-3.5 text-xs leading-relaxed text-[#d6cdea] whitespace-pre-wrap break-all">{e.code}</pre>
        </div>
      ))}
    </div>
  );
}