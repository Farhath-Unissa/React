import { useState } from "react";

function Todo() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      text: "Complete Assignment",
      completed: false,
    },
  ]);

  const [newTask, setNewTask] = useState("");

  const handleChange = (event) => {
    setNewTask(event.target.value);
  };

  const handleAdd = () => {
    if (newTask.trim() !== "") {
      const task = {
        id: Date.now(),
        text: newTask,
        completed: false,
      };

      setTasks([...tasks, task]);
      setNewTask("");
    }
  };

  const handleCheck = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );

    setTasks(updatedTasks);
  };

  const handleDelete = (id) => {
    const updatedTasks = tasks.filter(
      (task) => task.id !== id
    );

    setTasks(updatedTasks);
  };

  return (
    <div className="todo-container">
      <h1>To Do List</h1>

      <input
        type="text"
        value={newTask}
        onChange={handleChange}
        placeholder="Enter Task"
      />

      <button onClick={handleAdd}>
        Add
      </button>

      {tasks.map((task) => (
        <div key={task.id}>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() =>
              handleCheck(task.id)
            }
          />

          <span
            className={
              task.completed ? "check" : ""
            }
          >
            {task.text}
          </span>

          <button
            onClick={() =>
              handleDelete(task.id)
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Todo;