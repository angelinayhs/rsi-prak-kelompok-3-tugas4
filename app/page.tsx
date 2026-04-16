import { Metadata } from "next";
import Navbar from "./components/Navbar";

export const metadata: Metadata = {
  title: "Home Page",
  description: "Welcome to the Home Page",
};

export default function LandingPage() {
    return (
        <>
            <Navbar />
            <main className="container mx-auto py-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Welcome to Pingfest</h1>
                <p className="text-gray-600">
                    Selamat datang di Pingfest, platform untuk mengelola lomba dan pendaftaran.
                </p>
            </main>
        </>
    )
}
