import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Changelog Auto Generator — AI-powered release notes from commits",
  description: "Automatically generate customer-friendly changelogs from git commits and PR descriptions using AI. Connect GitHub or GitLab, configure repos, and ship polished release notes in seconds."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a4c9cd0d-b8cd-4a4a-8ad5-7b115bf58303"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
