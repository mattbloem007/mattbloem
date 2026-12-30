// Same-origin country lookup for regional pricing.
//
// Runs as a Netlify Edge Function so the visitor's approximate country comes
// from Netlify's built-in geolocation (context.geo) at the edge. No IP address
// is stored or sent to a third-party geolocation API — this function returns
// only the two-letter country code and never sets a cookie.

const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "private, no-store, max-age=0",
  "x-content-type-options": "nosniff",
};

export default async function geo(request, context) {
  if (request.method !== "GET") {
    return new Response(JSON.stringify({ error: "method_not_allowed" }), {
      status: 405,
      headers: { ...JSON_HEADERS, allow: "GET" },
    });
  }

  const raw = context?.geo?.country?.code;
  const country = typeof raw === "string" && /^[a-z]{2}$/i.test(raw) ? raw.toUpperCase() : null;

  return new Response(JSON.stringify({ country }), { headers: JSON_HEADERS });
}

export const config = {
  path: "/api/geo",
};
