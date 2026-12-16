import type { Metadata, Viewport } from "next";
import { Bungee, Russo_One, Viga } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const bungee = Bungee({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bungee",
  display: "swap",
});

const russoOne = Russo_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-russo-one",
  display: "swap",
});

const viga = Viga({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-viga",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6FAFD" },
    { media: "(prefers-color-scheme: dark)", color: "#0A1931" },
  ],
};

export const metadata: Metadata = {
  title: "ebukaar — Full-Stack Video Editor & Web3 Partnerships",
  description:
    "Portfolio of ebukaar (Ebuka Chinemerem): Full-Stack Video Editor (Web2) and Business Development, Collaboration and Partnership Manager (Web3).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bungee.variable} ${russoOne.variable} ${viga.variable}`}
      suppressHydrationWarning
    >
      <body
        className="font-sans antialiased selection:bg-[#4A7FA7] selection:text-[#F6FAFD]"
        suppressHydrationWarning
      >
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var t = localStorage.getItem('ebukaar-appearance');
                if (t === 'dark') {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (e) {}
            `,
          }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
