import type { Metadata } from "next";
import {
  Inter,
  Plus_Jakarta_Sans,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SiteProvider } from "@/context/SiteContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "WEZTURN — Creative Digital Agency & Software Engineering Studio",
    template: "%s | WEZTURN",
  },
  description:
    "Wezturn designs and develops powerful websites, web applications, mobile apps, e-commerce platforms, and custom software solutions.",
  keywords: [
    "WEZTURN",
    "Digital Agency",
    "Web Development",
    "Web Application Development",
    "Mobile App Development",
    "UI/UX Design",
    "Custom Software",
  ],
  openGraph: {
    title: "WEZTURN — Turning Ideas Into Digital Experiences",
    description:
      "We design and develop powerful websites, applications, and digital solutions that help businesses move forward.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className={`${inter.className} min-h-full flex flex-col`}>
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  );
}
