import { ServicesSection } from "@/components/home/ServicesSection";
import { CTASection } from "@/components/home/CTASection";

export const metadata = {
    title: "Our Services | Radhay Global Connectd",
    description: "Explore our premium digital services including Web Development, SEO, AI Cyber Security, and Performance Marketing.",
};

export default function ServicesPage() {
    return (
        <div className="pt-24 pb-12">
            <div className="container mx-auto px-4 md:px-6 mb-12">
                <h1 className="text-4xl md:text-6xl font-bold mb-6 text-center">
                    Our <span className="text-gradient">Services</span>
                </h1>
                <p className="text-center text-gray-400 max-w-2xl mx-auto text-lg">
                    We combine creativity with technology to deliver solutions that are not just functional, but revolutionary.
                </p>
            </div>

            {/* Reusing the grid component but maybe we can customize it or just use it as is */}
            <ServicesSection />

            <CTASection />
        </div>
    );
}
