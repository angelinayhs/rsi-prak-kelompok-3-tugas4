"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "../../lib/api";

type EventItem = {
  id: number;
  name: string;
  description: string;
  quota: number;
  started_at: string;
  ended_at: string;
};

export default function AdminEventsPage() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    quota: "",
    started_at: "",
    ended_at: "",
  });

  const fetchEvents = async () => {
    try {
      const data = await apiRequest("/events/");
      setEvents(Array.isArray(data) ? data : data?.data || []);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Gagal mengambil data events");
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setForm({
      name: "",
      description: "",
      quota: "",
      started_at: "",
      ended_at: "",
    });
    setEditId(null);
  };

  const buildPayload = () => ({
    name: form.name,
    description: form.description,
    quota: Number(form.quota),
    started_at: new Date(form.started_at).toISOString(),
    ended_at: new Date(form.ended_at).toISOString(),
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.description || !form.quota || !form.started_at || !form.ended_at) {
      setMessage("Semua field event wajib diisi");
      return;
    }

    if (Number(form.quota) <= 0) {
      setMessage("Quota harus lebih dari 0");
      return;
    }

    if (new Date(form.ended_at) <= new Date(form.started_at)) {
      setMessage("Tanggal selesai harus lebih besar dari tanggal mulai");
      return;
    }

    try {
      if (editId) {
        await apiRequest(`/events/${editId}`, {
          method: "PUT",
          body: JSON.stringify(buildPayload()),
        });
        setMessage("Event berhasil diupdate");
      } else {
        await apiRequest("/events/", {
          method: "POST",
          body: JSON.stringify(buildPayload()),
        });
        setMessage("Event berhasil ditambahkan");
      }

      resetForm();
      fetchEvents();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Gagal menyimpan event");
    }
  };

  const handleEdit = (event: EventItem) => {
    setForm({
      name: event.name,
      description: event.description,
      quota: String(event.quota),
      started_at: event.started_at ? event.started_at.slice(0, 16) : "",
      ended_at: event.ended_at ? event.ended_at.slice(0, 16) : "",
    });
    setEditId(event.id);
  };

  const handleDelete = async (id: number) => {
    const yakin = window.confirm("Yakin ingin menghapus event ini?");
    if (!yakin) return;

    try {
      await apiRequest(`/events/${id}`, {
        method: "DELETE",
      });

      setMessage("Event berhasil dihapus");
      fetchEvents();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Gagal menghapus event");
    }
  };

  const filteredEvents = events.filter((event) =>
    event.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-6 text-3xl font-bold text-white">
          Admin Management Events
        </h1>

        <section className="mb-8 rounded-xl bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-semibold text-slate-900">
            {editId ? "Edit Event" : "Tambah Event"}
          </h2>

          <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
            <input
              name="name"
              type="text"
              placeholder="Nama Event"
              value={form.name}
              onChange={handleChange}
              className="rounded border px-4 py-2 text-slate-900"
            />

            <input
              name="quota"
              type="number"
              placeholder="Quota"
              value={form.quota}
              onChange={handleChange}
              className="rounded border px-4 py-2 text-slate-900"
            />

            <input
              name="started_at"
              type="datetime-local"
              value={form.started_at}
              onChange={handleChange}
              className="rounded border px-4 py-2 text-slate-900"
            />

            <input
              name="ended_at"
              type="datetime-local"
              value={form.ended_at}
              onChange={handleChange}
              className="rounded border px-4 py-2 text-slate-900"
            />

            <textarea
              name="description"
              placeholder="Deskripsi Event"
              value={form.description}
              onChange={handleChange}
              className="rounded border px-4 py-2 text-slate-900 md:col-span-2"
            />

            <button
              type="submit"
              className="rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
            >
              {editId ? "Update Event" : "Tambah Event"}
            </button>

            {editId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded bg-slate-500 px-4 py-2 font-semibold text-white hover:bg-slate-600"
              >
                Batal Edit
              </button>
            )}
          </form>

          {message && (
            <p className="mt-4 rounded bg-slate-100 p-3 text-sm text-slate-800">
              {message}
            </p>
          )}
        </section>

        <section className="rounded-xl bg-white p-6 shadow">
          <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <h2 className="text-xl font-semibold text-slate-900">
              Tabel Management Events
            </h2>

            <input
              type="text"
              placeholder="Search event"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded border px-4 py-2 text-slate-900"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse border text-left text-slate-900">
              <thead>
                <tr className="bg-slate-100">
                  <th className="border p-3">Nama</th>
                  <th className="border p-3">Quota</th>
                  <th className="border p-3">Mulai</th>
                  <th className="border p-3">Selesai</th>
                  <th className="border p-3">Deskripsi</th>
                  <th className="border p-3">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {filteredEvents.map((event) => (
                  <tr key={event.id}>
                    <td className="border p-3">{event.name}</td>
                    <td className="border p-3">{event.quota}</td>
                    <td className="border p-3">{new Date(event.started_at).toLocaleString()}</td>
                    <td className="border p-3">{new Date(event.ended_at).toLocaleString()}</td>
                    <td className="border p-3">{event.description}</td>
                    <td className="border p-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(event)}
                          className="rounded bg-yellow-500 px-3 py-1 text-white"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(event.id)}
                          className="rounded bg-red-600 px-3 py-1 text-white"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredEvents.length === 0 && (
                  <tr>
                    <td className="border p-3 text-center" colSpan={6}>
                      Belum ada data event
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex items-center justify-between text-sm text-slate-700">
            <span>Rows per page: 10</span>
            <span>|&lt; &lt; &gt; &gt;|</span>
          </div>
        </section>
      </div>
    </main>
  );
}
