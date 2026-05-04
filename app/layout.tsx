import type { Metadata } from "next";
import { David_Libre, Courier_Prime } from "next/font/google";
import "./globals.css";

const davidLibre = David_Libre({
  weight: ["400", "500", "700"],
  subsets: ["hebrew", "latin"],
  variable: "--font-david-libre",
  display: "swap",
});

const courierPrime = Courier_Prime({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-courier-prime",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yardenmanor.example"),
  title: "ירדן מנור · שלושה ספרים על החיים, בערך",
  description:
    "כותב, מסאי, ובעל שלוש ספרים על בעיות שאף אחד לא ביקש. הצטרפו לטיוטה.",
  openGraph: {
    title: "ירדן מנור · שלושה ספרים על החיים, בערך",
    description:
      "כותב, מסאי, ובעל שלוש ספרים על בעיות שאף אחד לא ביקש. הצטרפו לטיוטה.",
    type: "website",
    locale: "he_IL",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ירדן מנור · שלושה ספרים על החיים, בערך",
    description: "כותב, מסאי. שלוש ספרים. הצטרפו לטיוטה.",
    images: ["/og.png"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "ירדן מנור",
  alternateName: "Yarden Manor",
  jobTitle: "Author",
  knowsAbout: ["Hebrew literature", "Personal essay", "Memoir"],
  author: [
    {
      "@type": "Book",
      name: "פנים. חיים. יום.",
      datePublished: "2019",
      numberOfPages: 240,
      inLanguage: "he",
    },
    {
      "@type": "Book",
      name: "מערכה שנייה: לאן זה הולך?",
      datePublished: "2021",
      numberOfPages: 296,
      inLanguage: "he",
    },
    {
      "@type": "Book",
      name: "קאט. (אבל לא באמת)",
      datePublished: "2024",
      numberOfPages: 312,
      inLanguage: "he",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="he"
      dir="rtl"
      className={`${davidLibre.variable} ${courierPrime.variable}`}
    >
      <body className="paper-grain min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
