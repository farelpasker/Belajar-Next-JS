"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Login, me } from "@/../features/auth.api";
import { useAuth } from "@/providers/AuthContext";

type loginPayload = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const router = useRouter();
  const { setAuth } = useAuth();

  const [form, setForm] = useState<loginPayload>({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      setLoading(true);
      const loginRes = await Login(form);

      // ✅ Set token ke localStorage DULU (untuk interceptor axios)
      localStorage.setItem("token", loginRes.access_token);

      // ✅ Sekarang interceptor bisa ambil token dari localStorage
      const meRes = await me();

      const userRole = meRes.data.roles[0].name;

      // Set cookie server-side via API route
      await fetch("/api/auth/set-cookie", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token: loginRes.access_token,
          role: userRole,
        }),
      });

      // Update auth context
      setAuth(loginRes.access_token, meRes.data, userRole);

      router.push("/product");
    } catch (error: unknown) {
      const errorMessage =
        (error as any)?.response?.data?.message ||
        (error as any)?.message ||
        "Login failed. Please try again.";
      alert(errorMessage);
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold mb-4 text-black">Login</h2>

        <input
          type="text"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded py-2 px-4 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded py-2 px-4 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-400"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
