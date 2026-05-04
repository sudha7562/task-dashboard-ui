import React from "react";
import { render, screen } from "@testing-library/react";
import { TaskCard } from "./TaskCard";
import { Task } from "../../types/Task";

const mockTask: Task = {
  id: "1",
  title: "Fix login bug",
  description: "Users cannot log in with SSO",
  status: "in-progress",
  priority: "high",
  assignee: "Alice",
};

describe("TaskCard", () => {
  it("renders the task title", () => {
    render(<TaskCard task={mockTask} />);
    expect(screen.getByText("Fix login bug")).toBeInTheDocument();
  });

  it("renders the task description", () => {
    render(<TaskCard task={mockTask} />);
    expect(screen.getByText("Users cannot log in with SSO")).toBeInTheDocument();
  });

  it("displays the priority badge", () => {
    render(<TaskCard task={mockTask} />);
    const badge = screen.getByTestId("priority-badge");
    expect(badge).toHaveTextContent("high");
  });

  it("shows the assignee name", () => {
    render(<TaskCard task={mockTask} />);
    expect(screen.getByText(/Alice/)).toBeInTheDocument();
  });
});
