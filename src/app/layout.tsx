import type { Metadata } from "next";
import "./globals.css";
import ClientBody from "./ClientBody";

export const metadata: Metadata = {
  title: "Infinite Creative",
  description: "Creating infinite content globally - Bridging the world of influencers with dynamic mobile and CTV advertising",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ClientBody>
        {children}
      </ClientBody>
    </html>
  );
}
