import React from "react";
import { render, screen } from "@testing-library/react";
import { TaskList } from "./TaskList";
import { Task } from "../../types/Task";

const mockTasks: Task[] = [
  {
    id: "1",
    title: "Task A",
    description: "Description A",
    status: "todo",
    priority: "high",
    assignee: "Alice",
  },
  {
    id: "2",
    title: "Task B",
    description: "Description B",
    status: "done",
    priority: "low",
    assignee: "Bob",
  },
];

describe("TaskList", () => {
  it("renders all tasks when filter is 'all'", () => {
    render(<TaskList tasks={mockTasks} filterStatus="all" />);
    const cards = screen.getAllByTestId("task-card");
    expect(cards).toHaveLength(2);
  });

  it("shows empty message when no tasks match filter", () => {
    render(<TaskList tasks={mockTasks} filterStatus="in-progress" />);
    expect(screen.getByTestId("empty-message")).toHaveTextContent("No tasks found.");
  });
});
