import type { Metadata } from "next";
import HomePageContent from "./components/HomePageContent";

export const metadata: Metadata = {
  title: "Mistri — Industrial Engineering & Heavy Civil Construction",
  description:
    "Precision heavy civil infrastructure, highways, runways, deep excavation, and structural steel engineering since 1980.",
};

export default function HomePage() {
  return <HomePageContent />;
}
