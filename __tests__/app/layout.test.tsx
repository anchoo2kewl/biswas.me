import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("next/font/local", () => ({ default: () => ({ variable: "font-mock" }) }));
vi.mock("@/components/theme-provider", () => ({
  ThemeProvider: ({ children }: { children: React.ReactNode }) => <div data-testid="theme-provider">{children}</div>,
}));
vi.mock("../styles/globals.css", () => ({}));
import RootLayout, { metadata } from "@/app/layout";

describe("RootLayout", () => {
  it("renders children inside ThemeProvider", () => {
    render(<RootLayout><div>Test Content</div></RootLayout>);
    expect(screen.getByText("Test Content")).toBeInTheDocument();
    expect(screen.getByTestId("theme-provider")).toBeInTheDocument();
  });
  it("gives every portrait to search engines with the name", () => {
    const { container } = render(<RootLayout><div /></RootLayout>);
    const person = JSON.parse(container.querySelector('script[type="application/ld+json"]')!.innerHTML);
    expect(person.image).toHaveLength(4);
    for (const image of person.image) expect(image.name).toBe("Anshuman Biswas");
  });
  it("exports engineering leadership metadata", () => {
    expect(metadata.title).toBe("Anshuman Biswas | VP of Engineering at Elastio & CEO of AI Agent Lens");
    expect(metadata.description).toContain("VP of Engineering");
    expect(metadata.description).toContain("cybersecurity");
    expect(metadata.alternates?.canonical).toBe("/");
  });
});
