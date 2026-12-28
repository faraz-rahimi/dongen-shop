import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import CartLoading from "@/app/cart/loading";
import CartRoutePage from "@/app/cart/page";
import HomeLoading from "@/app/loading";
import Home from "@/app/page";
import ProductDetailLoading from "@/app/products/[id]/loading";
import ProductPage, {
  generateMetadata,
  generateStaticParams,
} from "@/app/products/[id]/page";
import ProductsLoading from "@/app/products/loading";
import ProductsPage from "@/app/products/page";
import { Header } from "@/app/_components/header/Header";
import { MobileBottomNav } from "@/app/_components/mobile/MobileBottomNav";
import { categories } from "@/app/data/categories";
import { products } from "@/app/data/products";
import { MOBILE_MEDIA_QUERY } from "@/app/hooks/useIsMobile";
import { CART_STORAGE_KEY, useCartStore } from "@/app/store/cartStore";

const { notFoundMock, pushMock, useSearchParamsMock } = vi.hoisted(() => ({
  notFoundMock: vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
  pushMock: vi.fn(),
  useSearchParamsMock: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock }),
  useSearchParams: useSearchParamsMock,
  notFound: notFoundMock,
}));

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    onClick,
    ...rest
  }: {
    href: string;
    children: ReactNode;
    onClick?: () => void;
  } & AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={href} onClick={onClick} {...rest}>
      {children}
    </a>
  ),
}));

vi.mock("next/image", () => ({
  default: ({ alt }: { alt: string }) => (
    <span aria-hidden="true" data-alt={alt} />
  ),
}));

const originalMatchMediaDescriptor = Object.getOwnPropertyDescriptor(
  window,
  "matchMedia",
);

function installMatchMedia(matches: boolean) {
  const mediaQueryList = {
    matches,
    media: MOBILE_MEDIA_QUERY,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => true,
  } as unknown as MediaQueryList;

  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: vi.fn(() => mediaQueryList),
  });
}

const priceFormatter = new Intl.NumberFormat("fa-IR");

beforeEach(async () => {
  localStorage.clear();
  document.documentElement.classList.remove("dark");
  useCartStore.setState({ items: {} });
  await useCartStore.persist.rehydrate();
  pushMock.mockClear();
  notFoundMock.mockClear();
  useSearchParamsMock.mockReturnValue(new URLSearchParams());
  installMatchMedia(false);
});

afterEach(() => {
  document.documentElement.classList.remove("dark");
  if (originalMatchMediaDescriptor) {
    Object.defineProperty(
      window,
      "matchMedia",
      originalMatchMediaDescriptor,
    );
  } else {
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: undefined,
    });
  }
});

describe("full site integration", () => {
  it("renders the home page and adds a bestseller to the cart", async () => {
    const user = userEvent.setup();
    render(<Home />);

    const header = screen.getByRole("banner");
    expect(
      within(header).getByRole("link", { name: "دانجن شاپ" }),
    ).toHaveAttribute("href", "/");
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /یک تکه جادوی کوچک/,
      }),
    ).toBeInTheDocument();
    const main = screen.getByRole("main");
    expect(
      within(main).getByRole("heading", { level: 2, name: "دسته‌بندی‌ها" }),
    ).toBeInTheDocument();
    expect(
      within(main).getByRole("heading", { level: 2, name: "پرفروش‌های هفته" }),
    ).toBeInTheDocument();

    for (const category of categories) {
      const links = screen.getAllByRole("link", {
        name: new RegExp(category.name),
      });
      expect(
        links.some(
          (link) =>
            link.getAttribute("href") === `/products?category=${category.id}`,
        ),
      ).toBe(true);
    }

    const quickLinks = screen.getByRole("navigation", {
      name: "دسترسی سریع",
    });
    expect(
      within(quickLinks).getByRole("link", { name: "همهٔ محصولات" }),
    ).toHaveAttribute("href", "/products");

    const bestsellers = products.filter((product) => product.badge);
    expect(screen.getAllByRole("article")).toHaveLength(bestsellers.length);

    const firstCard = screen.getAllByRole("article")[0];
    await user.click(
      within(firstCard).getByRole("button", { name: "افزودن به سبد" }),
    );

    expect(useCartStore.getState().items[bestsellers[0].id]).toBe(1);
    expect(
      screen.getByRole("link", { name: "سبد خرید، ۱ محصول" }),
    ).toHaveAttribute("href", "/cart");

    const storedCart = JSON.parse(
      localStorage.getItem(CART_STORAGE_KEY) ?? "{}",
    );
    expect(storedCart.state.items).toEqual({ [bestsellers[0].id]: 1 });
  });

  it("filters the products page, resets filters, and searches the catalog", async () => {
    const user = userEvent.setup();
    useSearchParamsMock.mockReturnValue(
      new URLSearchParams("category=earrings"),
    );

    render(<ProductsPage />);

    expect(
      await screen.findByRole("heading", { level: 2, name: "گوشواره" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("heading", { level: 2, name: "آویز کلید" })).not
      .toBeInTheDocument();

    const earringsProducts = products.filter(
      (product) => product.category === "گوشواره",
    );
    expect(screen.getAllByRole("article")).toHaveLength(
      earringsProducts.length,
    );

    await user.click(screen.getByText("دسته‌بندی‌ها"));
    expect(
      screen.getByRole("checkbox", { name: /گوشواره/ }),
    ).toBeChecked();
    expect(
      screen.getByRole("checkbox", { name: /آویز کلید/ }),
    ).not.toBeChecked();

    await user.click(screen.getByRole("checkbox", { name: /گوشواره/ }));
    expect(
      screen.getByText("هیچ دسته‌بندی‌ای انتخاب نشده"),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "نمایش همهٔ محصولات" }),
    );
    expect(screen.getAllByRole("article")).toHaveLength(products.length);

    const searchInput = screen.getByRole("combobox", {
      name: "جستجوی محصولات",
    });
    await user.type(searchInput, "شبدر");

    const resultsList = screen.getByRole("list", {
      name: "نتیجه‌های جستجو",
    });
    expect(
      within(resultsList).getByRole("link", {
        name: /آویز کلید شبدر شانس/,
      }),
    ).toHaveAttribute("href", "/products/lucky-clover-keychain");
  });

  it("renders a product detail route and manages its cart control", async () => {
    const user = userEvent.setup();
    const product = products.find(
      (item) => item.id === "lucky-clover-keychain",
    );
    if (!product) throw new Error("Test product is missing");

    expect(generateStaticParams()).toEqual(
      products.map((item) => ({ id: item.id })),
    );

    const metadata = await generateMetadata({
      params: Promise.resolve({ id: product.id }),
    });
    expect(metadata.title).toBe(`${product.name} | دانجن شاپ`);
    expect(metadata.description).toBe(product.description);

    const missingMetadata = await generateMetadata({
      params: Promise.resolve({ id: "missing-product" }),
    });
    expect(missingMetadata.title).toBe("محصول پیدا نشد | دانجن شاپ");

    const page = await ProductPage({
      params: Promise.resolve({ id: product.id }),
    });
    render(page);

    expect(
      screen.getByRole("heading", { level: 1, name: product.name }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: product.category }),
    ).toHaveAttribute("href", "/products?category=keychain");
    expect(
      screen.getByRole("heading", { level: 2, name: "محصولات مشابه" }),
    ).toBeInTheDocument();

    const relatedCount = products.filter(
      (item) => item.category === product.category && item.id !== product.id,
    ).length;
    expect(screen.getAllByRole("article")).toHaveLength(relatedCount);

    const buyBar = screen.getByRole("navigation", { name: "خرید محصول" });
    expect(
      within(buyBar).getByText(priceFormatter.format(product.price)),
    ).toBeInTheDocument();

    await user.click(
      within(buyBar).getByRole("button", { name: "افزودن به سبد خرید" }),
    );

    expect(
      within(buyBar).getByRole("group", {
        name: `تعداد ${product.name} در سبد خرید`,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "سبد خرید، ۱ محصول" }),
    ).toBeInTheDocument();

    await expect(
      ProductPage({ params: Promise.resolve({ id: "missing-product" }) }),
    ).rejects.toThrow("NEXT_NOT_FOUND");
    expect(notFoundMock).toHaveBeenCalledTimes(1);
  });

  it("loads the persisted cart and completes cart actions on the cart route", async () => {
    const user = userEvent.setup();
    const [productA, productB] = products;

    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify({
        state: { items: { [productA.id]: 2, [productB.id]: 1 } },
        version: 1,
      }),
    );
    await useCartStore.persist.rehydrate();

    render(<CartRoutePage />);

    expect(
      await screen.findByRole("link", { name: "سبد خرید، ۳ محصول" }),
    ).toHaveAttribute("href", "/cart");

    const firstItem = await screen.findByRole("listitem", {
      name: productA.name,
    });
    expect(
      within(firstItem).getByText(priceFormatter.format(productA.price * 2)),
    ).toBeInTheDocument();

    const summary = screen.getByRole("complementary", {
      name: "خلاصهٔ سفارش",
    });
    expect(within(summary).getByText("۳ عدد")).toBeInTheDocument();
    expect(within(summary).getByText("۲ نوع")).toBeInTheDocument();
    expect(
      within(summary).getByText(
        priceFormatter.format(productA.price * 2 + productB.price),
      ),
    ).toBeInTheDocument();

    await user.click(
      within(firstItem).getByRole("button", {
        name: `افزایش تعداد ${productA.name}`,
      }),
    );

    await waitFor(() => {
      expect(useCartStore.getState().items[productA.id]).toBe(3);
    });
    expect(within(summary).getByText("۴ عدد")).toBeInTheDocument();

    await user.click(
      within(firstItem).getByRole("button", {
        name: `حذف ${productA.name} از سبد خرید`,
      }),
    );

    expect(
      screen.queryByRole("listitem", { name: productA.name }),
    ).not.toBeInTheDocument();
    expect(within(summary).getByText("۱ عدد")).toBeInTheDocument();
    expect(within(summary).getByText("۱ نوع")).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "خالی کردن سبد" }),
    );

    expect(useCartStore.getState().items).toEqual({});
    expect(
      screen.getByRole("heading", { level: 2, name: "سبد خرید تو خالیه" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "سبد خرید" })).toHaveAttribute(
      "href",
      "/cart",
    );
  });

  it("shows the mobile bottom navigation with search, cart, and theme toggle", async () => {
    const user = userEvent.setup();
    const [product] = products;
    installMatchMedia(true);
    useCartStore.setState({ items: { [product.id]: 2 } });

    render(
      <>
        <Header />
        <MobileBottomNav />
      </>,
    );

    const header = screen.getByRole("banner");
    expect(
      screen.getByRole("link", { name: "دانجن شاپ" }),
    ).toBeInTheDocument();
    expect(
      within(header).getByRole("link", { name: "ورود" }),
    ).toBeInTheDocument();
    expect(
      within(header).queryByRole("combobox", { name: "جستجوی محصولات" }),
    ).not.toBeInTheDocument();
    expect(
      within(header).queryByRole("link", { name: /سبد خرید/ }),
    ).not.toBeInTheDocument();
    expect(
      within(header).queryByRole("button", {
        name: "تغییر حالت روشن و تاریک",
      }),
    ).not.toBeInTheDocument();

    const nav = screen.getByRole("navigation", {
      name: "نوار پایین موبایل",
    });
    expect(
      within(nav).getByRole("link", { name: "سبد خرید، ۲ محصول" }),
    ).toHaveAttribute("href", "/cart");

    const themeButton = within(nav).getByRole("button", {
      name: "تغییر حالت روشن و تاریک",
    });
    expect(themeButton.querySelectorAll("svg")).toHaveLength(2);

    await user.click(themeButton);
    expect(document.documentElement).toHaveClass("dark");
    expect(localStorage.getItem("theme")).toBe("dark");

    const searchInput = within(nav).getByRole("combobox", {
      name: "جستجوی محصولات",
    });
    await user.type(searchInput, "شبدر");
    const resultsList = within(nav).getByRole("list", {
      name: "نتیجه‌های جستجو",
    });
    expect(
      within(resultsList).getByRole("link", {
        name: /آویز کلید شبدر شانس/,
      }),
    ).toHaveAttribute("href", "/products/lucky-clover-keychain");

    await user.type(searchInput, "{Enter}");
    expect(pushMock).toHaveBeenCalledWith("/products/lucky-clover-keychain");
  });

  it("renders loading skeletons for every route", async () => {
    const home = render(<HomeLoading />);
    expect(
      screen.getByRole("status", { name: "در حال بارگذاری صفحه اصلی" }),
    ).toBeInTheDocument();
    home.unmount();

    const productsLoading = render(<ProductsLoading />);
    expect(
      screen.getByRole("status", {
        name: "در حال بارگذاری صفحه محصولات",
      }),
    ).toBeInTheDocument();
    productsLoading.unmount();

    const productDetailLoading = render(<ProductDetailLoading />);
    expect(
      screen.getByRole("status", {
        name: "در حال بارگذاری جزئیات محصول",
      }),
    ).toBeInTheDocument();
    productDetailLoading.unmount();

    const cartLoading = render(<CartLoading />);
    expect(
      screen.getByRole("status", { name: "در حال بارگذاری سبد خرید" }),
    ).toBeInTheDocument();
    cartLoading.unmount();
  });
});
