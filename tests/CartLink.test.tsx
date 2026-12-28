import { render, screen } from "@testing-library/react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useCartStore } from "@/app/store/cartStore";
import { CartLink } from "@/app/_components/header/CartLink";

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

describe("CartLink", () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: {} });
  });

  it("links to the cart page and hides the badge when the cart is empty", () => {
    render(<CartLink />);

    const link = screen.getByRole("link", { name: "سبد خرید" });
    expect(link).toHaveAttribute("href", "/cart");
    expect(screen.queryByText("۰")).not.toBeInTheDocument();
  });

  it("shows the total quantity of products in the badge", () => {
    useCartStore.setState({
      items: { "lucky-clover-keychain": 2, "star-phone-charm": 3 },
    });

    render(<CartLink />);

    expect(
      screen.getByRole("link", { name: "سبد خرید، ۵ محصول" }),
    ).toHaveAttribute("href", "/cart");
    expect(screen.getByText("۵")).toBeInTheDocument();
  });
});
