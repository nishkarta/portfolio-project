import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nariska Amalia Islami — Full Stack Developer",
  description: "Portfolio of Nariska Amalia Islami, Full Stack Web Developer based in Jakarta.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
