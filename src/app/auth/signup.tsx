"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext"; // ✅ Import useAuth

export default function Signup() {
  const { register, login } = useAuth(); // ✅ Destructure login from useAuth
  const [form, setForm] = useState({ full_name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      // Register the user
      const success = await register(form.full_name, form.email, form.password);

      if (!success) {
        setError("Signup failed. Please try again.");
        return;
      }

      // Automatically log in after signup
      const loginSuccess = await login(form.email, form.password);

      if (loginSuccess) {
        router.push("/dashboard");
      } else {
        setError("Signup successful, but automatic login failed.");
      }
    } catch (error) {
      console.error("❌ Signup error:", error);
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-md">
      <h2 className="text-2xl font-bold text-center">Sign Up</h2>
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <input
          type="text"
          name="full_name"
          placeholder="Full Name"
          className="border p-2 w-full"
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="border p-2 w-full"
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="border p-2 w-full"
          onChange={handleChange}
          required
        />
        <button className="bg-blue-500 text-white px-4 py-2 w-full">
          Sign Up
        </button>
      </form>
    </div>
  );
}
