import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "NoUploadPDF | Private PDF tools", description: "A free PDF toolbox designed to keep your files on your computer." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}