import { AboutContent } from "@/components/pages/AboutContent";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Us | Radhay Global Connectd",
    description: "Learn about our mission to redefine the digital future with AI and creativity.",
};

export default function AboutPage() {
    return <AboutContent />;
}
