import { render, screen } from "@testing-library/react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MOBILE_MEDIA_QUERY } from "@/app/hooks/useIsMobile";
import { Header } from "@/app/_components/header/Header";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...rest
  }: {
    href: string;
    children: ReactNode;
  } & AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={href} {...rest}>
      {children}
    </a>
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

describe("Header", () => {
  afterEach(() => {
    if (originalMatchMediaDescriptor) {
      Object.defineProperty(
        window,
        "matchMedia",
        originalMatchMediaDescriptor,
      );
    }
  });

  it("keeps search, cart, and theme toggle in the header on desktop", () => {
    installMatchMedia(false);

    render(<Header />);

    expect(
      screen.getByRole("combobox", { name: "جستجوی محصولات" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "سبد خرید" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "تغییر حالت روشن و تاریک" }),
    ).toHaveTextContent("حالت تاریک");
    expect(screen.getByRole("link", { name: "ورود" })).toBeInTheDocument();
  });

  it("hides search, cart, and theme controls from the mobile header", () => {
    installMatchMedia(true);

    render(<Header />);

    expect(
      screen.getByRole("link", { name: "دانجن شاپ" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "ورود" })).toBeInTheDocument();
    expect(
      screen.queryByRole("combobox", { name: "جستجوی محصولات" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /سبد خرید/ }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "تغییر حالت روشن و تاریک" }),
    ).not.toBeInTheDocument();
  });
});
