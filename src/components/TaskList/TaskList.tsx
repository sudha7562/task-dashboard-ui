import React from "react";
import { Task } from "../../types/Task";
import { TaskCard } from "../TaskCard/TaskCard";

interface TaskListProps {
  tasks: Task[];
  filterStatus?: Task["status"] | "all";
}

export const TaskList: React.FC<TaskListProps> = ({ tasks, filterStatus = "all" }) => {
  const filteredTasks =
    filterStatus === "all" ? tasks : tasks.filter((t) => t.status === filterStatus);

  if (filteredTasks.length === 0) {
    return <p className="task-list__empty" data-testid="empty-message">No tasks found.</p>;
  }

  return (
    <div className="task-list" data-testid="task-list">
      {filteredTasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
};
