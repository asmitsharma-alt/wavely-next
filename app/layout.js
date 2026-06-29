import "./globals.css";

export const metadata = {
  title: "Wavely | Modern Web Music Player Clone",
  description:
    "A modern web music player clone allowing users to listen to music and browse playlists online.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Wavely",
  operatingSystem: "All",
  applicationCategory: "MultimediaApplication",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description:
    "A modern web music player clone allowing users to listen to music and browse playlists online.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Tailwind browser build, identical to the original app */}
        <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4" defer />
      </head>
      <body>{children}</body>
    </html>
  );
}
