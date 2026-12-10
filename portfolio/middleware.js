// Everything except the gate page, its public assets, the film and the unlock API needs the access cookie.
export const config = { matcher: ['/((?!api/|pub/|film/|favicon).+)'] };

export default function middleware(request) {
  const { pathname } = new URL(request.url);
  if (pathname === '/' || pathname === '/index.html') return;
  const token = process.env.PORTFOLIO_TOKEN;
  const m = (request.headers.get('cookie') || '').match(/(?:^|;\s*)rp=([^;]+)/);
  if (token && m && m[1] === token) return;
  return new Response('Locked', { status: 401, headers: { 'cache-control': 'no-store' } });
}
