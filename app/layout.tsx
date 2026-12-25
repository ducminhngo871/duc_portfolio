import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Playfair_Display, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContentsRail from "@/components/ContentsRail";
import { viewInitScript } from "@/lib/view-init";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

/* Blueprint and Magazine styles; not preloaded because Signature is the default */
const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin", "vietnamese"],
  display: "swap",
  preload: false,
});

const mono = JetBrains_Mono({
  variable: "--font-code",
  subsets: ["latin", "vietnamese"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Duc (Daniel) Ngo | Data Scientist",
  description:
    "Duc (Daniel) Ngo is a data scientist focused on product and business analytics, forecasting, BI systems, AI workflows, machine learning, and data visualization using SQL, Python, Looker, LookML, GCP, R, Power BI, and Tableau.",
  openGraph: {
    title: "Duc (Daniel) Ngo | Data Scientist",
    description:
      "I connect analytics, BI, and AI to help teams measure performance, understand users, and make better decisions.",
    url: "https://danielngo.netlify.app",
    siteName: "Duc (Daniel) Ngo",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${grotesk.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-bg text-text antialiased">
        {/* Apply the saved theme before paint to avoid a flash of the wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
        {/* Same for the saved portfolio style and layout */}
        <script dangerouslySetInnerHTML={{ __html: viewInitScript }} />
        <ContentsRail />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
