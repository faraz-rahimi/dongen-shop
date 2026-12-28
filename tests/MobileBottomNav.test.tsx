import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MOBILE_MEDIA_QUERY } from "@/app/hooks/useIsMobile";
import { MobileBottomNav } from "@/app/_components/mobile/MobileBottomNav";

const { pushMock } = vi.hoisted(() => ({ pushMock: vi.fn() }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock }),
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

const originalMatchMedia = window.matchMedia;
const originalMatchMediaDescriptor = Object.getOwnPropertyDescriptor(
  window,
  "matchMedia",
);

function installMatchMedia(initialMatches: boolean) {
  let matches = initialMatches;
  const listeners = new Set<() => void>();

  const mediaQueryList = {
    get matches() {
      return matches;
    },
    media: MOBILE_MEDIA_QUERY,
    onchange: null,
    addEventListener: (_type: string, listener: () => void) => {
      listeners.add(listener);
    },
    removeEventListener: (_type: string, listener: () => void) => {
      listeners.delete(listener);
    },
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => true,
  } as unknown as MediaQueryList;

  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: vi.fn(() => mediaQueryList),
  });

  return {
    setMatches(nextMatches: boolean) {
      matches = nextMatches;
      for (const listener of [...listeners]) listener();
    },
  };
}

describe("MobileBottomNav", () => {
  beforeEach(() => {
    pushMock.mockClear();
    localStorage.clear();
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
        value: originalMatchMedia,
      });
    }
  });

  it("does not render on desktop", () => {
    installMatchMedia(false);

    render(<MobileBottomNav />);

    expect(
      screen.queryByRole("navigation", { name: "نوار پایین موبایل" }),
    ).not.toBeInTheDocument();
  });

  it("renders search, cart, and icon-only theme toggle on mobile", async () => {
    installMatchMedia(true);
    const user = userEvent.setup();

    render(<MobileBottomNav />);

    const nav = screen.getByRole("navigation", {
      name: "نوار پایین موبایل",
    });
    const searchInput = within(nav).getByRole("combobox", {
      name: "جستجوی محصولات",
    });
    expect(searchInput).toBeInTheDocument();

    expect(
      within(nav).getByRole("link", { name: "سبد خرید" }),
    ).toHaveAttribute("href", "/cart");

    const themeButton = within(nav).getByRole("button", {
      name: "تغییر حالت روشن و تاریک",
    });
    expect(themeButton).toHaveTextContent("");
    expect(themeButton.querySelectorAll("svg")).toHaveLength(2);

    await user.click(themeButton);
    expect(document.documentElement).toHaveClass("dark");
    expect(localStorage.getItem("theme")).toBe("dark");
  });

  it("shows search results from the search box inside the bottom bar", async () => {
    installMatchMedia(true);
    const user = userEvent.setup();

    render(<MobileBottomNav />);

    const nav = screen.getByRole("navigation", {
      name: "نوار پایین موبایل",
    });
    await user.type(
      within(nav).getByRole("combobox", { name: "جستجوی محصولات" }),
      "شبدر",
    );

    expect(
      await within(nav).findByRole("link", {
        name: /آویز کلید شبدر شانس/,
      }),
    ).toHaveAttribute("href", "/products/lucky-clover-keychain");
  });

  it("appears when the viewport changes from desktop to mobile", () => {
    const media = installMatchMedia(false);

    render(<MobileBottomNav />);
    expect(
      screen.queryByRole("navigation", { name: "نوار پایین موبایل" }),
    ).not.toBeInTheDocument();

    act(() => media.setMatches(true));

    expect(
      screen.getByRole("navigation", { name: "نوار پایین موبایل" }),
    ).toBeInTheDocument();
  });
});
