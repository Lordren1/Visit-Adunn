import { DM_Sans, Playfair_Display } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

import Provider from "./Provider";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata = {
  title: "Visit Adun | Discover, Experience, Explore",
  description:
    "Discover nature, culture, relaxation, local cuisine and unforgettable experiences at Visit Adun.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${playfair.variable}`} suppressHydrationWarning>
        <Provider >
          {children}
        </Provider>
       
      </body>
    </html>
  );
}