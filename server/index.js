const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
app.use(cors());

const PORT = process.env.PORT || 5175;

// Simple in-memory cache
const cache = new Map();
const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

function setCache(key, value) {
  cache.set(key, { value, expiresAt: Date.now() + CACHE_TTL_MS });
}

function getCache(key) {
  const entry = cache.get(key);
  if (!entry) return undefined;
  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return undefined;
  }
  return entry.value;
}

// Map our model ids to Apple marketing slugs
const MODEL_SLUGS = {
  'iphone-17-pro-max': 'iphone-17-pro',
  'iphone-17-pro': 'iphone-17-pro',
  'iphone-17-plus': 'iphone-17',
  'iphone-17': 'iphone-17',
  'iphone-16-pro-max': 'iphone-16-pro',
  'iphone-16-pro': 'iphone-16-pro',
  'iphone-16-plus': 'iphone-16',
  'iphone-16': 'iphone-16',
  'iphone-15-pro-max': 'iphone-15-pro',
  'iphone-15-pro': 'iphone-15-pro',
  'iphone-15-plus': 'iphone-15',
  'iphone-15': 'iphone-15',
  'iphone-14-pro-max': 'iphone-14-pro',
  'iphone-14-pro': 'iphone-14-pro',
  'iphone-14-plus': 'iphone-14',
  'iphone-14': 'iphone-14'
};

// Region to Apple site prefix
const REGION_PREFIX = {
  US: 'https://www.apple.com/us',
  IN: 'https://www.apple.com/in'
};

function parseJSONLDOffers(html) {
  try {
    const scripts = html.match(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi) || [];
    for (const tag of scripts) {
      const m = tag.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
      if (!m) continue;
      const jsonText = m[1].trim();
      try {
        const data = JSON.parse(jsonText);
        const objs = Array.isArray(data) ? data : [data];
        for (const obj of objs) {
          if (obj['@type'] === 'Product' && obj.offers) {
            const offer = Array.isArray(obj.offers) ? obj.offers[0] : obj.offers;
            if (offer && offer.price && offer.priceCurrency) {
              return {
                price: Number(offer.price),
                currency: offer.priceCurrency
              };
            }
          }
        }
      } catch (_) {
        // ignore bad script blocks
      }
    }
  } catch (e) {
    // ignore
  }
  return null;
}

async function fetchAppleMarketingPrice(modelId, region) {
  const slug = MODEL_SLUGS[modelId];
  const base = REGION_PREFIX[region];
  if (!slug || !base) return null;
  const url = `${base}/${slug}/`;
  const resp = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; PricePulseBot/1.0)'
    }
  });
  if (!resp.ok) return null;
  const html = await resp.text();
  const offer = parseJSONLDOffers(html);
  if (offer) return { ...offer, sourceUrl: url };
  // Fallback: try to extract "From $999" style text
  const fromMatch = html.match(/From\s*([$€£₹])\s*([0-9,\.]+)/i);
  if (fromMatch) {
    const symbol = fromMatch[1];
    const amount = Number(fromMatch[2].replace(/,/g, ''));
    const currency = symbol === '$' ? 'USD' : symbol === '₹' ? 'INR' : symbol === '£' ? 'GBP' : symbol === '€' ? 'EUR' : 'USD';
    return { price: amount, currency, sourceUrl: url };
  }
  return null;
}

app.get('/api/prices', async (req, res) => {
  try {
    const modelId = String(req.query.modelId || '').trim();
    const regions = String(req.query.regions || 'US,IN').split(',').map(r => r.trim().toUpperCase());
    if (!modelId) {
      return res.status(400).json({ error: 'modelId is required' });
    }
    const cacheKey = `${modelId}|${regions.join(',')}`;
    const cached = getCache(cacheKey);
    if (cached) {
      return res.json({ cached: true, data: cached });
    }

    const results = {};
    for (const region of regions) {
      try {
        const r = await fetchAppleMarketingPrice(modelId, region);
        if (r) results[region] = r;
      } catch (_) {
        // continue
      }
    }

    setCache(cacheKey, results);
    res.json({ cached: false, data: results });
  } catch (e) {
    res.status(500).json({ error: 'Internal error' });
  }
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Price API listening on http://localhost:${PORT}`);
});

