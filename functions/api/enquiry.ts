// Cloudflare Pages Function: browser -> here -> Desk (secret stays server-side).
type Ctx = { request: Request; env: Record<string, string | undefined> };
export async function onRequestPost(context: Ctx) {
  const { request, env } = context;
  const origin = request.headers.get('origin') || '';
  const host = new URL(request.url).host;
  if (origin && new URL(origin).host !== host) return Response.json({ ok: false }, { status: 403 });
  let body: Record<string, unknown>;
  try { const text = await request.text(); if (text.length > 8192) throw 0; body = JSON.parse(text); }
  catch { return Response.json({ ok: false, error: 'Invalid enquiry.' }, { status: 400 }); }
  if (body.website_url) return Response.json({ ok: true, saved: false }); // honeypot
  if (!env.DESK_ENQUIRY_SECRET) return Response.json({ ok: false, error: 'Use WhatsApp.' }, { status: 503 });
  try {
    // Pages.dev host, not desk.vooolabs.in: a Pages Function fetching another
    // Pages custom domain in the same Cloudflare zone fails with 502.
    const r = await fetch('https://vooolabs-desk-billing-softwer.pages.dev/api/enquiry-intake', {
      method: 'POST', signal: AbortSignal.timeout(6000),
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${env.DESK_ENQUIRY_SECRET}`,
        'x-forwarded-for': request.headers.get('cf-connecting-ip') || '' },
      body: JSON.stringify(body) });
    const data = await r.json().catch(() => ({ ok: false }));
    return Response.json(data, { status: r.status });
  } catch { return Response.json({ ok: false, error: 'Use WhatsApp.' }, { status: 502 }); }
}
