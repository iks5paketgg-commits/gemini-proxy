export const config = { runtime: 'edge' };

export default async function handler(req) {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    });
  }

  const url = new URL(req.url);
  const key = url.searchParams.get('key') || '';
  const host = 'generativelanguage' + '.googleapis.com';
  const path = '/v1beta/models/gemini-2.5-flash:generateContent?key=';
  const targetUrl = 'https://' + host + path + key;

  const resp = await fetch(targetUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: req.body,
  });

  const newResp = new Response(resp.body, resp);
  newResp.headers.set('Access-Control-Allow-Origin', '*');
  return newResp;
}
