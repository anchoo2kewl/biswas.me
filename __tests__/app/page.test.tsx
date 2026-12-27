import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor, act, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { AnchorHTMLAttributes, ImgHTMLAttributes } from "react";

const { fetchPosts } = vi.hoisted(() => ({ fetchPosts: vi.fn() }));
vi.mock("@/config", () => ({ default: { BLOG_VIEW_ALL_URL: "https://anshumanbiswas.com", RECAPTCHA_SITE_KEY: "test-site-key", API_URL: "/api/messages" } }));
vi.mock("@/lib/blog-api", () => ({ fetchBlogPosts: fetchPosts }));
vi.mock("next/link", () => ({ default: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props} /> }));
vi.mock("next/image", () => ({ default: (props: ImgHTMLAttributes<HTMLImageElement>) => <img {...props} alt={props.alt || ""} /> }));
vi.mock("next/script", () => ({ default: () => null }));
vi.mock("next/dynamic", () => ({ default: () => function MockPDF({ isOpen }: { isOpen: boolean }) { return isOpen ? <div data-testid="pdf-viewer">PDF Viewer</div> : null; } }));
import Home from "@/app/page";

beforeEach(() => { fetchPosts.mockReset().mockResolvedValue([]); });
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

async function renderHome() {
  const result = render(<Home />);
  await waitFor(() => expect(fetchPosts).toHaveBeenCalled());
  return result;
}

async function fillContact() {
  await userEvent.type(screen.getByLabelText("Name"), "Test Person");
  await userEvent.type(screen.getByLabelText("Email"), "test@example.com");
  await userEvent.type(screen.getByLabelText("Message"), "Hello");
}

describe("Engineering leadership homepage", () => {
  it("renders the hands-on positioning and resume links", async () => {
    await renderHome();
    expect(fetchPosts).toHaveBeenCalledWith(3);
    expect(screen.getByRole("link", { name: /Read the blog/ })).toHaveAttribute("href", "https://anshumanbiswas.com");
    expect(screen.getByText(/and CEO of/)).toHaveTextContent("AI Agent Lens");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Anshuman Biswas");
    expect(screen.getByRole("link", { name: "View résumé" })).toHaveAttribute("href", "/resume");
    expect(screen.getByRole("link", { name: /Download PDF/ })).toHaveAttribute("href", "/AnshumanBiswas.pdf");
  });
  it("restores the builder portrait and interactive career with the current team sizes", async () => {
    const { container } = await renderHome();
    expect(screen.getByRole("img", { name: "Anshuman Biswas on an autumn woodland path" })).toBeInTheDocument();
    expect(container.querySelector(".p-leadership")).not.toBeInTheDocument();
    for (const size of ["about 40 engineers", "about 15 engineers"]) expect(container.textContent).toContain(size);
    expect(screen.getByText("Patent-pending database security")).toBeInTheDocument();
    expect(screen.getByText(/Built the engineering team from scratch/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Explore Veeva Systems" })).toBeInTheDocument();
    expect(container.querySelectorAll(".t-card")).toHaveLength(7);
  });
  it("keeps the product, financial, lifestyle, and library portfolio", async () => {
    await renderHome();
    for (const name of ["FlagTGL", "AI Agent Lens", "TaskAI", "Nods", "Biswise", "Pingrly", "TickrAPI", "Folioworth", "LifeAI", "75 Hard", "Pool", "Learn", "Trading Pod", "Questrade Reserve", "go-ai", "go-wiki", "go-draw", "BuildMe"]) {
      expect(screen.getByText(name, { selector: "h3 a" })).toBeInTheDocument();
    }
    expect(screen.getByRole("link", { name: "Visit Nods" })).toHaveAttribute("href", "https://nods.fyi");
    expect(screen.getByRole("link", { name: "Visit Biswise" })).toHaveAttribute("href", "https://biswise.ca");
    expect(screen.getByRole("link", { name: "Visit LifeAI" })).toHaveAttribute("href", "https://lifeai.cc");
    expect(screen.getAllByText(/paying customers/).length).toBeGreaterThan(0);
  });
  it("lists each tool once with a public destination and a preview", async () => {
    await renderHome();
    const tools = screen.getByRole("region", { name: "Tools" });
    expect(tools.id).toBe("tools");
    expect(document.querySelectorAll('a[href="#tools"]')).toHaveLength(3);
    for (const [name, url] of Object.entries({
      Gate: "https://gate.biswise.ca",
      Nearglass: "https://nearglass.biswise.ca",
      Booth: "https://github.com/anchoo2kewl/booth/releases/latest",
      Awake: "https://github.com/anchoo2kewl/awake",
      BuildMe: "https://build.biswas.me",
      me: "https://github.com/anchoo2kewl/me",
      OpenClaw: "https://github.com/anchoo2kewl/openclaw",
    })) {
      const link = screen.getByText("Visit " + name);
      expect(tools).toContainElement(link);
      expect(link).toHaveAttribute("href", url);
      expect(tools).toContainElement(screen.getByLabelText("Preview " + name));
    }
  });
  it("opens the existing PDF viewer", async () => {
    await renderHome();
    await userEvent.click(screen.getByRole("button", { name: "View PDF resume" }));
    expect(screen.getByTestId("pdf-viewer")).toBeInTheDocument();
  });
  it("limits recent writing to three posts", async () => {
    fetchPosts.mockResolvedValue([1,2,3,4].map((n) => ({ title: `Post ${n}`, link: `https://example.com/${n}`, date: "2026-10-01", read_time: "5 min" })));
    await renderHome();
    await screen.findByText("Post 1 ↗");
    expect(screen.queryByText("Post 4 ↗")).not.toBeInTheDocument();
  });
  it("handles blog API failure gracefully", async () => {
    fetchPosts.mockRejectedValue(new Error("Offline")); await renderHome();
    expect(await screen.findByText("No blog posts available at the moment.")).toBeInTheDocument();
  });
  it("keeps required accessible contact fields", async () => {
    await renderHome();
    for (const label of ["Name", "Email", "Message"]) expect(screen.getByLabelText(label)).toBeRequired();
    expect(screen.getByLabelText("Email")).toHaveAttribute("type", "email");
  });
  it("submits the verified captcha token and resets on success", async () => {
    const send = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ status: "success" }) });
    vi.stubGlobal("fetch", send); await renderHome(); await fillContact();
    await act(async () => { await window.onSubmit("verified-token"); });
    expect(JSON.parse(send.mock.calls[0][1].body)).toEqual({ name: "Test Person", email: "test@example.com", message: "Hello", "g-recaptcha-response": "verified-token" });
    expect(await screen.findByText("Message sent successfully.")).toBeInTheDocument();
    expect(screen.getByLabelText("Name")).toHaveValue("");
  });
  it("does not send a message without a captcha token", async () => {
    const send = vi.fn(); vi.stubGlobal("fetch", send);
    await renderHome(); await fillContact();
    await act(async () => { await window.onSubmit(""); });
    expect(send).not.toHaveBeenCalled();
    expect(screen.getByText(/complete the security check/)).toBeInTheDocument();
  });
  it("explains a submit before the security check has loaded", async () => {
    const send = vi.fn(); vi.stubGlobal("fetch", send);
    await renderHome(); await fillContact();
    fireEvent.submit(screen.getByLabelText("Name").closest("form")!);
    expect(send).not.toHaveBeenCalled();
    expect(screen.getByText(/security check is still loading/)).toBeInTheDocument();
  });
  it("preserves the message and offers email after a server error", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    await renderHome(); await fillContact();
    await act(async () => { await window.onSubmit("verified-token"); });
    expect(screen.getByText(/There was an error sending your message/)).toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toHaveValue("Hello");
    expect(screen.getByRole("button", { name: "Send message" })).not.toBeDisabled();
  });
});
