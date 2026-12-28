import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { products } from "@/app/data/products";
import { useCartStore } from "@/app/store/cartStore";
import { CartPage } from "@/app/_components/cart/CartPage";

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

const priceFormatter = new Intl.NumberFormat("fa-IR");
const productA = products[0];
const productB = products[1];

describe("CartPage", () => {
  beforeEach(async () => {
    localStorage.clear();
    useCartStore.setState({ items: {} });
    await useCartStore.persist.rehydrate();
  });

  it("shows the empty state with a link to the products page", () => {
    render(<CartPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "سبد خرید" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "سبد خرید تو خالیه" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "دیدن محصولات" })).toHaveAttribute(
      "href",
      "/products",
    );
  });

  it("renders cart items and the order summary from the store", () => {
    useCartStore.setState({
      items: { [productA.id]: 2, [productB.id]: 1 },
    });

    render(<CartPage />);

    const firstItem = screen.getByRole("listitem", { name: productA.name });
    expect(
      within(firstItem).getByRole("link", { name: productA.name }),
    ).toHaveAttribute("href", `/products/${productA.id}`);
    expect(
      within(firstItem).getByLabelText(`مشاهده ${productA.name}`),
    ).toHaveAttribute("href", `/products/${productA.id}`);
    expect(
      within(firstItem).getByText(priceFormatter.format(productA.price * 2)),
    ).toBeInTheDocument();

    const secondItem = screen.getByRole("listitem", { name: productB.name });
    expect(
      within(secondItem).getByText(priceFormatter.format(productB.price)),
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
  });

  it("updates item quantities and totals from the stepper buttons", async () => {
    const user = userEvent.setup();
    useCartStore.setState({ items: { [productA.id]: 1 } });
    render(<CartPage />);

    await user.click(
      screen.getByRole("button", {
        name: `افزایش تعداد ${productA.name}`,
      }),
    );

    expect(useCartStore.getState().items).toEqual({ [productA.id]: 2 });

    const item = screen.getByRole("listitem", { name: productA.name });
    expect(
      within(item).getByText(priceFormatter.format(productA.price * 2)),
    ).toBeInTheDocument();

    const summary = screen.getByRole("complementary", {
      name: "خلاصهٔ سفارش",
    });
    expect(within(summary).getByText("۲ عدد")).toBeInTheDocument();
    expect(
      within(summary).getByText(priceFormatter.format(productA.price * 2)),
    ).toBeInTheDocument();
  });

  it("removes an item from the cart", async () => {
    const user = userEvent.setup();
    useCartStore.setState({
      items: { [productA.id]: 1, [productB.id]: 1 },
    });
    render(<CartPage />);

    await user.click(
      screen.getByRole("button", {
        name: `حذف ${productA.name} از سبد خرید`,
      }),
    );

    expect(useCartStore.getState().items).toEqual({ [productB.id]: 1 });
    expect(
      screen.queryByRole("listitem", { name: productA.name }),
    ).not.toBeInTheDocument();

    const summary = screen.getByRole("complementary", {
      name: "خلاصهٔ سفارش",
    });
    expect(within(summary).getByText("۱ عدد")).toBeInTheDocument();
    expect(within(summary).getByText("۱ نوع")).toBeInTheDocument();
  });

  it("clears the whole cart and shows the empty state", async () => {
    const user = userEvent.setup();
    useCartStore.setState({ items: { [productA.id]: 2 } });
    render(<CartPage />);

    await user.click(screen.getByRole("button", { name: "خالی کردن سبد" }));

    expect(useCartStore.getState().items).toEqual({});
    expect(
      screen.getByRole("heading", { level: 2, name: "سبد خرید تو خالیه" }),
    ).toBeInTheDocument();
  });
});
