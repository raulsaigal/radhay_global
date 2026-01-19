"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { siteData } from "@/data/siteData";
import { Button } from "@/components/ui/Button";

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

export function ServicesSection() {
    return (
        <section className="py-24 relative bg-[#02060f]">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Our <span className="text-gradient">Services</span>
                    </h2>
                    <p className="text-gray-400">
                        Comprehensive digital solutions powered by AI and orbital innovation.
                    </p>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {siteData.services.map((service) => {
                        const Icon = service.icon;
                        return (
                            <motion.div
                                key={service.id}
                                variants={item}
                                className="group relative h-full glass-panel p-8 rounded-2xl hover:border-accent/40 transition-colors"
                                style={{ "--accent-glow": service.color } as React.CSSProperties}
                            >
                                {/* Glow Effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-glow)]/0 to-[var(--accent-glow)]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

                                <div className="relative z-10 flex flex-col h-full">
                                    <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                        <Icon className="w-7 h-7 text-white group-hover:text-[var(--accent-glow)] transition-colors" />
                                    </div>

                                    <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                                    <p className="text-gray-400 mb-6 flex-grow leading-relaxed">
                                        {service.shortDesc}
                                    </p>

                                    <ul className="mb-6 space-y-2">
                                        {service.features.slice(0, 2).map((feature, i) => (
                                            <li key={i} className="flex items-center gap-2 text-sm text-gray-500">
                                                <div className="w-1 h-1 rounded-full bg-accent" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>

                                    <Link href={`/services/${service.id}`} className="mt-auto">
                                        <Button variant="ghost" className="w-full justify-between hover:bg-white/5 border border-transparent hover:border-white/10">
                                            Learn More
                                            <ArrowUpRight className="w-4 h-4" />
                                        </Button>
                                    </Link>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
