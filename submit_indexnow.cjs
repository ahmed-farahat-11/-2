const fs = require('fs');
const path = require('path');

const HOST = 'medestra.me';
const INDEXNOW_KEY = 'a2b3a9c5998e468d9b606a5fe6a2df04';
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/IndexNow';

async function main() {
  const sitemapPath = path.join(__dirname, 'public', 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) {
    console.error('public/sitemap.xml not found. Run build first.');
    process.exit(1);
  }

  const xml = fs.readFileSync(sitemapPath, 'utf8');
  const urls = Array.from(
    new Set(
      [...xml.matchAll(/<loc>(https:\/\/medestra\.me[^<]+)<\/loc>/g)].map((m) => m[1].trim())
    )
  );

  if (urls.length === 0) {
    console.error('No URLs found in public/sitemap.xml');
    process.exit(1);
  }

  // Verify live key file is reachable before submitting (avoids 403 key-not-found)
  const keyCheck = await fetch(KEY_LOCATION, { method: 'GET' });
  const keyBody = (await keyCheck.text()).trim();
  if (!keyCheck.ok || keyBody !== INDEXNOW_KEY) {
    console.error(`Key verification failed at ${KEY_LOCATION} (status=${keyCheck.status}, body=${JSON.stringify(keyBody)})`);
    process.exit(1);
  }

  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  };

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  console.log(`IndexNow response: HTTP ${res.status} ${res.statusText} (${urls.length} URLs submitted)`);
  if (text) console.log(text);

  if (!res.ok) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('IndexNow submission failed:', err);
  process.exit(1);
});
