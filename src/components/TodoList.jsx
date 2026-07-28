import { useState } from "react";
import { useSelector } from "react-redux";
import { selectTodos } from "../features/todo/todoSlice";
import TodoItem from "./TodoItem";
import TodoForm from "./TodoForm";
import { Search, Inbox } from "lucide-react";

export default function TodoList() {
  const todos = useSelector(selectTodos) || [];

  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [sortBy, setSortBy] = useState("dateAdded");

  // Stats
  const totalTasks = todos.length;
  const completedTasks = todos.filter((t) => t.completed).length;
  const activeTasks = todos.filter((t) => !t.completed && t.status !== "Reviewing").length;
  const reviewingTasks = todos.filter((t) => !t.completed && t.status === "Reviewing").length;
  
  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Filtering
  const filteredTodos = todos
    .filter((todo) => {
      const matchesSearch = todo.text.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory =
        categoryFilter === "All" ? true : todo.category === categoryFilter;

      const matchesPriority =
        priorityFilter === "All" ? true : todo.priority === priorityFilter;

      return matchesSearch && matchesCategory && matchesPriority;
    })
    // Sorting
    .sort((a, b) => {
      if (sortBy === "dueDate") {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      }
      if (sortBy === "priority") {
        const weight = { High: 3, Medium: 2, Low: 1 };
        const weightA = weight[a.priority] || 2;
        const weightB = weight[b.priority] || 2;
        return weightB - weightA;
      }
      if (sortBy === "alphabetical") {
        return a.text.localeCompare(b.text);
      }
      // dateAdded (default)
      return b.id - a.id;
    });

  const renderColumn = (title, list, badgeStyle, borderStyle) => {
    return (
      <div 
        className={`w-full flex flex-col rounded-3xl p-5 border shadow-sm space-y-4 min-h-[385px] pb-6 dark:bg-white/3 ${borderStyle}`}
      >
        <div className="flex items-center justify-between pb-1 shrink-0">
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${
              title === "Completed" 
                ? "bg-emerald-500 shadow-sm shadow-emerald-500/50" 
                : title === "Reviewing" 
                ? "bg-amber-500 shadow-sm shadow-amber-500/50" 
                : title === "Active" 
                ? "bg-sky-500 shadow-sm shadow-sky-500/50" 
                : "bg-gray-400"
            }`}></span>
            <h3 className="font-extrabold text-sm text-gray-800 dark:text-zinc-200">{title}</h3>
          </div>
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${badgeStyle}`}>
            {list.length}
          </span>
        </div>

        <div className="flex-1 space-y-3.5 overflow-y-auto custom-scrollbar scroll-smooth max-h-[350px] pr-2">
          {list.length > 0 ? (
            list.map((todo) => <TodoItem key={todo.id} todo={todo} />)
          ) : (
            <div className="h-full flex flex-col items-center justify-center py-20 text-center opacity-40">
              <Inbox size={32} className="mb-2 text-gray-400 dark:text-gray-600" />
              <p className="text-xs font-bold text-gray-500 dark:text-gray-400">Empty column</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Left Column Section: Tasks Creation & Stats Analytics */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* Card 1: Dashboard filtering (Search & Filters placed at the top) */}
        <div className="rounded-3xl border border-slate-205 dark:border-white/10 bg-white/70 dark:bg-white/5 p-6 backdrop-blur-xl shadow-xl space-y-4">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span className="h-5 w-1 rounded-full bg-blue-500"></span>
            Search & Filters
          </h2>

          <div className="relative">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title..."
              className="
                w-full pl-10 pr-4 py-2.5 rounded-2xl
                bg-black/5 dark:bg-black/40
                border border-gray-300 dark:border-gray-700
                text-gray-905 dark:text-white
                placeholder-gray-500 text-sm outline-none focus:border-green-400
                transition
              "
            />
          </div>

          <div className="space-y-3.5 pt-1 text-left">
            <div>
              <label className="block text-[10px] font-semibold text-gray-500 dark:text-gray-400 mb-1 ml-1 uppercase">Category</label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-black/40 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white outline-none text-sm cursor-pointer"
              >
                <option value="All">All Categories</option>
                <option value="General">General</option>
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>
                <option value="Study">Study</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-semibold text-gray-500 dark:text-gray-400 mb-1 ml-1 uppercase">Priority</label>
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-black/40 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white outline-none text-sm cursor-pointer"
              >
                <option value="All">All Priorities</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-semibold text-gray-500 dark:text-gray-400 mb-1 ml-1 uppercase">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-black/40 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white outline-none text-sm cursor-pointer"
              >
                <option value="dateAdded">Creation Date (Newest)</option>
                <option value="dueDate">Due Date (Earliest)</option>
                <option value="priority">Priority (High to Low)</option>
                <option value="alphabetical">Name (A-Z)</option>
              </select>
            </div>
          </div>

        </div>

        {/* Card 2: Form Card */}
        <div className="rounded-3xl border border-slate-205 dark:border-white/10 bg-white/70 dark:bg-white/5 p-6 backdrop-blur-xl shadow-xl">
          <TodoForm />
        </div>

        {/* Card 3: Productivity statistics */}
        <div className="rounded-3xl border border-slate-205 dark:border-white/10 bg-white/70 dark:bg-white/5 p-6 backdrop-blur-xl shadow-xl space-y-5">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span className="h-5 w-1 rounded-full bg-emerald-500"></span>
            Productivity Stats
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-black/5 dark:bg-black/40 border border-slate-205/50 dark:border-white/5 rounded-2xl text-left">
              <span className="block text-[10px] uppercase font-bold text-gray-500 dark:text-gray-400">Total</span>
              <span className="text-2xl font-bold text-gray-900 dark:text-white">{totalTasks}</span>
            </div>
            <div className="p-3 bg-sky-505/5 dark:bg-sky-505/10 border border-sky-500/10 rounded-2xl text-left">
              <span className="block text-[10px] uppercase font-bold text-sky-600 dark:text-sky-400">Active</span>
              <span className="text-2xl font-bold text-sky-600 dark:text-sky-400">{activeTasks}</span>
            </div>
            <div className="p-3 bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/10 rounded-2xl text-left">
              <span className="block text-[10px] uppercase font-bold text-amber-600 dark:text-amber-400">Reviewing</span>
              <span className="text-2xl font-bold text-amber-600 dark:text-amber-400">{reviewingTasks}</span>
            </div>
            <div className="p-3 bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/10 rounded-2xl text-left">
              <span className="block text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-450">Completed</span>
              <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-450">{completedTasks}</span>
            </div>
          </div>

          {/* Completion Meter */}
          <div className="space-y-2 pt-1 border-t border-slate-100 dark:border-white/5">
            <div className="flex items-center justify-between text-xs font-semibold text-gray-500 dark:text-gray-400">
              <span className="text-left">Project Progress</span>
              <span className="text-right">{completionPercentage}% Completed</span>
            </div>
            <div className="h-2.5 w-full bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-green-400 rounded-full transition-all duration-500"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </div>
        </div>

      </div>

      {/* Right Column Section: 2 Columns & 2 Rows Grid Deck Board */}
      <div className="lg:col-span-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          
          {/* Grid Cell 1: All Tasks */}
          {renderColumn(
            "All Tasks", 
            filteredTodos, 
            "bg-gray-500/10 text-gray-600 dark:text-gray-450 border-gray-505/20", 
            "bg-slate-100/40 dark:bg-zinc-900/10 border-slate-200 dark:border-white/5"
          )}

          {/* Grid Cell 2: Active */}
          {renderColumn(
            "Active", 
            filteredTodos.filter((t) => !t.completed && t.status !== "Reviewing"), 
            "bg-sky-505/10 text-sky-600 dark:text-sky-400 border-sky-500/20", 
            "bg-slate-100/40 dark:bg-zinc-900/10 border-slate-200 border-sky-500/10"
          )}

          {/* Grid Cell 3: Reviewing */}
          {renderColumn(
            "Reviewing", 
            filteredTodos.filter((t) => !t.completed && t.status === "Reviewing"), 
            "bg-amber-550/10 text-amber-600 dark:text-amber-400 border-amber-500/20", 
            "bg-slate-100/40 dark:bg-zinc-900/10 border-slate-200 border-amber-500/10"
          )}

          {/* Grid Cell 4: Completed */}
          {renderColumn(
            "Completed", 
            filteredTodos.filter((t) => t.completed), 
            "bg-emerald-505/10 text-emerald-600 dark:text-emerald-450 border-emerald-500/20", 
            "bg-slate-100/40 dark:bg-zinc-900/10 border-slate-200 border-emerald-500/10"
          )}

        </div>
      </div>

    </div>
  );
}
