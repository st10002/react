import React, { useState } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [todos, setTodos] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === "") return alert("Please enter a title!");
    const newTodo = {
      id: Date.now(),
      title,
      desc,
      completed: false,
    };
    setTodos([newTodo, ...todos]);
    setTitle("");
    setDesc("");
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <>
      <h1 className="text-4xl font-bold text-center bg-green-300 py-4">
        Todo App
      </h1>

      <div className="flex flex-col items-center mt-8">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md"
        >
          <div className="mb-4">
            <label className="block font-medium mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-400 outline-none"
            />
          </div>

          <div className="mb-4">
            <label className="block font-medium mb-1">Description</label>
            <textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Enter task description (optional)"
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-green-400 outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-md"
          >
            Add Task
          </button>
        </form>
      </div>

      <div className="py-8">
        <h2 className="text-center text-3xl font-bold py-4">All Todos</h2>

        {todos.length === 0 ? (
          <p className="text-center text-gray-500">No todos yet</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 px-6">
            {todos.map((todo) => (
              <div
                key={todo.id}
                className={`max-w-xs border p-4 flex flex-col items-start gap-2 rounded-xl shadow-sm ${
                  todo.completed ? "bg-green-50" : "bg-white"
                }`}
              >
                <p
                  className={`text-xl font-semibold ${
                    todo.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {todo.title}
                </p>

                {todo.desc && (
                  <p
                    className={`text-neutral-600 ${
                      todo.completed ? "line-through text-gray-400" : ""
                    }`}
                  >
                    {todo.desc}
                  </p>
                )}

                <div className="flex gap-2 mt-2 flex-wrap">
                  <button
                    onClick={() => handleDelete(todo.id)}
                    className="font-bold border border-red-500 text-red-500 bg-red-100 py-2 px-4 rounded-sm hover:bg-red-200"
                  >
                    Delete
                  </button>

                  <button
                    onClick={() => handleComplete(todo.id)}
                    className={`font-bold border border-green-500 text-green-500 bg-green-100 py-2 px-4 rounded-sm hover:bg-green-200 ${
                      todo.completed ? "opacity-70" : ""
                    }`}
                  >
                    {todo.completed ? "Completed ✅" : "Mark as Complete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default App;
