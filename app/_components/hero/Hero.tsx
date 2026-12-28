import Image from "next/image";
import Link from "next/link";

const PRODUCTS_HREF = "";

export function Hero() {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-10 sm:gap-10 sm:px-5 sm:py-14 md:grid-cols-2 md:gap-14 md:py-24">
        <div className="flex flex-col items-start gap-5 text-right sm:gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[clamp(0.7rem,3vw,0.875rem)] font-semibold text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-200 sm:px-4">
            <span aria-hidden="true">✦</span>
            اکسسوری‌های کیوت دنیای جادو
          </span>

          <h1 className="text-[clamp(1.85rem,8vw,3rem)] font-black leading-[1.45] text-emerald-950 dark:text-emerald-50 md:leading-[1.35]">
            یک تکه جادوی کوچک
            <br />
            برای روزهای خاصت
          </h1>

          <p className="max-w-lg text-[clamp(0.85rem,3.8vw,1.125rem)] leading-[1.95] text-emerald-900/75 dark:text-emerald-100/75 sm:leading-8">
            با اکسسوری‌های دست‌چین‌شدهٔ دنجن شاپ، یک تکه جادوی کوچک را به
            استایل روزمره‌ات اضافه کن؛ از آویز کلید و گوشواره تا گردنبند و
            دستبند، هر قطعه یک قصهٔ شیرین دارد که منتظر توست.
          </p>

          <Link
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-800 px-6 py-3 text-[clamp(0.85rem,3.6vw,1rem)] font-bold text-white no-underline shadow-lg shadow-emerald-900/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-xl hover:shadow-emerald-900/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 dark:focus-visible:outline-emerald-400 sm:w-auto sm:px-7 sm:py-3.5"
            href={PRODUCTS_HREF}
          >
            دیدن محصولات
            <span aria-hidden="true">←</span>
          </Link>
        </div>

        <div className="relative mx-auto flex w-full max-w-[18rem] items-center justify-center sm:max-w-sm md:max-w-md">
          <div
            aria-hidden="true"
            className="absolute inset-4 rounded-full bg-emerald-200/50 blur-3xl dark:bg-emerald-500/20 sm:inset-6"
          />
          <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[2rem] border border-emerald-100 bg-linear-to-br from-emerald-50 via-lime-50 to-amber-50 p-5 shadow-2xl shadow-emerald-900/10 ring-1 ring-emerald-900/5 dark:border-emerald-900 dark:from-emerald-950 dark:via-emerald-900/60 dark:to-amber-950/40 dark:shadow-black/40 dark:ring-white/5 sm:rounded-[2.5rem] sm:p-8">
            <span
              aria-hidden="true"
              className="absolute right-4 top-4 text-lg text-amber-400 sm:right-8 sm:top-8 sm:text-2xl"
            >
              ✦
            </span>
            <span
              aria-hidden="true"
              className="absolute bottom-5 left-5 text-base text-emerald-400 sm:bottom-10 sm:left-10 sm:text-xl"
            >
              ✧
            </span>
            <span
              aria-hidden="true"
              className="absolute left-4 top-8 text-base text-emerald-300 sm:left-8 sm:top-14 sm:text-lg"
            >
              ✦
            </span>
            <Image
              alt="آویز شانس کیوت با شبدر چهارپر"
              className="h-auto w-full max-w-[13rem] select-none object-contain drop-shadow-xl sm:max-w-xs"
              height={1214}
              preload
              sizes="(min-width: 768px) 360px, 70vw"
              src="/images/hero-charm.png"
              width={1214}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
