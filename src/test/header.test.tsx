import { fireEvent, render, screen } from "@testing-library/react";
import Header from "@/components/Header";
import { NAV_LINKS } from "@/config/navigation";

describe("Header", () => {
  it("renders the configured navigation links", () => {
    render(<Header />);

    NAV_LINKS.forEach((link) => {
      expect(screen.getAllByRole("link", { name: link.label })[0]).toHaveAttribute("href", link.href);
    });
  });

  it("toggles the mobile menu and closes it after selecting a link", () => {
    render(<Header />);

    const toggle = screen.getByRole("button", { name: /toggle menu/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(document.getElementById("mobile-navigation")).not.toBeInTheDocument();

    fireEvent.click(toggle);

    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(document.getElementById("mobile-navigation")).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole("link", { name: "About" })[1]);

    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });
});
