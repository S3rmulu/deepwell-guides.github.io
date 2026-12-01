/**
 * Cloudflare Worker CORS Proxy for Goonmetrics `/api/price_data/`.
 *
 * Deploy free on Cloudflare Workers (100,000 req/day free tier):
 * 1. Go to https://dash.cloudflare.com -> Workers & Pages -> Create Worker.
 * 2. Paste this file and click Deploy.
 * 3. Copy the worker URL (e.g. https://goonmetrics-proxy.<your-subdomain>.workers.dev)
 *    and paste it in DeepwellGuides -> Calculadora de Minerales -> Configurar Goonmetrics
 *    (or set VITE_GOONMETRICS_PROXY_URL in your build environment).
 */

const UPSTREAM_URL = 'https://goonmetrics.apps.goonswarm.org/api/price_data/';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
};

export default {
  async fetch(request) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    if (request.method !== 'GET') {
      return new Response('Method Not Allowed', { status: 405, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);
    const stationId = url.searchParams.get('station_id')?.trim();
    const typeId = url.searchParams.get('type_id')?.trim();

    if (!stationId || !/^\d{6,20}$/.test(stationId)) {
      return new Response('Invalid or missing station_id', { status: 400, headers: CORS_HEADERS });
    }

    if (!typeId || !/^\d+(,\d+){0,49}$/.test(typeId)) {
      return new Response('Invalid or missing type_id (1-50 numeric IDs)', {
        status: 400,
        headers: CORS_HEADERS,
      });
    }

    const upstream = `${UPSTREAM_URL}?station_id=${encodeURIComponent(stationId)}&type_id=${encodeURIComponent(typeId)}`;

    const upstreamRes = await fetch(upstream, {
      headers: {
        'User-Agent': 'DeepwellGuides-MineralCalculator/1.0',
        Accept: 'application/xml, text/xml, application/json',
      },
      cf: {
        cacheTtl: 300,
        cacheEverything: true,
      },
    });

    const body = await upstreamRes.text();
    const contentType = upstreamRes.headers.get('content-type') || 'application/xml; charset=utf-8';

    return new Response(body, {
      status: upstreamRes.status,
      headers: {
        ...CORS_HEADERS,
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=300',
      },
    });
  },
};
