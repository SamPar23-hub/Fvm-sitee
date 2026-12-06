// Denine Jackson proposal, served at shotbyfvm.com/denine (any capitalisation).
// This Worker only owns the /denine paths on the main domain; the files live in ./public.
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const m = url.pathname.match(/^\/denine(\/.*)?$/i);
    if (!m) return Response.redirect("https://shotbyfvm.com/", 302);
    // Keep one address so the page's files resolve: /denine, /Denine and /DENINE/ all go to /denine/
    if (!m[1] || !url.pathname.startsWith("/denine/")) return Response.redirect("https://shotbyfvm.com/denine/" + (m[1] || "/").slice(1), 302);
    const res = await env.ASSETS.fetch(new Request(new URL(m[1], url.origin), req));
    const out = new Response(res.body, res);
    out.headers.set("x-robots-tag", "noindex, nofollow");
    return out;
  }
};
