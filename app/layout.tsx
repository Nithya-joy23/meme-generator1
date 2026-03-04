import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MoodMeme | Find Your Meme Mood",
  description: "Transform your personality into a shareable meme card instantly. No login, no friction, pure vibes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased bg-bg-base text-foreground`}
      >
        <main className="min-h-screen">
          {children}
        </main>
        <Toaster position="bottom-center" toastOptions={{
          style: {
            background: '#13131A',
            color: '#F8F8F8',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          },
        }} />
      </body>
    </html>
  );
}
