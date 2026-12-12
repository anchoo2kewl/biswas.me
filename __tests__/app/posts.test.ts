import { afterEach, expect, it, vi } from "vitest";
import { GET } from "@/app/api/posts/route";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

it("serves summaries without fetching article pages for missing images", async () => {
  vi.stubEnv("BLOG_API_TOKEN", "test");
  vi.stubEnv("BLOG_API_URL", "https://blog.example");
  const fetchPosts = vi.fn().mockResolvedValue(Response.json([{ title: "Post", link: "/blog/post" }]));
  vi.stubGlobal("fetch", fetchPosts);
  const response = await GET(new Request("https://example.org/api/posts?limit=1"));
  expect(await response.json()).toEqual([{ title: "Post", link: "https://blog.example/blog/post" }]);
  expect(fetchPosts).toHaveBeenCalledTimes(1);
  expect(fetchPosts.mock.calls[0][0]).toBe("https://blog.example/api/posts/formatted?limit=1");
});

it("fills a short formatted page from the blog without requesting article HTML", async () => {
  vi.stubEnv("BLOG_API_TOKEN", "test");
  vi.stubEnv("BLOG_API_URL", "https://blog.example");
  const fetchPosts = vi.fn()
    .mockResolvedValueOnce(Response.json([{ title: "One", link: "/blog/one" }]))
    .mockResolvedValueOnce(Response.json({ Posts: [{ Title: "Two", Slug: "two", Content: "More" }] }));
  vi.stubGlobal("fetch", fetchPosts);
  const response = await GET(new Request("https://example.org/api/posts?limit=2"));
  expect(await response.json()).toMatchObject([{ title: "One" }, { title: "Two", excerpt: "More" }]);
  expect(fetchPosts).toHaveBeenCalledTimes(2);
  expect(fetchPosts.mock.calls[1][0]).toBe("https://blog.example/api/posts/load-more?offset=1");
});
