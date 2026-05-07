import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Optimisation du SEO
export const metadata: Metadata = {
  title: "Cabinet d'Avocats Associés | Prestige & Expertise",
  description: "Défense de vos intérêts et conseil juridique de haut niveau à Tunis.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="scroll-smooth">
      {/* Note: Next.js injecte automatiquement les polices si elles sont importées via Google Fonts dans le CSS, 
          mais veillez à ne pas doubler les classes 'antialiased' si elles sont déjà dans globals.css 
      */}
      <body className="antialiased overflow-x-hidden w-full bg-white text-[#0F172A]">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}