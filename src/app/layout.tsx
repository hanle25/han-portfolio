import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist, Geist_Mono } from "next/font/google";
import SideBar from "@/components/SideBar";
import ThemeProvider from "@/components/ThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Han Le | Data Science & ML Portfolio";
const description =
  "Han Le, Computer Information Systems student at Cal Poly Pomona (Data Science minor, May 2027) seeking machine learning, data science, and developer internships.";

export const metadata: Metadata = {
  metadataBase: new URL("https://hanle.dev"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Han Le",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <SideBar />
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}