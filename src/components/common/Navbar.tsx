"use client";
import Link from "next/link";
import { useAuth } from "@/app/context/AuthContext";
import { useState } from "react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between">
        <Link href="/" className="text-white font-bold text-xl">
          Jobi-Wan Kenobi
        </Link>

        <div className="flex space-x-4">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-10 h-10 rounded-full bg-gray-600 text-white flex items-center justify-center"
              >
                {user.full_name[0].toUpperCase()}
              </button>

              {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-gray-700 text-white rounded-md shadow-lg py-2">
                  <Link href="/dashboard" className="block px-4 py-2 hover:bg-gray-600">
                    Dashboard
                  </Link>
                  <Link href="/profile" className="block px-4 py-2 hover:bg-gray-600">
                    My Profile
                  </Link>
                  <button onClick={logout} className="block px-4 py-2 w-full text-left hover:bg-gray-600">
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link href="/auth" className="text-gray-300 hover:text-white">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}