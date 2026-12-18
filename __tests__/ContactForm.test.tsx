import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ContactForm from "@/components/ContactForm";

const submit = () => screen.getByRole("button", { name: /request investor deck/i });

describe("ContactForm", () => {
  it("shows every field with its label", () => {
    render(<ContactForm />);
    for (const label of ["Full name", "Email", "Country", "Phone", "Investor type", "Indicative range", "Message"]) {
      expect(screen.getByLabelText(label)).toBeInTheDocument();
    }
  });

  it("marks name, email, country and consent as required", () => {
    render(<ContactForm />);
    expect(screen.getByLabelText("Full name")).toBeRequired();
    expect(screen.getByLabelText("Email")).toBeRequired();
    expect(screen.getByLabelText("Country")).toBeRequired();
    expect(screen.getByRole("checkbox")).toBeRequired();
    expect(screen.getByLabelText("Phone")).not.toBeRequired();
  });

  it("does not submit while required fields are empty", async () => {
    render(<ContactForm />);
    await userEvent.click(submit());
    expect(screen.queryByText(/thank you/i)).not.toBeInTheDocument();
  });

  it("does not submit with an invalid email", async () => {
    render(<ContactForm />);
    await userEvent.type(screen.getByLabelText("Full name"), "Aqsa");
    await userEvent.type(screen.getByLabelText("Email"), "not-an-email");
    await userEvent.type(screen.getByLabelText("Country"), "Pakistan");
    await userEvent.click(screen.getByRole("checkbox"));
    await userEvent.click(submit());
    expect(screen.queryByText(/thank you/i)).not.toBeInTheDocument();
  });

  it("shows the thank-you message after a valid submit", async () => {
    render(<ContactForm />);
    await userEvent.type(screen.getByLabelText("Full name"), "Aqsa Tariq");
    await userEvent.type(screen.getByLabelText("Email"), "aqsa@example.com");
    await userEvent.type(screen.getByLabelText("Country"), "Pakistan");
    await userEvent.selectOptions(screen.getByLabelText("Investor type"), "Institution / Fund");
    await userEvent.click(screen.getByRole("checkbox"));
    await userEvent.click(submit());
    expect(screen.getByText(/thank you/i)).toBeInTheDocument();
    expect(screen.queryByLabelText("Full name")).not.toBeInTheDocument();
  });
});
