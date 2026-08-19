import localFont from "next/font/local";
import type { Metadata } from "next";
import "./globals.css";

const satoshi = localFont({
  src: "./fonts/Satoshi-Variable.woff2",
  variable: "--font-satoshi-variable",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HOUS3 Digital | Strategic Technology Partner",
  description:
    "Desenvolvemos soluções de infraestrutura, tecnologia, segurança e estratégia de produtos digitais com alinhamento total aos objetivos do negócio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={satoshi.variable}>
      <body>{children}</body>
    </html>
  );
}
