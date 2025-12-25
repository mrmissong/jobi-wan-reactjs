"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar"; // Ensure this matches the default export

export default function NavbarWrapper() {
    const pathname = usePathname();

    return (
        <>
            {pathname !== "/auth" && <Navbar />}
        </>
    );
}