import type { Metadata } from "next";
import { IBM_Plex_Sans_KR } from "next/font/google";
import "./globals.css";
import { COMPANY } from "@/constants/company";

const TITLE = `데브펍 DevPub | 웹·앱 개발, B2B SaaS, 클라우드 아키텍처`;

const plexKr = IBM_Plex_Sans_KR({
  variable: "--font-plex-kr",
  weight: ["400", "700"],
  // 켜 두면 한글 조각 전체(1.6MB)를 미리 받는다.
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.website),
  title: {
    default: TITLE,
    template: `%s | ${COMPANY.name}`,
  },
  description: COMPANY.description,
  keywords: [
    "IT 개발",
    "소프트웨어 개발",
    "웹 개발",
    "앱 개발",
    "클라우드 아키텍처",
    "B2B SaaS",
    "IT 컨설팅",
    "DevPub",
    "데브펍",
  ],
  authors: [{ name: COMPANY.name }],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: COMPANY.name,
    title: TITLE,
    description: COMPANY.description,
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      data-scroll-behavior="smooth"
      className={`${plexKr.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
