import type { Task } from "../../types";

function TaskList() {

  const tasks: Task[] = [
    {
      id: "1",
      title: "First Task",
      description: "This is a sample task",
      createdAt: new Date(),
      status: "pending",
      priority: "medium",
    },
  ];

  return <div>Task List</div>;
}

export default TaskList;