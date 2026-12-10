// Checks the access code on the server and sets a 30-day cookie. The code itself never reaches the browser.
export async function POST(request) {
  const pin = process.env.PORTFOLIO_PIN, token = process.env.PORTFOLIO_TOKEN;
  let given = '';
  try { given = String((await request.json()).pin || ''); } catch (e) {}
  if (!pin || !token || given !== pin) {
    await new Promise(r => setTimeout(r, 700));
    return new Response(JSON.stringify({ ok: false }), { status: 401, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
  }
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      'content-type': 'application/json',
      'cache-control': 'no-store',
      'set-cookie': `rp=${token}; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax`
    }
  });
}
