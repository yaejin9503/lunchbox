import type { MetadataRoute } from "next";

function manifest(): MetadataRoute.Manifest {
  return {
    id: "/company?app=company",
    name: "Lunchbox 회사",
    short_name: "Lunchbox 회사",
    description: "회사 관리자용 급식 운영 대시보드",
    start_url: "/company",
    scope: "/company",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: "#2563eb",
    lang: "ko",
    icons: [
      {
        src: "/company/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/company/icon1",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/company/icon2",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/company/icon2",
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
