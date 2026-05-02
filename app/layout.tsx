import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deadline Panic Preventer — Stop Last-Minute Assignment Chaos",
  description: "Break assignments into daily micro-tasks with panic-level alerts. Built for college students who want to stop cramming.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="beb56697-9061-41da-81cd-eca8c2dabbcb"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
