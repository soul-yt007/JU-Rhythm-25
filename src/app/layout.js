import { Big_Shoulders_Display } from "next/font/google";
import "./globals.css";
import localFont from 'next/font/local'
import { SanityLive } from "@/sanity/lib/live";
import { GoogleAnalytics } from '@next/third-parties/google'
import BackgroundAudio from "@/components/BackgoundAudio";

const customFont = localFont({
  src: [
    {
      path: "./Favorit.otf",
      style: "normal",
    },
  ],  
  variable: "--font-custom",
})


const bigShouldersDisplay = Big_Shoulders_Display({
  variable: "--font-big-shoulders-display",
  subsets: ["latin"],
});



export const metadata = {
  title: "JU Rhythm",
  description: "JU Rhythm is the annual Fest of JECRC University",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="bg-black text-white relative">
      <body
        className={`${bigShouldersDisplay.variable} ${customFont.variable} antialiased relative`}
      >
        <BackgroundAudio />
        {children}
        <SanityLive />
        <GoogleAnalytics gaId="G-QC3Y7R562E" />
      </body>
    </html>
  );
}
