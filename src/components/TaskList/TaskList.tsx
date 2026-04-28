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
    {
      id: "2",
      title: "Second Task",
      description: "Another example task",
      createdAt: new Date(),
      status: "in-progress",
      priority: "high",
    },
  ];

  return (
    <div>
      <h2>Task List</h2>

      {tasks.map((task) => (
        <div key={task.id}>
          <h3>{task.title}</h3>
          <p>{task.description}</p>
          <p>Status: {task.status}</p>
          <p>Priority: {task.priority}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default TaskList;