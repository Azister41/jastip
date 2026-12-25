// Cloudflare Worker: membuka link pendek Google Maps dan mengembalikan URL aslinya
export default {
  async fetch(req) {
    const balas = (data, status = 200) => Response.json(data, { status, headers: { 'Access-Control-Allow-Origin': '*' } });
    try {
      let u = new URL(new URL(req.url).searchParams.get('url'));
      if (u.protocol !== 'https:' || !['maps.app.goo.gl', 'goo.gl'].includes(u.hostname)) return balas({ url: '' }, 400);
      for (let i = 0; i < 5; i++) {
        const r = await fetch(u, { redirect: 'manual' });
        const lokasi = r.headers.get('location');
        if (!lokasi) break;
        u = new URL(lokasi, u);
        if (u.hostname === 'consent.google.com') u = new URL(u.searchParams.get('continue'));
        if (!/(^|\.)(google\.[a-z.]+|goo\.gl)$/.test(u.hostname)) return balas({ url: '' }, 400);
      }
      return balas({ url: u.href });
    } catch {
      return balas({ url: '' }, 400);
    }
  }
};
