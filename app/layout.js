import { Cormorant_Garamond, DM_Sans, DM_Mono } from "next/font/google";
import { LanguageProvider } from "../context/LanguageContext";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Firnanda Amalia — Data Analytics & Business Intelligence Portfolio",
  description:
    "Editorial portfolio of Firnanda Amalia, Information Systems student focused on Data Analytics, Business Intelligence, interactive dashboards, and digital operations.",
  openGraph: {
    title: "Firnanda Amalia — Data Analytics & BI Portfolio",
    description:
      "Selected projects, experience, organizations, and certifications in Data Analytics and Business Intelligence.",
    type: "website",
    locale: "id_ID",
    alternateLocale: "en_US",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${cormorant.variable} ${dmSans.variable} ${dmMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-[#400E0E] selection:text-[#F0EAE1]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
