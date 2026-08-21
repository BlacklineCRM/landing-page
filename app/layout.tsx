import type { Metadata } from "next";
import { Lato } from "next/font/google";
import "./globals.css";

// The Figma file sets everything in Lato. Google Fonts ships 400/700/900, which
// covers the regular copy, the bold card titles and the black display headings.
const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AXIS AI Customer Acquisitions — Own Your CRM, Source Code Included",
  description:
    "AXIS AI Customer Acquisitions is the only enterprise level CRM which allows you to own the full source code to both the web and mobile app so you'll be able to customize your CRM like never before.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={lato.variable}>
      <body className="bg-ink text-white">{children}</body>
    </html>
  );
}
