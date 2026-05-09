"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "../lib/api";

type EventItem = {
  id: number;
  name: string;
  description: string;
  quota: number;
  started_at: string;
  ended_at: string;
};

export default function EventsPage() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [userId, setUserId] = useState("");
  const [message, setMessage] = useState("");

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

  const handleRegisterEvent = async (eventId: number) => {
    if (!userId) {
      setMessage("User ID wajib diisi sebelum daftar event");
      return;
    }

    try {
      await apiRequest("/registrations", {
        method: "POST",
        body: JSON.stringify({
          user_id: Number(userId),
          event_id: eventId,
        }),
      });

      setMessage("Berhasil daftar event");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Gagal daftar event");
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-6 text-3xl font-bold text-white">Daftar Events</h1>

        <div className="mb-6 rounded-xl bg-white p-4">
          <label className="mb-2 block text-sm font-semibold text-slate-900">
            User ID untuk registrasi event
          </label>
          <input
            type="number"
            placeholder="Contoh: 1"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            className="w-full rounded border px-4 py-2 text-slate-900"
          />
        </div>

        {message && (
          <p className="mb-4 rounded bg-white p-3 text-sm text-slate-800">
            {message}
          </p>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          {events.map((event) => (
            <div key={event.id} className="rounded-xl bg-white p-6 shadow">
              <h2 className="mb-2 text-xl font-bold text-slate-900">
                {event.name}
              </h2>
              <p className="text-slate-700">Quota: {event.quota}</p>
              <p className="text-slate-700">
                Mulai: {event.started_at.replace("T", " ").slice(0, 16)}
              </p>
              <p className="text-slate-700">
                Selesai: {event.ended_at.replace("T", " ").slice(0, 16)}
              </p>
              <p className="mt-3 text-slate-700">{event.description}</p>

              <button
                onClick={() => handleRegisterEvent(event.id)}
                className="mt-4 rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
              >
                Daftar Event
              </button>
            </div>
          ))}
        </div>

        {events.length === 0 && (
          <p className="rounded bg-white p-4 text-slate-800">
            Belum ada event tersedia
          </p>
        )}
      </div>
    </main>
  );
}
