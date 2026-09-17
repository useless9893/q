import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/lib/constants";

const INDEXNOW_KEY = "c61e89df0b624f2f9f1f0e478546b402";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const urls: string[] = Array.isArray(body.urls) && body.urls.length > 0
      ? body.urls
      : [SITE_CONFIG.url];

    const payload = {
      host: "www.questionbodh.com",
      key: INDEXNOW_KEY,
      keyLocation: `${SITE_CONFIG.url}/${INDEXNOW_KEY}.txt`,
      urlList: urls,
    };

    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload),
    });

    return NextResponse.json({
      success: res.ok,
      status: res.status,
      submittedUrls: urls.length,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "IndexNow submission failed", details: String(error) },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    endpoint: "IndexNow Ping Service",
    keyLocation: `${SITE_CONFIG.url}/${INDEXNOW_KEY}.txt`,
    status: "active",
  });
}
