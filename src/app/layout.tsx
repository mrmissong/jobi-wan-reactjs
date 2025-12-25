import NavbarWrapper from "@/components/common/NavbarWrapper";
import Footer from "@/components/common/Footer";
import { AuthProvider } from "./context/AuthContext";
import "../../styles/global.css";

export const metadata = {
  title: "Jobi-Wan Kenobi",
  description: "AI-powered job and resume assistant",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white">
        <AuthProvider>
          <NavbarWrapper />
          <main className="container mx-auto p-4">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
