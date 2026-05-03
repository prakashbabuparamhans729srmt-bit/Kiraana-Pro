import type { Metadata, Viewport } from "next";
import { PT_Sans } from "next/font/google";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/common/theme-provider";
import { AppProvider } from "@/lib/app-provider";
import { FirebaseClientProvider } from "@/firebase/client-provider";
import "./globals.css";

const ptSans = PT_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Kiraana AI Pro - 101% Full App",
  description: "The Ultimate Smart Kirana Store Management System. Install now on Mobile and PC.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Kiraana Pro",
    startupImage: "https://picsum.photos/seed/appicon/512/512",
  },
  formatDetection: {
    telephone: false,
  },
  applicationName: "Kiraana AI Pro",
  authors: [{ name: "Kiraana Pro Team" }],
  generator: "Next.js",
  keywords: ["Kirana", "Store", "AI", "Inventory", "Billing", "India", "PWA"],
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "https://picsum.photos/seed/appicon/192/192",
    apple: "https://picsum.photos/seed/appicon/192/192",
  }
};

export const viewport: Viewport = {
  themeColor: "#f59e0b",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          ptSans.variable
        )}
      >
        <ThemeProvider>
          <FirebaseClientProvider>
            <AppProvider>
              {children}
            </AppProvider>
          </FirebaseClientProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
