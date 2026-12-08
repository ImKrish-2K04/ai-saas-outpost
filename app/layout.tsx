import type { Metadata } from "next";
import { Archivo, Bricolage_Grotesque, Roboto } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { AppShell } from "@/components/app-shell";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/ui/themes";
import SmoothScroll from "@/components/smooth-scroll";

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

const roboto = Roboto({
  weight: "variable",
  variable: "--font-roboto",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Outpost: Agentic Workspace",
  description:
    "An AI agent that draws and writes alongside with you and your team, live.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} ${archivo.variable} ${roboto.variable} h-full antialiased`}
    >
      <body className="flex flex-col min-h-full">
        <ClerkProvider
          appearance={{
            theme: dark,
            variables: {
              colorPrimary: "oklch(0.70 0.25 90)",
              colorBackground: "oklch(0.22 0.01 100)",
            },
          }}
        >
          <TooltipProvider>
            <AppShell>
              <SmoothScroll>{children}</SmoothScroll>
            </AppShell>
            <Toaster richColors />
          </TooltipProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
