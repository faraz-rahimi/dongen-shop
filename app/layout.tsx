
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Vazirmatn } from "next/font/google";

import { CartHydrator } from "./_components/cart/CartHydrator";
import { MobileBottomNav } from "./_components/mobile/MobileBottomNav";

import "./globals.css";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "دانجن شاپ",
  description:
    "دانجن شاپ یک فروشگاه کوچک برای چارم‌های کیوت و زیبا است که تازگی شروع به فعالیت کرده است و منتظر خرید شماست.",
  authors: [{ name: "Faraz Rahimi" }],
  verification: {
    google: "rBzWf6lz-iukbvUPhwC8bOH4SLUZ5lETa2GChJWn5Nc",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `
(function () {
  try {
    const theme = localStorage.getItem("theme");

    if (
      theme === "dark" ||
      (!theme && window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      document.documentElement.classList.add("dark");
    }
  } catch (error) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
      className={`${vazirmatn.variable} h-full w-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />

        <CartHydrator />

        {children}

        <MobileBottomNav />
      </body>
    </html>
  );
}
