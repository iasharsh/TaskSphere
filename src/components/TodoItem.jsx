import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { 
  toggleTodo, 
  deleteTodo, 
  updateTodo,
  selectTodos
} from "../features/todo/todoSlice";
import { Check, Edit3, Trash2, Save, Calendar, AlertTriangle, X, Play } from "lucide-react";
import { toast } from "react-toastify";

export default function TodoItem({ todo }) {
  const dispatch = useDispatch();
  const todos = useSelector(selectTodos) || [];

  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);
  const [category, setCategory] = useState(todo.category || "General");
  const [priority, setPriority] = useState(todo.priority || "Medium");
  const [dueDate, setDueDate] = useState(todo.dueDate || "");
  const [status, setStatus] = useState(todo.status || "Active");

  // Sync state variables if todo changes externally
  useEffect(() => {
    setText(todo.text);
    setCategory(todo.category || "General");
    setPriority(todo.priority || "Medium");
    setDueDate(todo.dueDate || "");
    setStatus(todo.status || "Active");
  }, [todo]);

  const handleUpdate = () => {
    if (!text.trim()) return;

    // Duplicate check excluding current todo id
    const isDuplicate = todos.some(
      (t) => t.id !== todo.id && t.text.trim().toLowerCase() === text.trim().toLowerCase()
    );

    if (isDuplicate) {
      toast.warn("Todo already present");
      return;
    }

    dispatch(
      updateTodo({
        id: todo.id,
        text,
        category,
        priority,
        dueDate,
        status,
      })
    );
    toast.success("Todo updated");
    setIsEditing(false);
  };

  const handleCancel = () => {
    setText(todo.text);
    setCategory(todo.category || "General");
    setPriority(todo.priority || "Medium");
    setDueDate(todo.dueDate || "");
    setStatus(todo.status || "Active");
    setIsEditing(false);
  };

  const handleToggle = () => {
    dispatch(toggleTodo(todo.id));
    if (!todo.completed) {
      toast.success("Todo completed");
    } else {
      toast.info("Todo marked as active");
    }
  };

  const handleDelete = () => {
    dispatch(deleteTodo(todo.id));
    toast.error("Todo deleted");
  };

  const handleCycleStatus = () => {
    const cycle = {
      Active: "Reviewing",
      Reviewing: "Completed",
      Completed: "Active",
    };
    const nextStatus = cycle[todo.status || "Active"];
    dispatch(
      updateTodo({
        id: todo.id,
        status: nextStatus,
      })
    );
    toast.info(`Status set to ${nextStatus}`);
  };

  // Check if overdue
  const isOverdue =
    todo.dueDate &&
    !todo.completed &&
    new Date(todo.dueDate) < new Date(new Date().setHours(0, 0, 0, 0));

  // Badge styles helper
  const getPriorityStyle = (pri) => {
    switch (pri) {
      case "High":
        return "bg-red-500/10 text-red-500 dark:text-red-400 border border-red-500/20";
      case "Medium":
        return "bg-amber-500/10 text-amber-500 dark:text-amber-400 border border-amber-500/20";
      case "Low":
      default:
        return "bg-blue-500/10 text-blue-500 dark:text-blue-400 border border-blue-500/20";
    }
  };

  const getCategoryStyle = (cat) => {
    switch (cat) {
      case "Work":
        return "bg-purple-500/10 text-purple-505 dark:text-purple-400 border border-purple-500/20";
      case "Personal":
        return "bg-pink-500/10 text-pink-505 dark:text-pink-400 border border-pink-500/20";
      case "Study":
        return "bg-indigo-500/10 text-indigo-505 dark:text-indigo-400 border border-indigo-500/20";
      case "General":
      default:
        return "bg-slate-500/10 text-slate-505 dark:text-slate-400 border border-slate-505/20";
    }
  };

  const getStatusStyle = (st) => {
    switch (st) {
      case "Completed":
        return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20";
      case "Reviewing":
        return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20";
      case "Active":
      default:
        return "bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20";
    }
  };

  return (
    <div
      className={`
        rounded-2xl border transition-all duration-300 w-full text-left
        p-4.5
        ${
          todo.completed
            ? "bg-white/40 dark:bg-black/20 border-slate-200 dark:border-white/5 opacity-75"
            : "bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 shadow-sm hover:shadow-md hover:translate-y-[-1px]"
        }
      `}
    >
      {isEditing ? (
        <div className="flex flex-col gap-3.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-green-600 dark:text-green-400">Edit Task</h3>
            <button
              onClick={handleCancel}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-white"
            >
              <X size={16} />
            </button>
          </div>
          
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="
              w-full px-3 py-2 rounded-xl
              bg-black/5 dark:bg-black/40
              border border-gray-300 dark:border-gray-700
              text-gray-900 dark:text-white
              outline-none focus:border-green-400
              transition text-sm
            "
            placeholder="Task title..."
          />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] text-gray-500 dark:text-gray-400 mb-1 font-semibold uppercase">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-2 py-1.5 rounded-lg bg-black/5 dark:bg-black/40 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white outline-none text-xs focus:border-green-400"
              >
                <option value="General">General</option>
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>
                <option value="Study">Study</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] text-gray-500 dark:text-gray-400 mb-1 font-semibold uppercase">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-2 py-1.5 rounded-lg bg-black/5 dark:bg-black/40 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white outline-none text-xs focus:border-green-400"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] text-gray-500 dark:text-gray-400 mb-1 font-semibold uppercase">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-2 py-1.5 rounded-lg bg-black/5 dark:bg-black/40 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white outline-none text-xs focus:border-green-400"
              >
                <option value="Active">Active</option>
                <option value="Reviewing">Reviewing</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] text-gray-500 dark:text-gray-400 mb-1 font-semibold uppercase">Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-2 py-1.5 rounded-lg bg-black/5 dark:bg-black/40 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white outline-none text-xs focus:border-green-400"
              />
            </div>
          </div>

          <div className="flex gap-2 justify-end pt-1">
            <button
              onClick={handleUpdate}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-500 text-black font-semibold hover:bg-green-400 transition text-xs cursor-pointer"
            >
              <Save size={13} />
              Save
            </button>
            <button
              onClick={handleCancel}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 font-semibold hover:bg-gray-300 dark:hover:bg-gray-700 transition text-xs cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          
          <div className="flex items-start gap-2.5">
            {/* Checkbox */}
            <button
              onClick={handleToggle}
              className={`
                mt-1.2 w-5 h-5 rounded-md flex items-center justify-center
                border-2 transition-all shrink-0 cursor-pointer
                ${
                  todo.completed
                    ? "bg-green-500 border-green-500 shadow-sm"
                    : "border-gray-400 dark:border-gray-650 hover:border-green-400"
                }
              `}
            >
              {todo.completed && (
                <Check size={12} className="text-black stroke-[3px]" />
              )}
            </button>

            {/* Todo Title */}
            <div className="min-w-0 flex-1">
              <span
                className={`
                  block text-sm font-semibold leading-snug break-words
                  ${
                    todo.completed
                      ? "line-through text-gray-400 dark:text-gray-500"
                      : "text-gray-900 dark:text-slate-100"
                  }
                `}
              >
                {todo.text}
              </span>
            </div>
          </div>

          {/* Badges and actions row */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-slate-100 dark:border-white/5">
            <div className="flex flex-wrap gap-1.5 items-center">
              {/* Category tag */}
              <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold uppercase tracking-wider ${getCategoryStyle(todo.category)}`}>
                {todo.category || "General"}
              </span>

              {/* Priority tag */}
              <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold uppercase tracking-wider ${getPriorityStyle(todo.priority)}`}>
                {todo.priority || "Medium"}
              </span>

              {/* Status Clickable cycling tag */}
              <button
                onClick={handleCycleStatus}
                className={`text-[10px] px-2 py-0.5 rounded-md font-bold uppercase tracking-wider cursor-pointer hover:opacity-80 transition ${getStatusStyle(todo.status)}`}
                title="Click to cycle status"
              >
                {todo.status || "Active"}
              </button>

              {/* Due Date Indicator */}
              {todo.dueDate && (
                <span
                  className={`
                    inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-md font-bold border uppercase tracking-wider
                    ${
                      isOverdue
                        ? "bg-red-500/10 text-red-500 border-red-500/20 animate-pulse"
                        : "bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 border-gray-250 dark:border-white/5"
                    }
                  `}
                >
                  <Calendar size={10} />
                  {todo.dueDate}
                </span>
              )}

              {/* Overdue Alert */}
              {isOverdue && (
                <span className="flex items-center gap-0.5 text-[9px] font-bold text-red-500 uppercase tracking-widest animate-pulse">
                  <AlertTriangle size={10} />
                  Overdue
                </span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-1 shrink-0 ml-auto pt-1 sm:pt-0">
              <button
                onClick={() => setIsEditing(true)}
                className="
                  p-1.5 rounded-lg text-gray-400 hover:text-green-500 hover:bg-green-550/10
                  transition cursor-pointer
                "
                title="Edit Title / Details"
              >
                <Edit3 size={14} />
              </button>
              <button
                onClick={handleDelete}
                className="
                  p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-550/10
                  transition cursor-pointer
                "
                title="Delete Todo"
              >
                <Trash2 size={14} />
              </button>
            </div>

          </div>

        </div>
      )}
    </div>
  );
}