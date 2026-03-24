import type { Metadata } from "next";
import "./globals.css";
import NavBar from "@/components/NavBar";

export const metadata: Metadata = {
  title: "Magic Teacher - Save Time With AI!",
  description:
    "The #1 website on the internet for teachers who are tired and want AI to do stuff.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="page-wrapper">
          <NavBar />
          {children}
        </div>
      </body>
    </html>
  );
}
