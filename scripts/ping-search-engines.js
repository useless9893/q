import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const HOST = 'questionbodh.com';
const BASE_URL = `https://${HOST}`;
const KEY = 'c61e89df0b624f2f9f1f0e478546b402';
const KEY_LOCATION = `${BASE_URL}/${KEY}.txt`;

async function main() {
  console.log('🚀 Initiating Search Engine Ping, WebSub & IndexNow Notification...\n');

  // 1. Collect all static and dynamic URLs
  const postsDir = path.join(__dirname, '..', 'content', 'posts');
  const postFiles = fs.readdirSync(postsDir).filter((file) => file.endsWith('.md'));

  const staticUrls = [
    `${BASE_URL}/`,
    `${BASE_URL}/about`,
    `${BASE_URL}/contact`,
    `${BASE_URL}/privacy-policy`,
    `${BASE_URL}/terms-of-service`,
    `${BASE_URL}/disclaimer`,
  ];

  const postUrls = postFiles.map((file) => {
    const slug = file.replace(/\.md$/, '');
    return `${BASE_URL}/blog/${slug}`;
  });

  const allUrls = [...staticUrls, ...postUrls];
  console.log(`📋 Found ${allUrls.length} total URLs to submit (${postUrls.length} articles).`);

  // 2. Submit to IndexNow API (Bing, Yandex, Seznam, Naver)
  const indexNowPayload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: allUrls,
  };

  try {
    console.log('\n📡 Submitting to IndexNow (api.indexnow.org)...');
    const response = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
      body: JSON.stringify(indexNowPayload),
    });

    if (response.status === 200 || response.status === 202) {
      console.log(`✅ IndexNow Submission Successful (Status: ${response.status})!`);
    } else {
      console.warn(`⚠️ IndexNow responded with status: ${response.status} ${response.statusText}`);
      const text = await response.text();
      console.log('Response body:', text);
    }
  } catch (err) {
    console.error('❌ IndexNow Submission failed:', err.message);
  }

  // 3. Ping Google's WebSub (PubSubHubbub) hubs for instant real-time crawl dispatch
  const feeds = [`${BASE_URL}/feed.xml`, `${BASE_URL}/atom.xml`];
  const hubs = ['https://pubsubhubbub.appspot.com/', 'https://pubsubhubbub.superfeedr.com/'];

  console.log('\n⚡ Notifying Google WebSub Hubs for instant feed crawling...');
  for (const hub of hubs) {
    for (const feedUrl of feeds) {
      try {
        const hubRes = await fetch(hub, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({
            'hub.mode': 'publish',
            'hub.url': feedUrl,
          }).toString(),
        });
        console.log(`✅ WebSub Hub (${new URL(hub).hostname}) pinged for ${path.basename(feedUrl)} (Status: ${hubRes.status})`);
      } catch (err) {
        console.warn(`⚠️ WebSub Hub ping error for ${hub}:`, err.message);
      }
    }
  }

  console.log('\n✨ Search engine notification routine complete!');
  console.log('🔔 Instructions for Google Search Console (Instant Googlebot Indexing):');
  console.log(`   1. Open Google Search Console -> Sitemaps tab`);
  console.log(`   2. Submit the following XML endpoints:`);
  console.log(`      - sitemap.xml       (Complete site structure)`);
  console.log(`      - feed.xml          (Googlebot RSS 2.0 delta-feed)`);
  console.log(`      - atom.xml          (Googlebot Atom 1.0 delta-feed)`);
  console.log(`      - sitemap-images.xml (High-res images & diagrams)`);
}

main();
