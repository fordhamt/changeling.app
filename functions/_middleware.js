const AASA = {"applinks":{"details":[{"appIDs":["6H84MW6HH2.game.graftborn.app"],"components":[{"/":"/d/*","comment":"Open shared Graftborn duel challenge in app"},{"/":"/graftborn/d/*","comment":"Open shared Graftborn duel challenge in app"},{"/":"/live/*","comment":"Open Graftborn live mode deep link"}]}]}};
const GRAFTBORN_REALM = "https://dwetgjb2yajhn.cloudfront.net";

export async function onRequest(context) {
  const { pathname } = new URL(context.request.url);
  if (pathname === "/.well-known/apple-app-site-association") {
    return new Response(JSON.stringify(AASA), {
      headers: { "content-type": "application/json", "cache-control": "public, max-age=3600" }
    });
  }
  if (pathname.startsWith("/d/") || pathname.startsWith("/graftborn/d/")) {
    const rest = pathname.startsWith("/d/") ? pathname.slice(3) : pathname.slice("/graftborn/d/".length);
    const upstream = await fetch(GRAFTBORN_REALM + "/d/" + rest, {
      method: context.request.method === "HEAD" ? "HEAD" : "GET"
    });
    const headers = new Headers(upstream.headers);
    headers.set("cache-control", rest.endsWith(".png") ? "public, max-age=86400" : "public, max-age=300");
    return new Response(upstream.body, { status: upstream.status, headers });
  }
  return context.next();
}
