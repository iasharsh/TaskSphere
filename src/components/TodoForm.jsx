import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, selectTodos } from "../features/todo/todoSlice";
import { Plus, X } from "lucide-react";
import { toast } from "react-toastify";

export default function TodoForm() {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("General");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const dispatch = useDispatch();
  const todos = useSelector(selectTodos) || [];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    // Duplicate check
    const isDuplicate = todos.some(
      (t) => t.text.trim().toLowerCase() === text.trim().toLowerCase()
    );

    if (isDuplicate) {
      toast.warn("Todo already present");
      return;
    }

    dispatch(addTodo({ text, category, priority, dueDate }));
    toast.success("Todo added");

    setText("");
    setCategory("General");
    setPriority("Medium");
    setDueDate("");
  };

  const handleClear = () => {
    setText("");
    setCategory("General");
    setPriority("Medium");
    setDueDate("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
        <span className="h-5 w-1 rounded-full bg-green-500"></span>
        Add New Task
      </h2>

      {/* Task Input */}
      <div>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
          required
          className="
            w-full px-4.5 py-3 rounded-2xl
            bg-black/5 dark:bg-black/40
            border border-gray-300 dark:border-gray-700
            text-gray-900 dark:text-white
            placeholder-gray-500
            outline-none focus:border-green-400 focus:ring-1 focus:ring-green-400
            transition-all duration-200
          "
        />
      </div>

      {/* Category, Priority, Due Date Controls Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Category Selector */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 ml-1">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="
              w-full px-4 py-3 rounded-2xl
              bg-black/5 dark:bg-black/40
              border border-gray-300 dark:border-gray-700
              text-gray-900 dark:text-white
              outline-none focus:border-green-400
              cursor-pointer transition
            "
          >
            <option value="General">General</option>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Study">Study</option>
          </select>
        </div>

        {/* Priority Selector */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 ml-1">
            Priority
          </label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="
              w-full px-4 py-3 rounded-2xl
              bg-black/5 dark:bg-black/40
              border border-gray-300 dark:border-gray-700
              text-gray-900 dark:text-white
              outline-none focus:border-green-400
              cursor-pointer transition
            "
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        {/* Due Date Input */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 ml-1">
            Due Date
          </label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="
              w-full px-4 py-3 rounded-2xl
              bg-black/5 dark:bg-black/40
              border border-gray-300 dark:border-gray-700
              text-gray-900 dark:text-white
              outline-none focus:border-green-400
              transition
            "
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="
            flex-1 sm:flex-initial flex items-center justify-center gap-2
            px-6 py-3 rounded-2xl
            bg-green-500 text-black font-bold
            hover:bg-green-450 hover:scale-102
            transition-all duration-200 cursor-pointer
            shadow-lg shadow-green-500/20
          "
        >
          <Plus size={18} />
          Add Task
        </button>

        <button
          type="button"
          onClick={handleClear}
          className="
            flex items-center justify-center gap-2
            px-5 py-3 rounded-2xl
            bg-gray-200 dark:bg-gray-800
            text-gray-800 dark:text-gray-200 font-semibold
            hover:bg-gray-300 dark:hover:bg-gray-700
            transition-all duration-200 cursor-pointer
          "
        >
          <X size={18} />
          Clear
        </button>
      </div>
    </form>
  );
}
