import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOVA HR Lite",
  description: "Clean HR management platform for employees, managers, and HR admins."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
