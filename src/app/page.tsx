"use client";
import { useRouter } from "next/navigation";
import { useAuth } from "./context/AuthContext";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import Features from "@/components/sections/Features";

export default function Home() {
  const router = useRouter();
  const { user } = useAuth();

  return (
    <div>
      <Hero onGetStarted={() => user ? router.push("/dashboard") : router.push("/auth")} />
      <HowItWorks />
      <Features />
    </div>
  );
}
