import { render, screen, within } from "@testing-library/react";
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

  it("selects programs from the results table", async () => {
    const user = userEvent.setup();
    render(<App />);

    const firstSelection = screen.getAllByRole("checkbox", { name: /select/i })[0];
    await user.click(firstSelection);

    const compareBar = screen.getByRole("complementary", { name: /selected programs/i });
    expect(within(compareBar).getByText(/1 selected/i)).toBeInTheDocument();
  });

  it("sorts table rows by school name", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.selectOptions(screen.getByLabelText(/sort results/i), "schoolName:asc");

    expect(screen.getByText(/sorted by school name/i)).toBeInTheDocument();
  });

  it("opens comparison after selecting two programs", async () => {
    const user = userEvent.setup();
    render(<App />);

    const checkboxes = screen.getAllByRole("checkbox", { name: /select/i });
    await user.click(checkboxes[0]);
    await user.click(checkboxes[1]);
    await user.click(screen.getByRole("button", { name: /compare selected programs/i }));

    expect(screen.getByRole("heading", { name: /program comparison/i })).toBeInTheDocument();
    expect(screen.getByText(/school information/i)).toBeInTheDocument();
    expect(screen.getByText(/^enrollment$/i)).toBeInTheDocument();
  });

  it("prevents comparing fewer than two programs", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getAllByRole("checkbox", { name: /select/i })[0]);

    expect(screen.getByRole("button", { name: /compare selected programs/i })).toBeDisabled();
    expect(screen.getByText(/select 1 more program/i)).toBeInTheDocument();
  });

  it("keeps the comparison selection capped at four programs", async () => {
    const user = userEvent.setup();
    render(<App />);

    const checkboxes = screen.getAllByRole("checkbox", { name: /select/i });
    await user.click(checkboxes[0]);
    await user.click(checkboxes[1]);
    await user.click(checkboxes[2]);
    await user.click(checkboxes[3]);
    await user.click(checkboxes[4]);

    const compareBar = screen.getByRole("complementary", { name: /selected programs/i });
    expect(within(compareBar).getByText(/4 selected/i)).toBeInTheDocument();
    expect(within(compareBar).getByText(/ready to compare 4 programs/i)).toBeInTheDocument();
  });
});
