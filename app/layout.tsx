import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Send Your Photo",
  description: "Upload your photo and get a secure link in seconds.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className="space-bg text-white">
        {children}
      </body>
    </html>
  );
}
