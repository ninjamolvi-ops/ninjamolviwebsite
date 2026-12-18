import { render, screen, within } from "@testing-library/react";
import Home from "@/app/page";
import { WA_URL } from "@/lib/config";

const SECTION_IDS = ["thesis", "operations", "structure", "governance", "transparency", "faq", "contact"];

describe("Home page", () => {
  it("renders the hero headline and primary calls to action", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Invested with\s*discipline/);
    expect(screen.getAllByRole("link", { name: /claim your investor deck/i })[0]).toHaveAttribute("href", "#contact");
  });

  it("has a section for every nav link, so no anchor is broken", () => {
    const { container } = render(<Home />);
    SECTION_IDS.forEach((id) => expect(container.querySelector(`#${id}`)).not.toBeNull());
    const navLinks = within(screen.getByRole("navigation")).getAllByRole("link");
    navLinks.forEach((a) => {
      const id = a.getAttribute("href")!.slice(1);
      expect(container.querySelector(`#${id}`)).not.toBeNull();
    });
  });

  it("renders three partner tiers with one highlighted", () => {
    const { container } = render(<Home />);
    expect(container.querySelectorAll(".tier")).toHaveLength(3);
    expect(container.querySelectorAll(".tier.feat")).toHaveLength(1);
  });

  it("renders six FAQ items, each with a question and an answer", () => {
    const { container } = render(<Home />);
    const items = container.querySelectorAll("#faq details");
    expect(items).toHaveLength(6);
    items.forEach((d) => {
      expect(d.querySelector("summary")?.textContent).toBeTruthy();
      expect(d.querySelector("p")?.textContent).toBeTruthy();
    });
  });

  it("points every WhatsApp button to the configured link", () => {
    const { container } = render(<Home />);
    const wa = Array.from(container.querySelectorAll<HTMLAnchorElement>('a[href^="https://wa.me/"]'));
    expect(wa.length).toBeGreaterThan(5);
    wa.forEach((a) => {
      expect(a.getAttribute("href")).toBe(WA_URL);
      expect(a).toHaveAttribute("target", "_blank");
    });
  });

  it("includes the floating WhatsApp button, the contact form and the risk disclosure", () => {
    render(<Home />);
    expect(screen.getByLabelText(/chat with investor relations on whatsapp/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /request investor deck/i })).toBeInTheDocument();
    expect(screen.getByText(/mining carries real risk/i)).toBeInTheDocument();
  });

  it("shows the legal disclaimer in the footer with the current year", () => {
    render(<Home />);
    const footer = screen.getByRole("contentinfo");
    expect(footer).toHaveTextContent(String(new Date().getFullYear()));
    expect(footer).toHaveTextContent(/not an offer to sell/i);
  });
});
