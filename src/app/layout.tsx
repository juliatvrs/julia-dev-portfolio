import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { Aurora } from "@/components/background/Aurora";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

import "./globals.css";

const bricolage = localFont({
  src: "../fonts/bricolage-grotesque-800.woff2",
  weight: "800",
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  title: "Júlia Tavares | Desenvolvedora Full Stack Júnior",
  description: "Transformo ideias em aplicações web, da interface ao banco de dados.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    // O next-themes altera o <html> antes da hidratação, por isso o aviso é suprimido
    <html lang="pt-BR" className={bricolage.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Aurora />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
