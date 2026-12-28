import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { products } from "@/app/data/products";
import ProductsPage from "@/app/products/page";

const { useSearchParamsMock } = vi.hoisted(() => ({
  useSearchParamsMock: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: useSearchParamsMock,
}));

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
  }: {
    href: string;
    children: ReactNode;
  }) => <a href={href}>{children}</a>,
}));

const countFormatter = new Intl.NumberFormat("fa-IR");

function getCategoryCheckbox(name: string) {
  return screen.getByRole("checkbox", { name: new RegExp(name) });
}

function getArticles() {
  return screen.queryAllByRole("article");
}

async function openCategoryFilter(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByText("دسته‌بندی‌ها"));
}

async function openPriceFilter(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByText("محدوده قیمت"));
}

describe("ProductsPage category filter", () => {
  beforeEach(() => {
    useSearchParamsMock.mockReturnValue(new URLSearchParams());
    vi.mocked(Element.prototype.scrollIntoView).mockClear();
  });

  it("shows all categories and products by default", () => {
    render(<ProductsPage />);

    expect(getArticles()).toHaveLength(products.length);
    for (const name of [
      "آویز کلید",
      "گوشواره",
      "گردنبند",
      "آویز موبایل",
      "دستبند",
    ]) {
      expect(
        screen.getByRole("heading", { level: 2, name }),
      ).toBeInTheDocument();
      expect(getCategoryCheckbox(name)).toBeChecked();
    }
  });

  it("filters out a category when its checkbox is unchecked", async () => {
    const user = userEvent.setup();
    render(<ProductsPage />);

    await openCategoryFilter(user);
    await user.click(getCategoryCheckbox("آویز کلید"));

    expect(getCategoryCheckbox("آویز کلید")).not.toBeChecked();
    expect(
      screen.queryByRole("heading", { level: 2, name: "آویز کلید" }),
    ).not.toBeInTheDocument();
    expect(getArticles()).toHaveLength(products.length - 10);
    expect(
      screen.getByRole("heading", { level: 2, name: "گوشواره" }),
    ).toBeInTheDocument();
  });

  it("deselects and reselects every category with the all checkbox", async () => {
    const user = userEvent.setup();
    render(<ProductsPage />);

    await openCategoryFilter(user);
    await user.click(getCategoryCheckbox("همه"));

    expect(getCategoryCheckbox("همه")).not.toBeChecked();
    expect(getArticles()).toHaveLength(0);
    expect(
      screen.getByText("هیچ دسته‌بندی‌ای انتخاب نشده"),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "نمایش همهٔ محصولات" }),
    );

    expect(getCategoryCheckbox("همه")).toBeChecked();
    expect(getArticles()).toHaveLength(products.length);
  });

  it("selects only the requested category from the category query param and scrolls to it", async () => {
    useSearchParamsMock.mockReturnValue(
      new URLSearchParams("category=necklace"),
    );
    const scrollSpy = vi.mocked(Element.prototype.scrollIntoView);

    render(<ProductsPage />);

    expect(getCategoryCheckbox("گردنبند")).toBeChecked();
    expect(getCategoryCheckbox("آویز کلید")).not.toBeChecked();
    expect(
      screen.getByRole("heading", { level: 2, name: "گردنبند" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { level: 2, name: "گوشواره" }),
    ).not.toBeInTheDocument();
    expect(getArticles()).toHaveLength(10);

    await waitFor(() => {
      expect(scrollSpy).toHaveBeenCalledWith({
        behavior: "smooth",
        block: "start",
      });
    });

    const heading = screen.getByRole("heading", {
      level: 2,
      name: "گردنبند",
    });
    const section = heading.closest("section");
    expect(section).not.toBeNull();
    expect(scrollSpy.mock.contexts).toContain(section);
  });

  it("ignores an unknown category query param", () => {
    useSearchParamsMock.mockReturnValue(
      new URLSearchParams("category=not-a-category"),
    );

    render(<ProductsPage />);

    expect(getArticles()).toHaveLength(products.length);
    expect(getCategoryCheckbox("همه")).toBeChecked();
    expect(Element.prototype.scrollIntoView).not.toHaveBeenCalled();
  });
});

describe("ProductsPage price range filter", () => {
  beforeEach(() => {
    useSearchParamsMock.mockReturnValue(new URLSearchParams());
    vi.mocked(Element.prototype.scrollIntoView).mockClear();
  });

  it("shows the price range boundaries from the product data", async () => {
    const user = userEvent.setup();
    render(<ProductsPage />);

    await openPriceFilter(user);

    expect(screen.getByLabelText("کمترین قیمت")).toHaveValue("155000");
    expect(screen.getByLabelText("بیشترین قیمت")).toHaveValue("520000");
    expect(screen.getByLabelText("از (تومان)")).toHaveValue("155000");
    expect(screen.getByLabelText("تا (تومان)")).toHaveValue("520000");
  });

  it("filters products when the maximum price is typed and committed", async () => {
    const user = userEvent.setup();
    render(<ProductsPage />);

    await openPriceFilter(user);
    const maxInput = screen.getByLabelText("تا (تومان)");
    await user.clear(maxInput);
    await user.type(maxInput, "200000");
    await user.tab();

    expect(maxInput).toHaveValue("200000");
    expect(screen.getByLabelText("بیشترین قیمت")).toHaveValue("200000");
    expect(getArticles()).toHaveLength(9);
    expect(
      screen.getByRole("heading", { level: 2, name: "آویز موبایل" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { level: 2, name: "گوشواره" }),
    ).not.toBeInTheDocument();
    expect(
      within(
        screen.getByRole("heading", { level: 2, name: "آویز موبایل" })
          .closest("section")!,
      ).getByText("۹ محصول"),
    ).toBeInTheDocument();
  });

  it("filters products when the minimum price is typed and committed", async () => {
    const user = userEvent.setup();
    render(<ProductsPage />);

    await openPriceFilter(user);
    const minInput = screen.getByLabelText("از (تومان)");
    await user.clear(minInput);
    await user.type(minInput, "500000");
    await user.tab();

    expect(minInput).toHaveValue("500000");
    expect(screen.getByLabelText("کمترین قیمت")).toHaveValue("500000");
    expect(getArticles()).toHaveLength(1);
    expect(
      screen.getByRole("heading", { level: 2, name: "گردنبند" }),
    ).toBeInTheDocument();
  });

  it("updates the range with the min and max sliders", async () => {
    const user = userEvent.setup();
    render(<ProductsPage />);

    await openPriceFilter(user);
    fireEvent.change(screen.getByLabelText("کمترین قیمت"), {
      target: { value: "500000" },
    });
    expect(screen.getByLabelText("از (تومان)")).toHaveValue("500000");
    expect(getArticles()).toHaveLength(1);

    fireEvent.change(screen.getByLabelText("بیشترین قیمت"), {
      target: { value: "510000" },
    });
    expect(screen.getByLabelText("تا (تومان)")).toHaveValue("510000");
    expect(getArticles()).toHaveLength(0);
    expect(
      screen.getByText("محصولی با این فیلترها پیدا نشد"),
    ).toBeInTheDocument();
  });

  it("clamps typed prices to the data range and slider order", async () => {
    const user = userEvent.setup();
    render(<ProductsPage />);

    await openPriceFilter(user);
    const minInput = screen.getByLabelText("از (تومان)");
    await user.clear(minInput);
    await user.type(minInput, "600000");
    await user.tab();

    expect(minInput).toHaveValue("520000");
    expect(screen.getByLabelText("بیشترین قیمت")).toHaveValue("520000");
    expect(getArticles()).toHaveLength(1);

    const maxInput = screen.getByLabelText("تا (تومان)");
    await user.clear(maxInput);
    await user.type(maxInput, "1000");
    await user.tab();

    expect(maxInput).toHaveValue("520000");
    expect(screen.getByLabelText("کمترین قیمت")).toHaveValue("520000");
  });

  it("resets category and price filters from the empty state button", async () => {
    const user = userEvent.setup();
    render(<ProductsPage />);

    await openPriceFilter(user);
    const minInput = screen.getByLabelText("از (تومان)");
    await user.clear(minInput);
    await user.type(minInput, "500000");
    await user.tab();
    const maxInput = screen.getByLabelText("تا (تومان)");
    await user.clear(maxInput);
    await user.type(maxInput, "510000");
    await user.tab();
    expect(getArticles()).toHaveLength(0);

    await user.click(
      screen.getByRole("button", { name: "نمایش همهٔ محصولات" }),
    );

    expect(minInput).toHaveValue("155000");
    expect(maxInput).toHaveValue("520000");
    expect(getArticles()).toHaveLength(products.length);
    expect(getCategoryCheckbox("همه")).toBeChecked();
    expect(
      screen.getByText(`${countFormatter.format(155000)} تومان`),
    ).toBeInTheDocument();
  });
});
