import type { MetadataRoute } from "next";

function manifest(): MetadataRoute.Manifest {
  return {
    id: "/caterer?app=caterer",
    name: "Lunchbox 급식업체",
    short_name: "Lunchbox 업체",
    description: "급식업체용 식단·계약·운영 대시보드",
    start_url: "/caterer",
    scope: "/caterer",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: "#16a34a",
    lang: "ko",
    icons: [
      {
        src: "/caterer/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/caterer/icon1",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/caterer/icon2",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/caterer/icon2",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}

export function GET() {
  return Response.json(manifest(), {
    headers: {
      "Content-Type": "application/manifest+json",
    },
  });
}
