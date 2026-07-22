"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import supabase from "@/lib/supabase/client";
import toast from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    checkSession();
  }, []);

  async function checkSession() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      router.replace("/admin/dashboard");
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    console.log("Login button clicked");

    setLoading(true);

    console.log("Trying to sign in...");

    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    console.log("Supabase response:", { data, error });

    setLoading(false);

    if (error) {
        toast.error(error.message);
        return;
    }

    console.log("Login successful");
    toast.success("Welcome back!");

    router.replace("/admin/dashboard");
    }

  return (
    <section className="min-h-screen flex items-center justify-center bg-[#F4E3D3]">
      <form
        onSubmit={handleLogin}
        className="bg-white p-10 rounded-xl shadow-xl w-[400px] space-y-6"
      >
        <h1 className="text-4xl font-bold text-center">
          Admin Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-4 border rounded-md"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-4 border rounded-md"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#8B4513] text-white py-4 rounded-md hover:bg-[#6F3410] transition"
        >
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>
    </section>
  );
}