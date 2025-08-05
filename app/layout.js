import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navybar } from "@/components/Navybar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Short links - your trusted url shortner",
  description: "helps you shorten url ",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-purple-100`}
      >
        <Navybar></Navybar>
        {children}
      </body>
    </html>
  );
}
