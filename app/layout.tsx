import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  weight: '400',
  subsets: ['latin'],
  style: 'normal',
  variable: "--font-fraunces",
})

export const metadata: Metadata = {
  title: "Amabé",
  description: "Repostería fina",
  icons: '/amabe_isotipo.svg',
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col justify-center items-center">{children}</body>
    </html>
  );
}
