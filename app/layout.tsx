import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://parimalchakole.com"),
  title: "Parimal Chakole | AI Technical Project Manager",
  description:
    "AI Technical Project Manager with 6+ years leading AI, SaaS, hospitality, and enterprise delivery initiatives. PMP® and CSM® certified.",
  keywords: [
    "AI Technical Project Manager",
    "PMP",
    "CSM",
    "LLM Evaluation",
    "Prompt Engineering",
    "Generative AI",
    "Agile Delivery",
  ],
  openGraph: {
    title: "Parimal Chakole | AI Technical Project Manager",
    description:
      "Technical Project Management professional leading AI, SaaS, and enterprise programs with 6+ years of cross-functional delivery experience.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
