import React from "react";
import { Task } from "../../types/Task";
import "./StatusFilter.css";

type StatusOption = Task["status"] | "all";

interface StatusFilterProps {
  currentFilter: StatusOption;
  onFilterChange: (status: StatusOption) => void;
  taskCounts: Record<StatusOption, number>;
}

const STATUS_LABELS: Record<StatusOption, string> = {
  all: "All",
  todo: "To Do",
  "in-progress": "In Progress",
  done: "Done",
};

export const StatusFilter: React.FC<StatusFilterProps> = ({
  currentFilter,
  onFilterChange,
  taskCounts,
}) => {
  const options: StatusOption[] = ["all", "todo", "in-progress", "done"];

  return (
    <div className="status-filter" data-testid="status-filter" role="toolbar" aria-label="Filter tasks by status">
      {options.map((status) => (
        <button
          key={status}
          className={`status-filter__btn ${currentFilter === status ? "status-filter__btn--active" : ""}`}
          onClick={() => onFilterChange(status)}
          data-testid={`filter-btn-${status}`}
          aria-pressed={currentFilter === status}
        >
          {STATUS_LABELS[status]}
          <span className="status-filter__count" data-testid={`count-${status}`}>
            {taskCounts[status]}
          </span>
        </button>
      ))}
    </div>
  );
};
