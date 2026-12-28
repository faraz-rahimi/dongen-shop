import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { categories } from "@/app/data/categories";
import { CategoriesSection } from "@/app/_components/categories/CategoriesSection";

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
  }: {
    href: string;
    children: ReactNode;
  }) => <a href={href}>{children}</a>,
}));

describe("CategoriesSection", () => {
  it("links every category card to its category on the products page", () => {
    render(<CategoriesSection />);

    for (const category of categories) {
      const link = screen.getByRole("link", { name: new RegExp(category.name) });

      expect(link).toHaveAttribute(
        "href",
        `/products?category=${category.id}`,
      );
    }
  });

  it("shows all category names and descriptions", () => {
    render(<CategoriesSection />);

    for (const category of categories) {
      expect(screen.getByText(category.name)).toBeInTheDocument();
      expect(screen.getByText(category.description)).toBeInTheDocument();
    }
  });
});
