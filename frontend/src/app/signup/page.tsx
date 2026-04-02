"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function SignupPage() {
  const [loading, setLoading] = useState(false);

  // 🔐 SIGNUP FUNCTION
  async function handleSignup(e: any) {
    e.preventDefault();
    setLoading(true);

    const email = e.target.email.value;
    const password = e.target.password.value;
    const username = e.target.username.value;

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { username },
      },
    });

    if (error) {
      alert(error.message);
      setLoading(false);
      return;
    }

    const user = data.user;

    if (user) {
      const { error: profileError } = await supabase
        .from("profiles")
        .insert([
          {
            id: user.id,
            email,
            username,
          },
        ]);

      if (profileError) {
        console.error(profileError);
        alert("Profile insert failed");
      }
    } else {
      console.log("User is null (email confirmation ON)");
    }

    alert("Signup successful!");
    setLoading(false);
  }

  // 🔵 GOOGLE SIGNUP
  async function handleGoogleSignup() {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: "http://localhost:3000/dashboard",
      },
    });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white relative">
      <div className="absolute w-96 h-96 bg-emerald-500/10 blur-3xl rounded-full top-[-100px] left-[-100px]" />
      <div className="absolute w-96 h-96 bg-blue-500/10 blur-3xl rounded-full bottom-[-100px] right-[-100px]" />

      <form
        onSubmit={handleSignup}
        className="bg-zinc-900/80 backdrop-blur-xl border border-white/10 p-8 rounded-2xl w-full max-w-md shadow-xl"
      >
        <h1 className="text-3xl font-bold mb-2">Create Account</h1>
        <p className="text-zinc-400 mb-6">Start your journey 🚀</p>

        <input
          name="username"
          type="text"
          placeholder="Username"
          className="w-full p-3 mb-4 bg-zinc-800 rounded-xl border border-zinc-700 focus:ring-2 focus:ring-emerald-500 outline-none"
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 bg-zinc-800 rounded-xl border border-zinc-700 focus:ring-2 focus:ring-emerald-500 outline-none"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 bg-zinc-800 rounded-xl border border-zinc-700 focus:ring-2 focus:ring-emerald-500 outline-none"
        />

        <button className="w-full bg-emerald-600 hover:bg-emerald-500 p-3 rounded-xl font-medium transition">
          {loading ? "Creating..." : "Sign Up"}
        </button>

        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-zinc-700" />
          <span className="text-zinc-400 text-sm">OR</span>
          <div className="flex-1 h-px bg-zinc-700" />
        </div>

        {/* GOOGLE */}
        <button
          type="button"
          onClick={handleGoogleSignup}
          className="w-full bg-white text-black p-3 rounded-xl font-medium hover:bg-gray-200 transition"
        >
          Continue with Google
        </button>

        <p className="text-zinc-400 text-sm mt-6 text-center">
          Already have an account?{" "}
          <a href="/login" className="text-emerald-400 hover:underline">
            Login
          </a>
        </p>
      </form>
    </div>
  );
}