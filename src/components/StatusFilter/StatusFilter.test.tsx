import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { StatusFilter } from "./StatusFilter";

const defaultCounts = { all: 5, todo: 2, "in-progress": 2, done: 1 };

describe("StatusFilter", () => {
  it("renders all filter buttons", () => {
    render(
      <StatusFilter currentFilter="all" onFilterChange={jest.fn()} taskCounts={defaultCounts} />
    );
    expect(screen.getByTestId("filter-btn-all")).toBeInTheDocument();
    expect(screen.getByTestId("filter-btn-todo")).toBeInTheDocument();
    expect(screen.getByTestId("filter-btn-in-progress")).toBeInTheDocument();
    expect(screen.getByTestId("filter-btn-done")).toBeInTheDocument();
  });

  it("highlights the active filter button", () => {
    render(
      <StatusFilter currentFilter="todo" onFilterChange={jest.fn()} taskCounts={defaultCounts} />
    );
    const todoBtn = screen.getByTestId("filter-btn-todo");
    expect(todoBtn).toHaveClass("status-filter__btn--active");
  });

  it("calls onFilterChange when a button is clicked", () => {
    const handleChange = jest.fn();
    render(
      <StatusFilter currentFilter="all" onFilterChange={handleChange} taskCounts={defaultCounts} />
    );
    fireEvent.click(screen.getByTestId("filter-btn-done"));
    expect(handleChange).toHaveBeenCalledWith("done");
  });

  // NOTE: Tests intentionally missing:
  // - Does NOT test that task counts display correctly
  // - Does NOT test aria-pressed attribute for accessibility
  // - Does NOT test that clicking the already-active filter still triggers callback
  // - Does NOT test rendering with zero counts
});
