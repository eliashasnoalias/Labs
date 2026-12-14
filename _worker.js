/* PRIOVEX | LABS — Edge Worker (v0.08): IP Language Sensing + Static Asset Delivery */
const COUNTRY_TO_LANG = {
  TH: "th", JP: "ja", KR: "ko",
  CN: "zh", TW: "zh", HK: "zh", SG: "en",
  ID: "id", MY: "en",
  ES: "es", MX: "es", AR: "es", CO: "es", CL: "es", PE: "es",
  FR: "fr", BE: "fr", CH: "de", DE: "de", AT: "de",
  BR: "pt", PT: "pt"
};

function detectLangFromRequest(request) {
  const cfCountry = String((request.cf && request.cf.country) || request.headers.get("CF-IPCountry") || "").toUpperCase();
  const acceptLang = String(request.headers.get("Accept-Language") || "").toLowerCase();
  const supported = ["en", "th", "es", "ja", "ko", "fr", "de", "pt", "zh", "id"];

  // 1. Prefer explicit Accept-Language primary code if supported and non-English
  const primary = acceptLang.split(",")[0].trim().slice(0, 2);
  if (supported.includes(primary) && primary !== "en") {
    return { lang: primary, country: cfCountry || "XX", source: "accept-language" };
  }
  // 2. Fallback to Cloudflare Edge IP country mapping
  if (cfCountry && COUNTRY_TO_LANG[cfCountry]) {
    return { lang: COUNTRY_TO_LANG[cfCountry], country: cfCountry, source: "cf-ip-geo" };
  }
  return { lang: supported.includes(primary) ? primary : "en", country: cfCountry || "XX", source: "default" };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/geo-ip" || url.pathname === "/api/locale") {
      const geo = detectLangFromRequest(request);
      return new Response(JSON.stringify({ ok: true, version: "0.08", ...geo }), {
        status: 200,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "private, no-store, max-age=0",
          "X-Content-Type-Options": "nosniff"
        }
      });
    }
    if (env && env.ASSETS && typeof env.ASSETS.fetch === "function") {
      return env.ASSETS.fetch(request);
    }
    return new Response("Not Found", { status: 404 });
  }
};
