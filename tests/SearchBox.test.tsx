import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { SearchBox } from "@/app/_components/header/SearchBox";

const { pushMock } = vi.hoisted(() => ({
  pushMock: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock }),
}));

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    onClick,
  }: {
    href: string;
    children: ReactNode;
    onClick?: () => void;
  }) => (
    <a href={href} onClick={onClick}>
      {children}
    </a>
  ),
}));

describe("SearchBox", () => {
  beforeEach(() => {
    pushMock.mockClear();
  });

  it("shows products matching the searched product name", async () => {
    const user = userEvent.setup();
    render(<SearchBox />);

    await user.type(screen.getByLabelText("جستجوی محصولات"), "شبدر");

    expect(
      screen.getByRole("link", { name: /آویز کلید شبدر شانس/ }),
    ).toHaveAttribute("href", "/products/lucky-clover-keychain");
  });

  it("shows products matching the searched category", async () => {
    const user = userEvent.setup();
    render(<SearchBox />);

    await user.type(screen.getByLabelText("جستجوی محصولات"), "گوشواره");

    expect(screen.getByText("۱۰ محصول")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /گوشواره ماه نقره‌ای/ }),
    ).toBeInTheDocument();
  });

  it("shows an empty state when no product matches", async () => {
    const user = userEvent.setup();
    render(<SearchBox />);

    await user.type(screen.getByLabelText("جستجوی محصولات"), "ناموجود");

    expect(screen.getByText("محصولی پیدا نشد")).toBeInTheDocument();
  });

  it("clears the query with the clear button", async () => {
    const user = userEvent.setup();
    render(<SearchBox />);

    const input = screen.getByLabelText("جستجوی محصولات");
    await user.type(input, "شبدر");
    await user.click(screen.getByRole("button", { name: "پاک کردن جستجو" }));

    expect(input).toHaveValue("");
    expect(screen.queryByText("نتیجه‌های جستجو")).not.toBeInTheDocument();
  });

  it("opens the first result on Enter", async () => {
    const user = userEvent.setup();
    render(<SearchBox />);

    const input = screen.getByLabelText("جستجوی محصولات");
    await user.type(input, "شبدر{Enter}");

    expect(pushMock).toHaveBeenCalledWith("/products/lucky-clover-keychain");
  });
});
