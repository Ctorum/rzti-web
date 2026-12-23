import type { Metadata } from "next";
import "@fontsource-variable/source-sans-3";
import "@fontsource-variable/source-serif-4";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rzti.com.br"),
  title: "RZTI | Consultoria TOTVS RM em São Paulo",
  description:
    "Rezende Tecnologia em Serviços: consultoria TOTVS RM, eSocial TAF/TSS e bancos de dados Oracle e SQL Server.",
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
