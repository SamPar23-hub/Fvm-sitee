// Donald Zappia proposal, served at shotbyfvm.com/don (any capitalisation; /donald also lands here).
// This Worker only owns the /don paths on the main domain; the files live in ./public.
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const m = url.pathname.match(/^\/don(?:ald)?(\/.*)?$/i);
    if (!m) return Response.redirect("https://shotbyfvm.com/", 302);
    // Keep one address so the page's files resolve: /don, /Don, /donald all go to /don/
    if (!m[1] || !url.pathname.startsWith("/don/")) return Response.redirect("https://shotbyfvm.com/don/" + (m[1] || "/").slice(1), 302);
    const res = await env.ASSETS.fetch(new Request(new URL(m[1], url.origin), req));
    const out = new Response(res.body, res);
    out.headers.set("x-robots-tag", "noindex, nofollow");
    return out;
  }
};
