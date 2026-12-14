import type { Metadata, Viewport } from "next";
import { EB_Garamond, Jost } from "next/font/google";
import { CLINICA } from "@/lib/viver";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const titulo = EB_Garamond({ variable: "--font-garamond", subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"] });
const texto = Jost({ variable: "--font-jost", subsets: ["latin"], weight: ["400", "500", "600"] });

const descricao =
  "Site de demonstração de uma clínica multiprofissional fictícia: fisioterapia, nutrição, dermatologia, fonoaudiologia e a Roda Viver.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: "Vale Viver | Clínica fictícia (demonstração)",
  description: descricao,
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
  openGraph: {
    title: CLINICA.completo,
    description: CLINICA.lema,
    locale: "pt_BR",
    type: "website",
    siteName: CLINICA.nome,
  },
  twitter: { card: "summary_large_image", title: CLINICA.completo, description: CLINICA.lema },
};

export const viewport: Viewport = { themeColor: "#10302b" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${texto.variable} antialiased`}>
      <head>
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}.linhas .l>span{transform:none!important}.manifesto .w{opacity:1!important}"}</style>
        </noscript>
      </head>
      <body className="font-sans">
        {children}
      </body>
    </html>
  );
}
