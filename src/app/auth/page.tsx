"use client";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";

export default function AuthPage() {
    const [isLogin] = useState(true);
    const [formData, setFormData] = useState({ fullName: "", email: "", password: "" });
    const [error, setError] = useState("");
    const { login, register } = useAuth();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        try {
            let success = false;
            if (isLogin) {
                success = await login(formData.email, formData.password);
            } else {
                success = await register(formData.fullName, formData.email, formData.password);
            }

            if (!success) {
                setError("Invalid email or password. Please try again.");
                return;
            }

            router.push("/dashboard");
        } catch {
            setError("Something went wrong. Please try again.");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white">
            <div className="bg-gray-800 p-8 rounded-lg shadow-lg w-96">
                <h2 className="text-2xl font-bold text-center mb-4">{isLogin ? "Login" : "Sign Up"}</h2>
                {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                <form onSubmit={handleSubmit} className="flex flex-col">
                    {!isLogin && <input type="text" placeholder="Full Name" value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} className="p-2 mb-3 bg-gray-700 border border-gray-600 rounded" required />}
                    <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="p-2 mb-3 bg-gray-700 border border-gray-600 rounded" required />
                    <input type="password" placeholder="Password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} className="p-2 mb-4 bg-gray-700 border border-gray-600 rounded" required />
                    <button type="submit" className="bg-blue-500 hover:bg-blue-600 p-2 rounded">{isLogin ? "Login" : "Sign Up"}</button>
                </form>
            </div>
        </div>
    );
}
