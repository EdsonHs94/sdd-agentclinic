import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import { app } from "../src/app";

describe("home page", () => {
  it("returns HTML with the clinic heading and a tagline", async () => {
    const response = await app.request("/");
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("text/html");
    expect(html).toContain("<h1>AgentClinic</h1>");
    expect(html).toMatch(/<main>[\s\S]*<p>[^<\s][^<]*<\/p>[\s\S]*<\/main>/);
  });

  it("renders one header, main, and footer in order", async () => {
    const html = await (await app.request("/")).text();

    for (const tag of ["header", "main", "footer"]) {
      expect(html.match(new RegExp(`<${tag}(?:\\s[^>]*)?>`, "g"))).toHaveLength(1);
    }
    expect(html.indexOf("<header>")).toBeLessThan(html.indexOf("<main>"));
    expect(html.indexOf("</header>")).toBeLessThan(html.indexOf("<main>"));
    expect(html.indexOf("</main>")).toBeLessThan(html.indexOf("<footer>"));
  });

  it("includes document metadata and links the stylesheet", async () => {
    const html = await (await app.request("/")).text();

    expect(html).toContain('<html lang="en">');
    expect(html).toContain('<meta charset="UTF-8"');
    expect(html).toContain('name="viewport" content="width=device-width, initial-scale=1.0"');
    expect(html).not.toMatch(/user-scalable\s*=\s*no|maximum-scale\s*=/i);
    expect(html).toContain("<title>AgentClinic</title>");
    expect(html).toContain('<link rel="stylesheet" href="/static/style.css"');
  });
});

describe("static files and routing", () => {
  it("serves the linked CSS file with a CSS content type", async () => {
    const response = await app.request("/static/style.css");

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("text/css");
    expect(await response.text()).toBe(await readFile("static/style.css", "utf8"));
  });

  it.each(["/missing", "/static/missing.css"])("returns 404 for %s", async (path) => {
    expect((await app.request(path)).status).toBe(404);
  });

  it("does not accept POST requests to the home page", async () => {
    expect((await app.request("/", { method: "POST" })).status).toBe(404);
  });
});
