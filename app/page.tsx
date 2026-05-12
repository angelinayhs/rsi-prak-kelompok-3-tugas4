import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <nav className="mb-12 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Praktikum RSI Kelompok 3</h1>

          <div className="flex gap-4 text-sm">
            <Link href="/register" className="hover:text-blue-400">
              Register
            </Link>
            <Link href="/login" className="hover:text-blue-400">
              Login
            </Link>
            <Link href="/events" className="hover:text-blue-400">
              Events
            </Link>
            <Link href="/admin/events" className="hover:text-blue-400">
              Admin
            </Link>
          </div>
        </nav>

        <section className="rounded-2xl bg-white p-10 text-slate-900 shadow">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-blue-600">
            Sistem Registrasi Event
          </p>

          <h2 className="mb-4 text-4xl font-bold">
            Praktikum RSI Kelompok 3
          </h2>

          <p className="mb-8 max-w-3xl text-slate-700">
            Website ini dibuat untuk penugasan Praktikum RSI Kelompok 3.
            Sistem ini digunakan untuk registrasi akun, login, pengelolaan
            event oleh admin, serta pendaftaran event oleh user.
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <Link
              href="/register"
              className="rounded-xl bg-blue-600 p-6 text-center font-semibold text-white hover:bg-blue-700"
            >
              Register Akun
            </Link>

            <Link
              href="/login"
              className="rounded-xl bg-slate-800 p-6 text-center font-semibold text-white hover:bg-slate-900"
            >
              Login
            </Link>

            <Link
              href="/admin/events"
              className="rounded-xl bg-green-600 p-6 text-center font-semibold text-white hover:bg-green-700"
            >
              Admin Management Events
            </Link>

            <Link
              href="/events"
              className="rounded-xl bg-purple-600 p-6 text-center font-semibold text-white hover:bg-purple-700"
            >
              Daftar Events
            </Link>
          </div>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl bg-white p-6 text-slate-900">
            <h3 className="mb-2 text-lg font-bold">Register & Login</h3>
            <p className="text-sm text-slate-700">
              User dapat membuat akun dan login untuk mendapatkan akses ke
              sistem.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 text-slate-900">
            <h3 className="mb-2 text-lg font-bold">Kelola Event</h3>
            <p className="text-sm text-slate-700">
              Admin dapat menambah, mengedit, menghapus, dan mencari data event.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 text-slate-900">
            <h3 className="mb-2 text-lg font-bold">Daftar Event</h3>
            <p className="text-sm text-slate-700">
              User dapat melihat daftar event dan melakukan registrasi event.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}