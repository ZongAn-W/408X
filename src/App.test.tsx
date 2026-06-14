import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("App dashboard", () => {
  it("renders summary metrics from sample data", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: /408 admissions dashboard/i })).toBeInTheDocument();
    expect(screen.getByText(/matched schools/i)).toBeInTheDocument();
    expect(screen.getByText(/matched programs/i)).toBeInTheDocument();
    expect(screen.getByText(/408 programs/i)).toBeInTheDocument();
  });

  it("filters by 408-only toggle", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.selectOptions(screen.getByLabelText(/professional course/i), "yes");

    expect(screen.getByText(/showing 408 programs only/i)).toBeInTheDocument();
  });

  it("shows an empty state for an unmatched search", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText(/search programs/i), "no-school-has-this-name");

    expect(screen.getByText(/no matching programs/i)).toBeInTheDocument();
  });
});
