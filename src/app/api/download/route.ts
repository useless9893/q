import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET(request: NextRequest) {
  const fileParam = request.nextUrl.searchParams.get("file");
  if (!fileParam) {
    return new NextResponse("File parameter required", { status: 400 });
  }

  // Prevent directory traversal
  const decoded = decodeURIComponent(fileParam);
  const cleanRelative = decoded.replace(/^\/+/, "").replace(/\.\.[\/\\]/g, "");
  const fullPath = path.join(process.cwd(), "public", cleanRelative);

  if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isFile()) {
    return new NextResponse("File not found", { status: 404 });
  }

  const fileBuffer = fs.readFileSync(fullPath);
  const fileName = path.basename(fullPath);

  return new NextResponse(fileBuffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${encodeURIComponent(fileName)}"; filename*=UTF-8''${encodeURIComponent(fileName)}`,
      "Content-Length": fileBuffer.length.toString(),
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}

