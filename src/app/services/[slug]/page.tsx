import { siteData } from "@/data/siteData";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTASection } from "@/components/home/CTASection";
import { ServiceDetails } from "@/components/services/ServiceDetails";

// Generate static params for all services
export function generateStaticParams() {
    return siteData.services.map((service) => ({
        slug: service.id,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const service = siteData.services.find((s) => s.id === slug);
    if (!service) return { title: "Service Not Found" };

    return {
        title: `${service.title} | Radhay Global`,
        description: service.shortDesc,
    };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const service = siteData.services.find((s) => s.id === slug);

    if (!service) {
        notFound();
    }

    const Icon = service.icon;

    return (
        <main className="min-h-screen pt-24 pb-12">
            {/* Hero Section */}
            <section className="container mx-auto px-4 md:px-6 mb-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    <div className="order-2 lg:order-1">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6">
                            Premium Service
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">{service.title}</h1>
                        <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                            {service.details}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link href="/contact">
                                <Button size="lg">
                                    Get a Quote <ArrowRight className="ml-2 w-4 h-4" />
                                </Button>
                            </Link>
                            <Link href="tel:+919572263109">
                                <Button variant="outline" size="lg">Call Now</Button>
                            </Link>
                        </div>
                    </div>

                    <div
                        className="order-1 lg:order-2 h-[400px] rounded-2xl bg-gradient-to-br from-primary-light to-transparent border border-white/5 flex items-center justify-center relative overflow-hidden group"
                        style={{ "--accent-glow": service.color } as React.CSSProperties}
                    >
                        {/* Background subtle glow matching service color */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[var(--accent-glow)]/20 to-transparent opacity-50 group-hover:opacity-80 transition-opacity duration-500" />

                        {/* 3D Icon - Vibrancy Enhanced */}
                        <div className="relative z-10 p-8 rounded-full bg-[var(--accent-glow)]/5 border border-[var(--accent-glow)]/20 shadow-[0_0_50px_-10px_var(--accent-glow)] group-hover:shadow-[0_0_80px_-10px_var(--accent-glow)] transition-all duration-500 group-hover:scale-105">
                            <Icon className="w-32 h-32 text-[var(--accent-glow)] animate-float drop-shadow-[0_0_15px_rgba(0,0,0,0.5)] group-hover:drop-shadow-[0_0_25px_var(--accent-glow)] transition-all duration-300" />
                        </div>

                        {/* Decor Elements - Bolder and Brand Colored */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[22rem] h-[22rem] border border-[var(--accent-glow)]/20 rounded-full animate-[spin_20s_linear_infinite]" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border-2 border-[var(--accent-glow)]/30 rounded-full animate-[spin_15s_linear_infinite_reverse] border-dashed" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 border border-[var(--accent-glow)]/50 rounded-full animate-[spin_10s_linear_infinite] opacity-70" />
                    </div>

                </div>
            </section>

            {/* Service Details (Carousel, Stats, Tech, Process) */}
            <ServiceDetails serviceId={slug} />

            <CTASection />
        </main>
    );
}
