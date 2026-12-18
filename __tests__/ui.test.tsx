import { render, screen } from "@testing-library/react";
import { CtaBand, Ph, WaLink } from "@/components/ui";
import { WA_URL } from "@/lib/config";

describe("WaLink", () => {
  it("opens WhatsApp in a new tab, safely", () => {
    render(<WaLink>Chat</WaLink>);
    const a = screen.getByRole("link", { name: "Chat" });
    expect(a).toHaveAttribute("href", WA_URL);
    expect(a).toHaveAttribute("target", "_blank");
    expect(a).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });

  it("accepts a custom class", () => {
    render(<WaLink className="btn btn-ghost">Ask</WaLink>);
    expect(screen.getByRole("link", { name: "Ask" })).toHaveClass("btn", "btn-ghost");
  });
});

describe("Ph", () => {
  it("marks placeholder text with the ph class", () => {
    render(<Ph>[Range]</Ph>);
    expect(screen.getByText("[Range]")).toHaveClass("ph");
  });
});

describe("CtaBand", () => {
  it("renders heading, emphasis, text and its children", () => {
    render(
      <CtaBand title="Hello" em="world" text="Body copy">
        <button>Go</button>
      </CtaBand>
    );
    expect(screen.getByRole("heading", { level: 4 })).toHaveTextContent("Hello world");
    expect(screen.getByText("Body copy")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Go" })).toBeInTheDocument();
  });
});
