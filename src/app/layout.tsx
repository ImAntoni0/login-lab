import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "login-lab",
  description: "Proyecto educativo para aprender autenticación web",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
