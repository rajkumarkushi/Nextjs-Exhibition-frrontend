// app/layout.tsx
"use client";

import React from "react";
import { usePathname } from "next/navigation"; // ✅ import pathname
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { AuthProvider } from "./Context/Authcontext";
import Navbar from "./components/Navbar";
import AuthModal from "./components/common/AuthModal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showAuthModal, setShowAuthModal] = React.useState(false);
  const openAuthModal = React.useCallback(() => setShowAuthModal(true), []);
  const closeAuthModal = React.useCallback(() => setShowAuthModal(false), []);

  const pathname = usePathname(); // ✅ current route

  // hide navbar on these routes
  const hideNavbar =
    pathname?.startsWith("/auth") || pathname?.startsWith("/admin-auth");

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <AuthProvider>
          {!hideNavbar && <Navbar onAuthOpen={openAuthModal} />} {/* ✅ conditionally render */}

          {children}

          <AuthModal
            isOpen={showAuthModal}
            onClose={closeAuthModal}
            onSuccess={() => closeAuthModal()}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
