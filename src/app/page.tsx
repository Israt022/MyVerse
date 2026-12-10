import type { Metadata } from "next";
import HomeContent from "@/component/home/HomeContent";

export const metadata: Metadata = {
  title: "Home | MyVerse",
  description: "Discover creative work and connect with artists on MyVerse.",
};

export default function HomePage() {
  return <HomeContent />;
}