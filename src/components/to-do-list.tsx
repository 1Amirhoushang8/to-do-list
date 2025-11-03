import React, { useState } from "react";

const ToDo = () => {
  const [tasks, setTasks] = useState([
    "Take a shower",
    "Eat breakfast",
    "Go to the gym",
  ]);
  const [doneTasks, setDoneTasks] = useState<string[]>([]);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, newTask]);
    setNewTask("");
  };

  const deleteTask = (index: number) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  const markAsDone = (index: number) => {
    const completedTask = tasks[index];
    setDoneTasks([completedTask, ...doneTasks]);
    deleteTask(index);
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-white px-4 py-10">
      <h1 className="text-4xl font-bold mb-6 tracking-wide text-amber-300 drop-shadow-md">
        Things You Have To Do!
      </h1>

      {/* Input Section */}
      <div className="flex items-center space-x-3 mb-8 w-full max-w-md">
        <input
          type="text"
          placeholder="Enter your task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="flex-grow px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-md"
        />
        <button
          onClick={addTask}
          className="bg-amber-500 hover:bg-amber-400 text-gray-900 font-semibold px-5 py-3 rounded-xl transition-all duration-300 shadow-lg hover:scale-105 active:scale-95"
        >
          Add
        </button>
      </div>

      {/* Active Tasks */}
      <ul className="space-y-3 w-full max-w-md mb-10">
        {tasks.map((task, index) => (
          <li
            key={index}
            className="flex justify-between items-center bg-white/10 backdrop-blur-md border border-white/10 rounded-xl px-5 py-3 shadow-md hover:shadow-lg hover:bg-white/20 transition-all duration-300"
          >
            <span className="text-lg font-medium text-gray-100">{task}</span>
            <div className="flex space-x-3">
              <button
                onClick={() => markAsDone(index)}
                className="bg-green-500 hover:bg-green-400 text-gray-900 font-bold px-3 py-1 rounded-lg transition-transform hover:scale-110"
              >
                ✓
              </button>
              <button
                onClick={() => deleteTask(index)}
                className="bg-gray-800 hover:bg-gray-500 text-gray-900 font-bold px-3 py-1 rounded-lg transition-transform hover:scale-110"
              >
                ✖
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Done Tasks */}
      <div className="w-full max-w-md">
        <h2 className="text-2xl font-semibold mb-4 text-emerald-400">
          Tasks You’ve Done
        </h2>
        {doneTasks.length === 0 ? (
          <p className="text-gray-400 italic">No tasks done yet!</p>
        ) : (
          <ul className="space-y-3">
            {doneTasks.map((task, index) => (
              <li
                key={index}
                className="bg-emerald-800/40 border border-emerald-700/40 rounded-xl px-5 py-3 shadow-md text-emerald-300 font-medium italic line-through"
              >
                {task}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ToDo;
