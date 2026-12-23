import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "LIFE OS 2027", description: "A focused workspace for learning, career growth and personal development." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }