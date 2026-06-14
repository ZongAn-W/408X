import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("App dashboard", () => {
  it("renders summary metrics from sample data", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: /408 招生看板/i })).toBeInTheDocument();
    const summary = screen.getByRole("region", { name: /汇总指标/i });
    expect(within(summary).getByText(/匹配院校/i)).toBeInTheDocument();
    expect(within(summary).getByText(/匹配专业/i)).toBeInTheDocument();
    expect(within(summary).getByText(/408 专业/i)).toBeInTheDocument();
  });

  it("filters by 408-only toggle", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.selectOptions(screen.getByLabelText(/专业课/i), "yes");

    expect(screen.getByText(/仅显示 408 专业/i)).toBeInTheDocument();
  });

  it("shows an empty state for an unmatched search", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText(/搜索院校或专业/i), "no-school-has-this-name");

    expect(screen.getByText(/没有匹配的专业/i)).toBeInTheDocument();
  });

  it("selects programs from the results table", async () => {
    const user = userEvent.setup();
    render(<App />);

    const firstSelection = screen.getAllByRole("checkbox", { name: /选择/i })[0];
    await user.click(firstSelection);

    const compareBar = screen.getByRole("complementary", { name: /已选专业/i });
    expect(within(compareBar).getByText(/已选 1 个/i)).toBeInTheDocument();
  });

  it("sorts table rows by school name", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.selectOptions(screen.getByLabelText(/结果排序/i), "schoolName:asc");

    expect(screen.getByText(/当前按院校名称排序/i)).toBeInTheDocument();
  });

  it("opens comparison after selecting two programs", async () => {
    const user = userEvent.setup();
    render(<App />);

    const checkboxes = screen.getAllByRole("checkbox", { name: /选择/i });
    await user.click(checkboxes[0]);
    await user.click(checkboxes[1]);
    await user.click(screen.getByRole("button", { name: /对比已选专业/i }));

    expect(screen.getByRole("heading", { name: /专业对比/i })).toBeInTheDocument();
    expect(screen.getByText(/院校信息/i)).toBeInTheDocument();
    expect(screen.getByText(/^招生计划$/i)).toBeInTheDocument();
  });

  it("prevents comparing fewer than two programs", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getAllByRole("checkbox", { name: /选择/i })[0]);

    expect(screen.getByRole("button", { name: /对比已选专业/i })).toBeDisabled();
    expect(screen.getByText(/再选择 1 个专业/i)).toBeInTheDocument();
  });

  it("keeps the comparison selection capped at four programs", async () => {
    const user = userEvent.setup();
    render(<App />);

    const checkboxes = screen.getAllByRole("checkbox", { name: /选择/i });
    await user.click(checkboxes[0]);
    await user.click(checkboxes[1]);
    await user.click(checkboxes[2]);
    await user.click(checkboxes[3]);
    await user.click(checkboxes[4]);

    const compareBar = screen.getByRole("complementary", { name: /已选专业/i });
    expect(within(compareBar).getByText(/已选 4 个/i)).toBeInTheDocument();
    expect(within(compareBar).getByText(/可对比 4 个专业/i)).toBeInTheDocument();
  });
});
