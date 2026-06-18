import type { Metadata, Viewport } from "next";

const APP_NAME = "Lunchbox 회사";

export const metadata: Metadata = {
  applicationName: APP_NAME,
  title: { default: APP_NAME, template: `%s | ${APP_NAME}` },
  description: "회사 관리자용 급식 운영 대시보드",
  manifest: "/company/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: APP_NAME,
  },
};

export const viewport: Viewport = {
  themeColor: "#2563eb",
  viewportFit: "cover",
};

export default function CompanyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
