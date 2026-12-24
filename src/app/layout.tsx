import type { Metadata } from "next";
import { person } from "@/resources/config";
import "./globals.css";

export const metadata: Metadata = {
  title: `${person.name} – Portfolio`,
  description: person.role,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={person.locale}>
      <body>{children}</body>
    </html>
  );
}
