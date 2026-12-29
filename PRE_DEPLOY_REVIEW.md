# بازبینی پیش از دپلوی — دانجن شاپ

تاریخ بازبینی: ۲۰۲۶-۱۲-۲۹

بررسی کامل کدهای `app/`، استایل‌ها، داده‌ها، تست‌ها و تنظیمات Next.js انجام شد.
هیچ خطای سینتکس یا خطای TypeScript پیدا نشد؛ مشکلات زیر بیشتر منطقی، امنیتی، دسترس‌پذیری و هماهنگی با قوانین پروژه هستند.

## ۱. همگام نبودن فیلترهای صفحه محصولات با query string (شدت: بالا)

**محل:** `app/products/page.tsx`

**مشکل:**
- مقدار اولیه `selectedCategories` فقط در اولین رندر از `?category=` خوانده می‌شود. اگر کاربر در حالی که در `/products` است از طریق لینک دیگری با `?category=...` دیگر به همین صفحه برود، لیست دسته‌های انتخاب‌شده و اسکرول به سکشن جدید به‌روزرسانی نمی‌شود.
- دکمه «نمایش همهٔ محصولات» فقط state داخلی را ریست می‌کند و `?category=` را از URL پاک نمی‌کند؛ در نتیجه با رفرش صفحه همان فیلتر قبلی برمی‌گردد.

**راه‌حل:**
- خواندن `useSearchParams` در یک کامپوننت واسط داخل `Suspense` و remount کردن محتوای صفحه با `key` وابسته به مقدار `category` تا state، اسکرول و فیلترها با تغییر URL هماهنگ شوند.
- در `resetFilters` در صورت وجود query، با `router.replace("/products")` آدرس را تمیز کرد.
- اضافه کردن تست برای تغییر query در حین ماندن در صفحه و پاک شدن query هنگام reset.

## ۲. تقسیم بر صفر در محاسبه درصد اسلایدر قیمت (شدت: متوسط)

**محل:** `app/products/page.tsx`

**مشکل:**
- `priceSpan = PRICE_MAX - PRICE_MIN` است. اگر در آینده همه محصولات یک قیمت داشته باشند یا لیست محصولات خالی شود، `priceSpan` صفر می‌شود و `minPercent`/`maxPercent` مقدار `NaN` می‌گیرند؛ همچنین `Math.min(...[])` مقدار `Infinity` می‌دهد.

**راه‌حل:**
- محاسبه `PRICE_MIN` و `PRICE_MAX` با در نظر گرفتن آرایه خالی (مقدار پیش‌فرض `0`).
- محاسبه درصدها فقط وقتی `priceSpan > 0` انجام شود؛ در غیر این صورت `minPercent = 0` و `maxPercent = 100`.

## ۳. داده‌های نامعتبر یا قدیمی در سبد خرید (شدت: بالا)

**محل:** `app/store/cartStore.ts` و اثر آن در `app/_components/header/CartLink.tsx` و `app/_components/cart/CartPage.tsx`

**مشکل:**
- `sanitizeCartItems` فقط نوع عددی را بررسی می‌کند و شناسه محصول را با لیست واقعی محصولات تطبیق نمی‌دهد. اگر محصولی از داده‌ها حذف شود یا شناسه نامعتبر در `localStorage` باشد، در صفحه سبد نمایش داده نمی‌شود ولی در بج هدر شمرده می‌شود (عدم تطابق منطقی).
- مقدارهای `amount` در `incrementItem`/`decrementItem` در برابر `NaN`/`Infinity` محافظت نمی‌شوند و سقف تعداد وجود ندارد؛ داده دستکاری‌شده می‌تواند عددی بسیار بزرگ یا ناسازگار بسازد.

**راه‌حل:**
- تعریف مجموعه شناسه‌های معتبر از `products` و حذف شناسه‌های ناموجود در `sanitizeCartItems` و actionهای استور.
- نرمال‌سازی `amount` (فقط عدد متناهی و مثبت) و تعریف سقف امن برای تعداد هر محصول (`MAX_CART_ITEM_QUANTITY = 99`).
- محافظت از `addItem`/`incrementItem`/`decrementItem` در برابر شناسه ناموجود و مقدار بیش از سقف.
- به‌روزرسانی و اضافه کردن تست برای sanitize، حذف شناسه ناموجود، سقف تعداد و مقادیر نامعتبر.

## ۴. حذف ارقام فارسی/عربی در ورودی‌های قیمت (شدت: متوسط)

**محل:** `app/products/page.tsx`

**مشکل:**
- `event.target.value.replace(/[^\d]/g, "")` فقط ارقام ASCII را نگه می‌دارد. کاربری که با صفحه‌کلید فارسی عدد «۵۰۰۰۰۰» وارد کند، ورودی خالی می‌شود.

**راه‌حل:**
- تبدیل ارقام فارسی (`۰-۹`) و عربی (`٠-٩`) به ارقام انگلیسی قبل از حذف کاراکترهای غیرعددی.
- اضافه کردن تست برای ورودی با ارقام فارسی.

## ۵. نبود هدرهای امنیتی در Next.js (شدت: بالا برای دپلوی)

**محل:** `next.config.ts`

**مشکل:**
- طبق سند الزامات امنیتی پروژه (`docs/security/web-application-security-requirements.md`) هدرهای امنیتی مثل `X-Content-Type-Options`، `Referrer-Policy`، محافظت از clickjacking و `frame-ancestors` باید تنظیم شوند؛ در حال حاضر هیچ‌کدام ست نمی‌شوند و هدر `X-Powered-By` هم فعال است.

**راه‌حل:**
- غیرفعال کردن `poweredByHeader`.
- افزودن `headers()` برای همه مسیرها با هدرهای:
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `X-Frame-Options: DENY`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `Content-Security-Policy: frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'`
  - `Strict-Transport-Security` فقط در محیط production
- توضیح: CSP فعلاً عمداً فقط دستورهای محدودکنندهٔ کلیک‌جکینگ/base/form را دارد تا اسکریپت‌های inline خود Next و اسکریپت اولیهٔ تم نشکنند؛ CSP کامل مبتنی بر nonce بعد از اضافه شدن backend/auth قابل تنظیم است.
- اضافه کردن تست برای بررسی خروجی `headers()`.

## ۶. استفاده از font-sizeهای غیر clamp در صفحه اصلی (شدت: پایین — نقض قانون UI)

**محل:** `app/_components/hero/Hero.tsx`

**مشکل:**
- سه استایل تزئینی ستاره‌ها از `text-lg`، `text-base`، `text-xl` و `text-2xl` استفاده می‌کنند؛ قانون پروژه می‌گوید همه اندازه‌های فونت باید `clamp()` باشند.

**راه‌حل:**
- جایگزینی با `text-[clamp(...)]` با حفظ تقریبی اندازه‌های قبلی.

## ۷. padding اضافه safe-area در نوار خرید محصول در موبایل (شدت: پایین)

**محل:** `app/_components/products/ProductDetail.tsx` و `app/_components/products/ProductDetailSkeleton.tsx`

**مشکل:**
- در موبایل نوار خرید بالای `MobileBottomNav` قرار می‌گیرد و خود `MobileBottomNav` از `env(safe-area-inset-bottom)` استفاده می‌کند؛ اما نوار خرید هم `pb-[max(0.625rem,env(safe-area-inset-bottom))]` دارد و فضای امن دو بار اعمال می‌شود و نوار بی‌دلیل بلندتر می‌شود.

**راه‌حل:**
- در موبایل `pb-2.5` و از `md` به بالا `md:pb-[max(0.625rem,env(safe-area-inset-bottom))]`.

## ۸. برچسب نادرست aside فیلترها (شدت: پایین — دسترس‌پذیری)

**محل:** `app/products/page.tsx`

**مشکل:**
- `aria-label="فیلتر دسته‌بندی محصولات"` برای پنلی که هم فیلتر دسته‌بندی و هم فیلتر قیمت دارد، ناقص است.

**راه‌حل:**
- تغییر به `aria-label="فیلتر محصولات"`.

## ۹. تنظیمات `.gitignore` برای فایل‌های تست، قوانین و دیاگرام‌ها (شدت: متوسط — آماده‌سازی دپلوی)

**محل:** `.gitignore`

**مشکل:**
- پوشه `tests/`، فایل‌های قوانین (`.cursor/rules`، `docs/security`) و دیاگرام‌های معماری (`docs/architecture`) در مخزن ردیابی می‌شوند و در دپلوی نهایی لازم نیستند. همچنین قاعده `.env*` فعلی اجازهٔ نگه داشتن `.env.example` را نمی‌دهد.

**راه‌حل:**
- افزودن `/tests/`، فایل‌های config تست (`vitest.config.mts`، `vitest.setup.ts`)، `/rules/`، `/diagrams/`، `/.cursor/` و `/docs/` به `.gitignore`.
- ردیابی‌نکردن فایل‌های بالا از git با `git rm --cached` (فایل‌ها روی دیسک باقی می‌مانند).
- اضافه کردن `!.env.example` بعد از `.env*` برای نگه داشتن فایل نمونه در آینده.
