import Link from "next/link";
import { categories } from "@/app/_data/categories";

const quickLinks = [
  { href: "/", label: "صفحه اصلی" },
  { href: "/products", label: "همهٔ محصولات" },
  { href: "/#bestsellers", label: "پرفروش‌های هفته" },
];

const footerLinkClass =
  "inline-block py-0.5 text-[clamp(0.78rem,3.2vw,0.9rem)] text-header-fg/70 no-underline transition-colors hover:text-header-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-header-control-border";

export function Footer() {
  return (
    <footer className="mt-6 border-t border-header-edge bg-linear-to-b from-header-bg to-header-bg-deep text-header-fg sm:mt-10">
      <div className="mx-auto max-w-6xl px-3 py-8 sm:px-4 sm:py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr] lg:gap-10">
          <div className="max-w-sm">
            <Link
              className="inline-flex items-center gap-2 text-[clamp(1.15rem,5vw,1.45rem)] font-black text-header-fg no-underline [text-shadow:0_1px_2px_var(--color-header-shadow)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-header-control-border"
              href="/"
            >
              <span aria-hidden="true" className="text-amber-300">
                ✦
              </span>
              دانجن شاپ
            </Link>
            <p className="mt-3 text-[clamp(0.78rem,3.2vw,0.92rem)] leading-7 text-header-fg/70">
              اکسسوری‌های کیوت و دست‌چین‌شده برای روزهایی که دوست داری یک تکه
              جادوی کوچک همراهت باشه.
            </p>
          </div>

          <nav aria-label="دسترسی سریع">
            <h2 className="text-[clamp(0.9rem,3.5vw,1rem)] font-bold text-header-fg">
              دسترسی سریع
            </h2>
            <ul className="mt-3 flex flex-col items-start gap-1.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link className={footerLinkClass} href={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="دسته‌بندی‌ها">
            <h2 className="text-[clamp(0.9rem,3.5vw,1rem)] font-bold text-header-fg">
              دسته‌بندی‌ها
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link
                    className={footerLinkClass}
                    href={`/products?category=${category.id}`}
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-1.5 border-t border-header-fg/10 pt-5 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:text-right">
          <p className="text-[clamp(0.68rem,2.8vw,0.8rem)] text-header-fg/55">
            © همهٔ حقوق برای دانجن شاپ محفوظ است.
          </p>
          <p className="text-[clamp(0.68rem,2.8vw,0.8rem)] text-header-fg/55">
            انتخاب‌های کوچک، برای لحظه‌های خاص
          </p>
        </div>
      </div>
    </footer>
  );
}
