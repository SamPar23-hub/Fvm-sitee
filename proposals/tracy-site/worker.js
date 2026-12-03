// Tracy Gibas proposal, served at shotbyfvm.com/tracy (any capitalisation).
// This Worker only owns the /tracy paths on the main domain; the files live in ./public.
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const m = url.pathname.match(/^\/tracy(\/.*)?$/i);
    if (!m) return Response.redirect("https://shotbyfvm.com/", 302);
    // Keep one address so the page's files resolve: /tracy, /Tracy and /TRACY/ all go to /tracy/
    if (!m[1] || !url.pathname.startsWith("/tracy/")) return Response.redirect("https://shotbyfvm.com/tracy/" + (m[1] || "/").slice(1), 302);
    const res = await env.ASSETS.fetch(new Request(new URL(m[1], url.origin), req));
    const out = new Response(res.body, res);
    out.headers.set("x-robots-tag", "noindex, nofollow");
    return out;
  }
};
