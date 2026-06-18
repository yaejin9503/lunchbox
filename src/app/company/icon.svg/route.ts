import { appIconSvgString } from "@/lib/app-icon";

export function GET() {
  return new Response(appIconSvgString("company"), {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
