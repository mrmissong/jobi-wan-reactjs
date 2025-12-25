"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function Login() {
    const { login } = useAuth();
    const [form, setForm] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const router = useRouter();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        try {
            const success = await login(form.email, form.password);

            if (success) {
                router.push("/dashboard");
            } else {
                setError("Invalid email or password. Please try again.");
            }
        } catch (error) {
            console.error("❌ Login error:", error);
            setError("Something went wrong. Please try again.");
        }
    };


    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-md">
            <h2 className="text-2xl font-bold text-center">Login</h2>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <input type="email" name="email" placeholder="Email" className="border p-2 w-full" onChange={handleChange} required />
                <input type="password" name="password" placeholder="Password" className="border p-2 w-full" onChange={handleChange} required />
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 w-full">Login</button>
            </form>
        </div>
    );
}
