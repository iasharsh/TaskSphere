/* eslint-disable react-refresh/only-export-components */
import { Form, redirect, useActionData, Link } from "react-router";
import { store } from "../app/store";
import { signup } from "../features/auth/authSlice";
import { loadUserTodos } from "../features/todo/todoSlice";
import { User, Mail, Lock, ArrowRight } from "lucide-react";

export async function signupAction({ request }) {
  const formData = await request.formData();

  const name = formData.get("name");
  const email = formData.get("email");
  const password = formData.get("password");

  const users = JSON.parse(localStorage.getItem("users") || "[]");

  if (users.some((u) => u.email === email)) {
    return {
      error: "An account with that email already exists.",
    };
  }

  store.dispatch(
    signup({
      name,
      email,
      password,
    })
  );
  store.dispatch(loadUserTodos());

  return redirect("/");
}

export default function Signup() {
  const actionData = useActionData();

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center px-4">

      {/* Background Glow */}
      <div className="absolute top-16 left-16 w-72 h-72 rounded-full bg-green-500/20 blur-[120px]"></div>
      <div className="absolute bottom-16 right-16 w-72 h-72 rounded-full bg-emerald-500/20 blur-[120px]"></div>

      <Form
        method="post"
        className="relative z-10 w-full max-w-md rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-8"
      >
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center shadow-lg shadow-green-500/40">
            <User className="text-black" size={28} />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-white">
          Create Account
        </h1>

        <p className="text-center text-gray-400 mt-2 mb-8">
          Join us and start managing your tasks.
        </p>

        {/* Name */}
        <div className="relative mb-5">
          <User
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-green-400"
          />

          <input
            name="name"
            type="text"
            placeholder="Full Name"
            required
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-black/40 border border-gray-700 text-white placeholder-gray-500 outline-none focus:border-green-400 transition"
          />
        </div>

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
          Create Account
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
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-green-400 hover:text-green-300 transition"
          >
            Log In
          </Link>
        </p>
      </Form>
    </div>
  );
}