"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiRequest } from "../lib/api";

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    identifier: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.identifier || !form.password) {
      setMessage("Identifier dan password wajib diisi");
      return;
    }

    try {
      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify(form),
      });

      if (data?.access_token) {
        localStorage.setItem("access_token", data.access_token);
      }

      setMessage("Login berhasil");
      router.push("/events");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Login gagal");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow">
        <h1 className="mb-6 text-2xl font-bold text-slate-900">Login</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="identifier"
            type="text"
            placeholder="Username atau Email"
            value={form.identifier}
            onChange={handleChange}
            className="w-full rounded border px-4 py-2 text-slate-900"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full rounded border px-4 py-2 text-slate-900"
          />

          <button
            type="submit"
            className="w-full rounded bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700"
          >
            Login
          </button>
        </form>

        {message && (
          <p className="mt-4 rounded bg-slate-100 p-3 text-sm text-slate-800">
            {message}
          </p>
        )}

        <p className="mt-4 text-sm text-slate-700">
          Belum punya akun?{" "}
          <Link href="/register" className="font-semibold text-blue-600">
            Register
          </Link>
        </p>
      </div>
    </main>
  );
}
