import { PortfolioContent } from "@/components/pages/PortfolioContent";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Our Work | Radhay Global Connectd",
    description: "Explore our portfolio of successful projects and digital transformations.",
};

export default function PortfolioPage() {
    return <PortfolioContent />;
}
