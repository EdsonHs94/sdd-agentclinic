/** @jsxImportSource hono/jsx */
import { afterEach, describe, expect, it, vi } from "vitest";
import { Header } from "../src/components/Header";
import { Main } from "../src/components/Main";
import { Footer } from "../src/components/Footer";
import { Layout } from "../src/components/Layout";

afterEach(() => {
  vi.useRealTimers();
});

describe("layout components", () => {
  it("provides a home link in the header", () => {
    expect((<Header />).toString()).toBe('<header><a href="/">AgentClinic</a></header>');
  });

  it("renders children within the main landmark", () => {
    expect((<Main><p>Page content</p></Main>).toString()).toBe("<main><p>Page content</p></main>");
  });

  it("escapes text children", () => {
    const html = (<Main>{'<script>alert("test")</script>'}</Main>).toString();

    expect(html).toContain("&lt;script&gt;");
    expect(html).not.toContain("<script>");
  });

  it("uses the current year in the footer", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2032-06-15T12:00:00Z"));

    expect((<Footer />).toString()).toBe("<footer><p>© 2032 AgentClinic</p></footer>");
  });

  it("wraps page content in a single main element", () => {
    const html = (<Layout><h1>Example page</h1></Layout>).toString();

    expect(html).toContain("<main><h1>Example page</h1></main>");
    expect(html.match(/<main>/g)).toHaveLength(1);
  });
});
