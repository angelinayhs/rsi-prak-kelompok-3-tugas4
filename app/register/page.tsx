"use client";

import { useState } from "react";
import Link from "next/link";
import { apiRequest } from "../lib/api";

export default function RegisterPage() {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    whatsapp: "",
    email: "",
    username: "",
    password: "",
    role_id: "2",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    if (!form.first_name) return "Nama depan wajib diisi";
    if (!form.whatsapp) return "Nomor WhatsApp wajib diisi";
    if (!/^[0-9]+$/.test(form.whatsapp)) return "Nomor WhatsApp harus angka";
    if (form.whatsapp.length < 10) return "Nomor WhatsApp minimal 10 digit";
    if (!form.email) return "Email wajib diisi";
    if (!form.email.includes("@")) return "Format email tidak valid";
    if (!form.username) return "Username wajib diisi";
    if (form.password.length < 8) return "Password minimal 8 karakter";
    if (!/[A-Z]/.test(form.password)) {
      return "Password harus memiliki minimal 1 huruf besar";
    }
    if (!form.role_id) return "Role ID wajib diisi";

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const error = validateForm();

    if (error) {
      setMessage(error);
      return;
    }

    try {
      const now = new Date().toISOString();

      const user = await apiRequest("/users/", {
        method: "POST",
        body: JSON.stringify({
          first_name: form.first_name,
          last_name: form.last_name || null,
          whatsapp: form.whatsapp,
          created_at: now,
          updated_at: now,
        }),
      });

      await apiRequest("/accounts/", {
        method: "POST",
        body: JSON.stringify({
          user_id: user.id,
          role_id: Number(form.role_id),
          email: form.email,
          username: form.username,
          password: form.password,
        }),
      });

      setMessage("Registrasi berhasil. Silakan login.");

      setForm({
        first_name: "",
        last_name: "",
        whatsapp: "",
        email: "",
        username: "",
        password: "",
        role_id: "2",
      });
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Registrasi gagal");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 px-4 py-10">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow">
        <h1 className="mb-6 text-2xl font-bold text-slate-900">Register</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="first_name"
            type="text"
            placeholder="Nama Depan"
            value={form.first_name}
            onChange={handleChange}
            className="w-full rounded border px-4 py-2 text-slate-900"
          />

          <input
            name="last_name"
            type="text"
            placeholder="Nama Belakang"
            value={form.last_name}
            onChange={handleChange}
            className="w-full rounded border px-4 py-2 text-slate-900"
          />

          <input
            name="whatsapp"
            type="text"
            placeholder="Nomor WhatsApp"
            value={form.whatsapp}
            onChange={handleChange}
            className="w-full rounded border px-4 py-2 text-slate-900"
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full rounded border px-4 py-2 text-slate-900"
          />

          <input
            name="username"
            type="text"
            placeholder="Username"
            value={form.username}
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

          <input
            name="role_id"
            type="number"
            placeholder="Role ID"
            value={form.role_id}
            onChange={handleChange}
            className="w-full rounded border px-4 py-2 text-slate-900"
          />

          <button
            type="submit"
            className="w-full rounded bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700"
          >
            Register
          </button>
        </form>

        {message && (
          <p className="mt-4 rounded bg-slate-100 p-3 text-sm text-slate-800">
            {message}
          </p>
        )}

        <p className="mt-4 text-sm text-slate-700">
          Sudah punya akun?{" "}
          <Link href="/login" className="font-semibold text-blue-600">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}
