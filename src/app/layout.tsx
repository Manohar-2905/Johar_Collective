import { RouteTransition } from "@/components/route-transition";
import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "lenis/dist/lenis.css";
import "./globals.css";
export const metadata: Metadata = { title: "Johar Collective — Local voices. Lasting influence.", description: "Connecting brands with Jharkhand’s creators. Influencer marketing, brand promotions, events and press through a network of 300+ creators." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}<RouteTransition/></body></html>; }
