import "./globals.css";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import Providers from "@/components/providers/AdminAuthProvider";
import { Toaster } from "sonner";

export const metadata = {
  title: "AIthinkvera - Explore AI. Discover Possibilities.",
  description: "Discover, explore and compare the best AI tools for developers, creators, and students and bussiness.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Toaster
            position="bottom-right"
            richColors
            closeButton
            duration={3000}
          />
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
