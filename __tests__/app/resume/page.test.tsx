import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import Resume, { metadata } from "@/app/resume/page";
import profile from "@/lib/profile.json";

function renderResume() {
  const result = render(<Resume />);
  // jsdom 28 attempts to calculate selector specificity for @page, which has
  // no selector, and throws during getByRole. Keep all screen styles intact;
  // validate the print rule below and page layout/pagination in Chromium.
  result.container.querySelectorAll("style").forEach((style) => {
    style.textContent = (style.textContent || "").replace(/@page\s*\{[^}]*\}/g, "");
  });
  return result;
}

describe("Shared one-page resume", () => {
  it("has resume-specific metadata and canonical URL", () => {
    expect(metadata.title).toContain("Anshuman Biswas");
    expect(metadata.alternates?.canonical).toBe("/resume");
  });
  it("renders the two-column sheet with contact, skills, and education", () => {
    const { container } = renderResume();
    expect(container.querySelector(".r-sheet")).toBeInTheDocument();
    expect(container.querySelector(".r-aside")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(profile.name);
    for (const title of ["About", "Skills", "Education", "Experience", "Security and AI"]) {
      expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
    }
    expect(screen.getByText("PhD, Electrical & Computer Engineering")).toBeInTheDocument();
  });
  it("includes leadership scale and the patent contribution, without personal projects", () => {
    renderResume();
    for (const phrase of ["~40 engineers", "~15-engineer organization", "~70 engineers", "patent-pending database-security technology"]) {
      expect(screen.getByText(phrase)).toBeInTheDocument();
    }
    expect(screen.getByText(/Senior Software Engineer \(2017\); Engineering Manager/)).toBeInTheDocument();
    expect(screen.queryByText(/FlagTGL|LifeAI|TaskAI/)).not.toBeInTheDocument();
  });
  it("links every company except Nearest.com, and the named products", () => {
    renderResume();
    for (const { company, url } of profile.experience) {
      if (company === "Nearest.com") expect(screen.queryByRole("link", { name: company })).not.toBeInTheDocument();
      else expect(screen.getByRole("link", { name: company })).toHaveAttribute("href", url);
    }
    for (const [name, url] of Object.entries(profile.noteLinks)) {
      expect(screen.getByRole("link", { name })).toHaveAttribute("href", url);
    }
  });
  it("keeps downloadable artifacts and print styles available", () => {
    renderResume();
    expect(screen.getByRole("link", { name: /Download PDF/ })).toHaveAttribute("href", "/AnshumanBiswas.pdf");
    const html = readFileSync(join(process.cwd(), "public/resume.html"), "utf8");
    expect(html).toContain("@page{size:Letter;margin:0}");
    expect(html).toContain("max-width:620px");
    const pdf = readFileSync(join(process.cwd(), "public/AnshumanBiswas.pdf"));
    expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
  });
});
