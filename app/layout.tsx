import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import { CartHydrator } from "./_components/cart/CartHydrator";
import { MobileBottomNav } from "./_components/mobile/MobileBottomNav";
import "./globals.css";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
});

export const metadata: Metadata = {
  title: "دانجن شاپ",
  description: "دانجن شاپ",
};

const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
      className={`${vazirmatn.variable} h-full w-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <CartHydrator />
        {children}
        <MobileBottomNav />
      </body>
    </html>
  );
}
