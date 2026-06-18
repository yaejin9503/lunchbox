import type { Metadata, Viewport } from "next";

const APP_NAME = "Lunchbox 급식업체";

export const metadata: Metadata = {
  applicationName: APP_NAME,
  title: { default: APP_NAME, template: `%s | ${APP_NAME}` },
  description: "급식업체용 식단·계약·운영 대시보드",
  manifest: "/caterer/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: APP_NAME,
  },
};

export const viewport: Viewport = {
  themeColor: "#16a34a",
  viewportFit: "cover",
};

export default function CatererLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
