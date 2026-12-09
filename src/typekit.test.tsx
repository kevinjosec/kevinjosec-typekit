import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup } from "@testing-library/react";
import {
  ButtonText, Caption, Heading, Label, LeadText, Overline, Paragraph, Subheading, Subtitle, Title, cn,
} from "./index";

afterEach(cleanup);

describe("typekit", () => {
  it("keeps the default heading levels", () => {
    render(
      <>
        <Heading>a</Heading>
        <Title>b</Title>
        <Subheading>c</Subheading>
        <Subtitle>d</Subtitle>
      </>,
    );
    expect(screen.getByText("a").tagName).toBe("H1");
    expect(screen.getByText("b").tagName).toBe("H1");
    expect(screen.getByText("c").tagName).toBe("H2");
    expect(screen.getByText("d").tagName).toBe("H3");
  });

  it("lets the heading level be chosen independently of size", () => {
    render(<Heading as="h4" size="4xl">x</Heading>);
    const el = screen.getByRole("heading", { level: 4 });
    expect(el.className).toContain("text-5xl");
  });

  it("associates Label with its input via htmlFor", () => {
    render(
      <>
        <Label htmlFor="email">Email</Label>
        <input id="email" />
      </>,
    );
    expect(screen.getByLabelText("Email").id).toBe("email");
  });

  it("forwards native props, aria and data attributes, and handlers", () => {
    let clicked = false;
    render(
      <Paragraph id="p" aria-live="polite" data-testid="para" lang="fr" onClick={() => (clicked = true)}>
        x
      </Paragraph>,
    );
    const el = screen.getByTestId("para");
    expect(el.id).toBe("p");
    expect(el.getAttribute("aria-live")).toBe("polite");
    expect(el.lang).toBe("fr");
    el.click();
    expect(clicked).toBe(true);
  });

  it("forwards refs on every component", () => {
    const cases = [
      [Heading, HTMLHeadingElement], [Title, HTMLHeadingElement], [Subheading, HTMLHeadingElement],
      [Subtitle, HTMLHeadingElement], [Paragraph, HTMLParagraphElement], [LeadText, HTMLParagraphElement],
      [Label, HTMLLabelElement], [Caption, HTMLSpanElement], [Overline, HTMLSpanElement], [ButtonText, HTMLSpanElement],
    ] as const;
    for (const [Component, Ctor] of cases) {
      const ref = createRef<HTMLElement>();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const C = Component as any;
      render(<C ref={ref}>r</C>);
      expect(ref.current).toBeInstanceOf(Ctor);
      cleanup();
    }
  });

  it("lets className override conflicting defaults", () => {
    render(
      <>
        <Paragraph className="text-lg">p</Paragraph>
        <Caption className="text-black">c</Caption>
      </>,
    );
    expect(screen.getByText("p").className).toBe("text-lg");
    expect(screen.getByText("c").className).toBe("text-xs text-black");
    expect(cn("text-base", false, "text-lg")).toBe("text-lg");
  });

  it("escapes children (no HTML injection)", () => {
    render(<Paragraph>{"<img src=x onerror=alert(1)>"}</Paragraph>);
    expect(document.querySelector("img")).toBeNull();
  });
});
