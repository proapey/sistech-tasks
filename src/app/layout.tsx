import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body className="h-screen flex flex-col overflow-hidden">
        <Navbar />
        <div className="flex-1 flex overflow-y-auto">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
