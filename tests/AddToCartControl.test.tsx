import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CART_STORAGE_KEY, useCartStore } from "@/app/store/cartStore";
import { AddToCartControl } from "@/app/_components/cart/AddToCartControl";

const PRODUCT_ID = "lucky-clover-keychain";
const PRODUCT_NAME = "آویز کلید شبدر شانس";

function getQuantity() {
  return useCartStore.getState().items[PRODUCT_ID];
}

describe("AddToCartControl", () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: {} });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("turns the add button into a quantity stepper and persists the cart", async () => {
    const user = userEvent.setup();
    render(
      <AddToCartControl productId={PRODUCT_ID} productName={PRODUCT_NAME} />,
    );

    const addButton = screen.getByRole("button", { name: "افزودن به سبد" });
    await user.click(addButton);

    expect(addButton).not.toBeInTheDocument();
    expect(
      screen.getByRole("group", {
        name: `تعداد ${PRODUCT_NAME} در سبد خرید`,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("۱")).toBeInTheDocument();
    expect(getQuantity()).toBe(1);

    const stored = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) ?? "{}");
    expect(stored.state.items).toEqual({ [PRODUCT_ID]: 1 });
  });

  it("increments and decrements the quantity with the stepper buttons", async () => {
    const user = userEvent.setup();
    render(
      <AddToCartControl productId={PRODUCT_ID} productName={PRODUCT_NAME} />,
    );

    await user.click(screen.getByRole("button", { name: "افزودن به سبد" }));

    const increaseButton = screen.getByRole("button", {
      name: `افزایش تعداد ${PRODUCT_NAME}`,
    });
    const decreaseButton = screen.getByRole("button", {
      name: `کاهش تعداد ${PRODUCT_NAME}`,
    });

    await user.click(increaseButton);
    await user.click(increaseButton);
    expect(screen.getByText("۳")).toBeInTheDocument();
    expect(getQuantity()).toBe(3);

    await user.click(decreaseButton);
    expect(screen.getByText("۲")).toBeInTheDocument();
    expect(getQuantity()).toBe(2);
  });

  it("returns to the add button when the last item is removed", async () => {
    const user = userEvent.setup();
    render(
      <AddToCartControl productId={PRODUCT_ID} productName={PRODUCT_NAME} />,
    );

    await user.click(screen.getByRole("button", { name: "افزودن به سبد" }));
    await user.click(
      screen.getByRole("button", {
        name: `کاهش تعداد ${PRODUCT_NAME}`,
      }),
    );

    expect(
      screen.getByRole("button", { name: "افزودن به سبد" }),
    ).toBeInTheDocument();
    expect(getQuantity()).toBeUndefined();

    const stored = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) ?? "{}");
    expect(stored.state.items).toEqual({});
  });

  it("keeps adding to the cart while the increase button is held", () => {
    vi.useFakeTimers();
    render(
      <AddToCartControl productId={PRODUCT_ID} productName={PRODUCT_NAME} />,
    );

    fireEvent.click(screen.getByRole("button", { name: "افزودن به سبد" }));
    expect(getQuantity()).toBe(1);

    const increaseButton = screen.getByRole("button", {
      name: `افزایش تعداد ${PRODUCT_NAME}`,
    });

    fireEvent.pointerDown(increaseButton, {
      button: 0,
      pointerId: 1,
      pointerType: "mouse",
    });
    expect(getQuantity()).toBe(2);

    act(() => {
      vi.advanceTimersByTime(400);
    });
    act(() => {
      vi.advanceTimersByTime(120 * 3);
    });
    expect(getQuantity()).toBe(5);

    fireEvent.pointerUp(increaseButton, {
      button: 0,
      pointerId: 1,
      pointerType: "mouse",
    });
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(getQuantity()).toBe(5);

    const stored = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) ?? "{}");
    expect(stored.state.items).toEqual({ [PRODUCT_ID]: 5 });
  });

  it("keeps removing from the cart while the decrease button is held", () => {
    vi.useFakeTimers();
    useCartStore.setState({ items: { [PRODUCT_ID]: 4 } });
    render(
      <AddToCartControl productId={PRODUCT_ID} productName={PRODUCT_NAME} />,
    );

    const decreaseButton = screen.getByRole("button", {
      name: `کاهش تعداد ${PRODUCT_NAME}`,
    });

    fireEvent.pointerDown(decreaseButton, {
      button: 0,
      pointerId: 2,
      pointerType: "mouse",
    });
    expect(getQuantity()).toBe(3);

    act(() => {
      vi.advanceTimersByTime(400 + 120 * 5);
    });

    expect(getQuantity()).toBeUndefined();
    expect(
      screen.getByRole("button", { name: "افزودن به سبد" }),
    ).toBeInTheDocument();
  });

  it("supports keyboard activation of the stepper buttons", async () => {
    const user = userEvent.setup();
    useCartStore.setState({ items: { [PRODUCT_ID]: 1 } });
    render(
      <AddToCartControl productId={PRODUCT_ID} productName={PRODUCT_NAME} />,
    );

    const increaseButton = screen.getByRole("button", {
      name: `افزایش تعداد ${PRODUCT_NAME}`,
    });
    increaseButton.focus();
    await user.keyboard("{Enter}");

    expect(screen.getByText("۲")).toBeInTheDocument();
    expect(getQuantity()).toBe(2);
  });

  it("renders the detail variant with the same cart behavior", async () => {
    const user = userEvent.setup();
    render(
      <AddToCartControl
        productId={PRODUCT_ID}
        productName={PRODUCT_NAME}
        variant="detail"
      />,
    );

    await user.click(
      screen.getByRole("button", { name: "افزودن به سبد خرید" }),
    );
    expect(
      screen.getByRole("group", {
        name: `تعداد ${PRODUCT_NAME} در سبد خرید`,
      }),
    ).toBeInTheDocument();
    expect(getQuantity()).toBe(1);
  });
});
