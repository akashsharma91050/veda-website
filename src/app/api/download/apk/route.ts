import { NextResponse } from "next/server";
import { getLatestApk } from "@/lib/github-release";

export const dynamic = "force-dynamic";

/**
 * GET /api/download/apk
 *
 * Redirects straight to the newest APK asset on GitHub Releases, so tapping
 * "Download APK" starts the download immediately without visiting a release
 * page first. Adds a short edge cache so repeat clicks stay instant.
 */
export async function GET() {
  const latest = await getLatestApk();

  const response = NextResponse.redirect(latest.downloadUrl, 302);
  response.headers.set(
    "Cache-Control",
    "public, max-age=0, s-maxage=900, stale-while-revalidate=3600",
  );
  response.headers.set("X-Veda-Apk-Version", latest.tag);
  response.headers.set("X-Veda-Apk-Asset", latest.assetName);
  response.headers.set("X-Veda-Apk-Source", latest.source);
  return response;
}
