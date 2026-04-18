import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Vagas Bot - Jorge Eduardo",
  description: "Gerencie suas notificações de vagas de TI",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br" className="root">
      <body className={`${geistSans.className} bg-background text-foreground antialiased`}>
        {children}
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}