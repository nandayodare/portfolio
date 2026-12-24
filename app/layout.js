import { Fraunces, DM_Sans, IBM_Plex_Mono } from "next/font/google";
import { LanguageProvider } from "../context/LanguageContext";
import "./globals.css";

const fraunces = Fraunces({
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

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Firnanda Amalia | Data Analytics & Business Intelligence Portfolio",
  description:
    "Interactive botanical portfolio of Firnanda Amalia, an Information Systems student at Universitas Esa Unggul focused on Data Analytics, Business Intelligence, interactive dashboards, and thoughtful digital interfaces.",
  openGraph: {
    title: "Firnanda Amalia | Data Analytics & Business Intelligence Portfolio",
    description:
      "Explore The Living Analyst's Desk — selected Data Analytics & Business Intelligence case studies, experience, toolkit, and certifications.",
    type: "website",
    locale: "id_ID",
    alternateLocale: "en_US",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-[#203B2F] selection:text-[#FAF8F1]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
