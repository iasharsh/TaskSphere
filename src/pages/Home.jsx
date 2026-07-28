import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { selectUser, logout } from "../features/auth/authSlice";
import { clearTodos } from "../features/todo/todoSlice";
import { useTheme } from "../context/ThemeContext";
import { LogOut, CheckCircle2, Moon, Sun } from "lucide-react";
import TodoList from "../components/TodoList";

export default function Home() {
  const user = useSelector(selectUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearTodos());
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 transition-colors duration-300 px-4 py-8 relative overflow-hidden">

      <div className="relative z-10 mx-auto max-w-7xl space-y-6">
        
        {/* Header Block */}
        <div className="rounded-3xl border border-slate-205 dark:border-white/10 bg-white/70 dark:bg-white/5 p-5 backdrop-blur-xl shadow-md flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500 shadow-md shadow-green-500/30 shrink-0">
              <CheckCircle2 className="text-black" size={24} />
            </div>
            <div className="text-left">
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                TaskSphere
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Welcome back,{" "}
                <span className="font-semibold text-green-600 dark:text-green-400">
                  {user?.name}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 text-gray-700 dark:text-gray-300 hover:scale-105 hover:bg-slate-250 dark:hover:bg-white/10 transition cursor-pointer"
              title="Toggle Theme"
            >
              {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="flex items-center justify-center gap-2 rounded-2xl bg-red-500 hover:bg-red-600 px-4 py-2.5 font-bold text-white transition duration-200 hover:scale-102 cursor-pointer shadow-md shadow-red-500/20 text-xs"
            >
              <LogOut size={14} />
              Logout
            </button>
          </div>
        </div>

        {/* Dashboard Content Container (Holds Left Stats/Form and Right Kanban Columns) */}
        <div>
          <TodoList />
        </div>

      </div>
    </div>
  );
}