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
  console.log('🚀 Initiating Search Engine Ping & IndexNow Notification...\n');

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

  // 3. Ping Google and Bing Sitemap endpoints
  const sitemapUrl = encodeURIComponent(`${BASE_URL}/sitemap.xml`);
  const sitemapEndpoints = [
    { name: 'Google Sitemap Ping', url: `https://www.google.com/ping?sitemap=${sitemapUrl}` },
    { name: 'Bing Sitemap Ping', url: `https://www.bing.com/ping?sitemap=${sitemapUrl}` },
  ];

  for (const endpoint of sitemapEndpoints) {
    try {
      console.log(`\n📡 Pinging ${endpoint.name}...`);
      const res = await fetch(endpoint.url);
      console.log(`ℹ️ ${endpoint.name} returned status: ${res.status}`);
    } catch (err) {
      console.warn(`⚠️ ${endpoint.name} request issue: ${err.message}`);
    }
  }

  console.log('\n✨ Search engine notification routine complete!');
  console.log('🔔 Pro-tip for instant Google Indexing:');
  console.log(`   1. In Google Search Console -> Sitemaps, submit:`);
  console.log(`      - ${BASE_URL}/sitemap.xml`);
  console.log(`      - ${BASE_URL}/feed.xml (RSS 2.0 feed gives Googlebot instant real-time delta notifications)`);
  console.log(`      - ${BASE_URL}/sitemap-images.xml`);
}

main();
