"use client";
import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

// Define a User type
interface User {
    full_name: string;
    email: string;
}

// Define Auth Context Type
interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
    register: (fullName: string, email: string, password: string) => Promise<boolean>;
}

// Create Context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    const logout = useCallback(() => {
        console.log("🚪 Logging out...");
        Cookies.remove("token");
        setUser(null);
        router.replace("/auth");
    }, [router]);

    const fetchUser = useCallback(async (token: string): Promise<boolean> => {
        try {
            if (!token) {
                console.error("❌ No token found!");
                logout();
                return false;
            }

            const headers = {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": `Bearer ${token.trim()}`,  // ✅ Trim whitespace just in case
            };

            console.log("🔄 Fetching user info with headers:", headers);

            const res = await fetch("http://127.0.0.1:8000/auth/me", {
                method: "GET",
                headers: headers,
            });

            if (res.status === 422) {
                console.error("❌ 422 Error: Backend rejected the request. Check token format.");
                logout();
                return false;
            }

            if (!res.ok) {
                console.error("❌ Invalid token. Logging out.");
                logout();
                return false;
            }

            const data = await res.json();
            console.log("🔍 User data response:", data);

            if (!data.full_name) {
                console.error("❌ No full_name found in response");
                logout();
                return false;
            }

            setUser({ full_name: data.full_name, email: data.email });

            return true;
        } catch (error) {
            console.error("❌ Error fetching user:", error);
            logout();
            return false;
        }
    }, [logout]);

    useEffect(() => {
        console.log("🔍 Checking for stored token...");
        const token = Cookies.get("token");

        if (token) {
            fetchUser(token);
        } else {
            console.log("❌ No token found. Setting user to null.");
            setUser(null);
            setLoading(false);
        }
    }, [fetchUser]);

    const login = async (email: string, password: string): Promise<boolean> => {
        try {
            console.log("🔑 Attempting login...");

            const res = await fetch("http://127.0.0.1:8000/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            if (!res.ok) {
                const errorData = await res.json();
                console.error("❌ Login failed:", errorData.detail);
                return false;
            }

            const data = await res.json();
            if (!data.access_token) {
                console.error("❌ No access_token received from backend.");
                return false;
            }

            console.log("✅ Token received:", data.access_token);

            // ✅ Store token in cookies
            Cookies.set("token", data.access_token, { expires: 7 });

            // ✅ Fetch user details using token
            const isValid = await fetchUser(data.access_token);
            if (!isValid) {
                Cookies.remove("token");
                return false;
            }

            return true;
        } catch (error) {
            console.error("❌ Login error:", error);
            return false;
        }
    };

    const register = async (fullName: string, email: string, password: string): Promise<boolean> => {
        try {
            const res = await fetch("http://127.0.0.1:8000/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ full_name: fullName, email, password }),
            });

            const data = await res.json();
            if (!res.ok || !data.access_token) {
                console.error("❌ Registration failed:", data);
                return false;
            }

            return await login(email, password);
        } catch (error) {
            console.error("❌ Registration error:", error);
            return false;
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, register }}>
            {!loading && children}
        </AuthContext.Provider>
    );
}

// Custom Hook
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}