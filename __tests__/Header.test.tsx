import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Header from "@/components/Header";

describe("Header", () => {
  it("renders the brand and all six nav links", () => {
    render(<Header />);
    const nav = screen.getByRole("navigation");
    expect(nav.querySelectorAll("a")).toHaveLength(6);
    expect(screen.getByRole("link", { name: "Investor Access" })).toHaveAttribute("href", "#contact");
  });

  it("toggles the mobile menu", async () => {
    render(<Header />);
    const nav = screen.getByRole("navigation");
    expect(nav).not.toHaveClass("open");
    await userEvent.click(screen.getByRole("button", { name: "Menu" }));
    expect(nav).toHaveClass("open");
    await userEvent.click(screen.getByRole("button", { name: "Menu" }));
    expect(nav).not.toHaveClass("open");
  });

  it("closes the mobile menu after choosing a link", async () => {
    render(<Header />);
    const nav = screen.getByRole("navigation");
    await userEvent.click(screen.getByRole("button", { name: "Menu" }));
    await userEvent.click(screen.getByRole("link", { name: "Thesis" }));
    expect(nav).not.toHaveClass("open");
  });

  it("adds the 'scrolled' class after scrolling past 30px", () => {
    render(<Header />);
    const header = screen.getByRole("banner");
    expect(header).not.toHaveClass("scrolled");
    Object.defineProperty(window, "scrollY", { value: 100, configurable: true });
    fireEvent.scroll(window);
    expect(header).toHaveClass("scrolled");
    Object.defineProperty(window, "scrollY", { value: 0, configurable: true });
    fireEvent.scroll(window);
    expect(header).not.toHaveClass("scrolled");
  });

  it("removes its scroll listener on unmount", () => {
    const remove = jest.spyOn(window, "removeEventListener");
    const { unmount } = render(<Header />);
    unmount();
    expect(remove).toHaveBeenCalledWith("scroll", expect.any(Function));
    remove.mockRestore();
  });
});
