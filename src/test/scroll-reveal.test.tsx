import { act, render, screen } from "@testing-library/react";
import { ScrollReveal } from "@/components/ScrollReveal";

declare global {
  var __triggerIntersection: (isIntersecting: boolean) => void;
}

describe("ScrollReveal", () => {
  it("reveals content after intersecting the viewport", () => {
    render(
      <ScrollReveal>
        <div>Animated content</div>
      </ScrollReveal>,
    );

    const content = screen.getByText("Animated content").parentElement;
    expect(content).not.toBeNull();

    expect(content).toHaveClass("opacity-0");
    expect(content).toHaveClass("translate-y-8");

    act(() => {
      globalThis.__triggerIntersection(true);
    });

    expect(content).toHaveClass("opacity-100");
    expect(content).toHaveClass("translate-y-0");
  });
});
