import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import WhatsAppFloat from "@/components/layout/whatsapp-float";
import StructuredData from "@/components/seo/structured-data";
import { company } from "@/data/company";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const DESCRIPTION =
  "Materiais de construção, ferramentas, máquinas, equipamentos e suprimentos industriais. Fale com a equipe comercial da VENDMAZ e solicite seu orçamento.";

// Imagem de compartilhamento: pendente em docs/IMAGES.md (public/images/brand/og-image.jpg).
const OG_IMAGE = "/images/brand/og-image.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(company.website.url),
  title: {
    default: `${company.name} Comércio e Representações`,
    template: `%s | ${company.name}`,
  },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: company.name,
    title: company.legalName,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: company.legalName }],
  },
  twitter: {
    card: "summary_large_image",
    title: company.legalName,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const RootLayout = ({ children }: LayoutProps<"/">) => (
  <html
    lang="pt-BR"
    className={`${inter.variable} ${barlowCondensed.variable} h-full`}
  >
    <body className="flex min-h-full flex-col">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-control focus:bg-brand-navy focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Pular para o conteúdo
      </a>
      <StructuredData />
      <Header />
      <main id="conteudo" className="flex-1">
        {children}
      </main>
      <Footer />
      <WhatsAppFloat />
    </body>
  </html>
);

export default RootLayout;
