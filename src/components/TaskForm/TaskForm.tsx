type TaskFormProps = {
  addTask: (title: string) => void
}

function TaskForm({ addTask }: TaskFormProps) {
  return (
    <div>
      <input type="text" placeholder="Task title" />
      <button onClick={() => addTask("New Task")}>Add Task</button>
    </div>
  )
}

export default TaskForm