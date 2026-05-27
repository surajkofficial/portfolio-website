import { NextResponse } from "next/server";
import { getIndexableUrls } from "@/lib/site-urls";
import site from "@/data/site.json";

const indexNowKey = "7b8f4d6a9c2e41f0a5d3b6c8e9f10234";
const keyLocation = `${site.url}/${indexNowKey}.txt`;

export async function POST(request: Request) {
  const configuredSecret = process.env.INDEXNOW_SECRET;

  if (configuredSecret) {
    const secret = request.headers.get("x-indexnow-secret");
    if (secret !== configuredSecret) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }
  }

  const body = await request.json().catch(() => ({}));
  const submittedUrls: string[] = Array.isArray(body.urls) && body.urls.length ? body.urls : getIndexableUrls();
  const allowedHost = new URL(site.url).host;
  const urlList = submittedUrls.filter((url) => {
    try {
      return new URL(url).host === allowedHost;
    } catch {
      return false;
    }
  });

  if (!urlList.length) {
    return NextResponse.json({ ok: false, error: "No valid site URLs submitted" }, { status: 400 });
  }

  const response = await fetch("https://api.indexnow.org/IndexNow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(site.url).host,
      key: indexNowKey,
      keyLocation,
      urlList
    })
  });

  return NextResponse.json({
    ok: response.ok,
    submitted: urlList.length,
    status: response.status,
    statusText: response.statusText
  }, { status: response.ok ? 200 : 502 });
}
