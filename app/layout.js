import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Inter } from "next/font/google"

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter"
})

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://vzualvibe.in"),
  verification: {
    google: "dcNyvJYI48JBQUeXM6qsnDUqUdSLYdkBOtktM4fhpaM"
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">

      <body
        className={`${inter.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

