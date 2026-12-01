import type { Metadata } from "next";
import "./globals.css";
import { SiteProvider } from "@/components/SiteProvider";
import LayoutShell from "@/components/LayoutShell";

export const metadata: Metadata = {
  title: "AB Maven | Beauty Studio",
  description: "Thoughtful makeup artistry, beauty services and essentials by AB Maven."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteProvider><LayoutShell>{children}</LayoutShell></SiteProvider></body></html>;
}
