import "./globals.css";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import Providers from "@/components/providers/AdminAuthProvider";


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
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
