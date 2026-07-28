/* eslint-disable react-refresh/only-export-components */
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate, Form, redirect, useActionData, Link } from "react-router";
import { store } from "../app/store";
import { login, selectIsLoggedIn } from "../features/auth/authSlice";
import { loadUserTodos } from "../features/todo/todoSlice";
import { Mail, Lock, ArrowRight, Moon, Sun } from "lucide-react";

export async function loginAction({ request }) {
  const formData = await request.formData();
  const email = formData.get("email");
  const password = formData.get("password");

  const users = JSON.parse(localStorage.getItem("users") || "[]");

  const match = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!match) {
    return { error: "Invalid email or password." };
  }

  store.dispatch(login(match));
  store.dispatch(loadUserTodos());

  return redirect("/");
}

export default function Login() {
  const actionData = useActionData();
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoggedIn) {
      navigate("/", { replace: true });
    }
  }, [isLoggedIn, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center px-4">

      {/* Background Glow */}
      <div className="absolute top-16 left-16 w-72 h-72 rounded-full bg-green-500/20 blur-[120px]" />
      <div className="absolute bottom-16 right-16 w-72 h-72 rounded-full bg-emerald-500/20 blur-[120px]" />

      <Form
        method="post"
        className="relative z-10 w-full max-w-md rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-8"
      >
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center shadow-lg shadow-green-500/40">
            <Lock className="text-black" size={28} />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-white">
          Welcome Back
        </h1>

        <p className="text-center text-gray-400 mt-2 mb-8">
          Login to continue to your account
        </p>

        {/* Email */}
        <div className="relative mb-5">
          <Mail
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-green-400"
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            required
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-black/40 border border-gray-700 text-white placeholder-gray-500 outline-none focus:border-green-400 transition"
          />
        </div>

        {/* Password */}
        <div className="relative mb-4">
          <Lock
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-green-400"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            required
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-black/40 border border-gray-700 text-white placeholder-gray-500 outline-none focus:border-green-400 transition"
          />
        </div>

        {actionData?.error && (
          <div className="bg-red-500/10 border border-red-500 rounded-lg p-3 text-red-400 text-sm mb-5">
            {actionData.error}
          </div>
        )}

        <button
          type="submit"
          className="group w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-green-500 text-black font-bold text-lg hover:bg-green-400 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
        >
          Log In
          <ArrowRight
            size={20}
            className="group-hover:translate-x-1 transition"
          />
        </button>

        <div className="my-6 flex items-center">
          <div className="flex-1 h-px bg-gray-700"></div>
          <span className="px-4 text-gray-500 text-sm">OR</span>
          <div className="flex-1 h-px bg-gray-700"></div>
        </div>

        <p className="text-center text-gray-400">
          New here?{" "}
          <Link
            to="/signup"
            className="font-semibold text-green-400 hover:text-green-300 transition"
          >
            Sign Up
          </Link>
        </p>
      </Form>
    </div>
  );
}