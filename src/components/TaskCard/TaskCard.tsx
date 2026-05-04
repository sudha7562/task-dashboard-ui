import React from "react";
import { Task } from "../../types/Task";
import "./TaskCard.css";

interface TaskCardProps {
  task: Task;
}

const priorityColors: Record<Task["priority"], string> = {
  high: "#e74c3c",
  medium: "#f39c12",
  low: "#27ae60",
};

export const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  return (
    <div className={`task-card task-card--${task.status}`} data-testid="task-card">
      <div className="task-card__header">
        <h3 className="task-card__title">{task.title}</h3>
        <span
          className="task-card__priority"
          style={{ backgroundColor: priorityColors[task.priority] }}
          data-testid="priority-badge"
        >
          {task.priority}
        </span>
      </div>
      <p className="task-card__description">{task.description}</p>
      <div className="task-card__footer">
        <span className="task-card__assignee">👤 {task.assignee}</span>
        <span className="task-card__status">{task.status}</span>
      </div>
    </div>
  );
};
