"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import dynamic from "next/dynamic";

const GlobeScene = dynamic(() => import("@/components/3d/GlobeScene").then(mod => mod.GlobeScene), {
    ssr: false,
    loading: () => <div className="absolute inset-0 bg-[#020b1c] -z-10" />
});

export function HeroSection() {
    return (
        <section className="relative w-full h-screen min-h-[800px] flex items-center overflow-hidden">
            {/* 3D Background */}
            <GlobeScene />

            {/* Overlay Gradient for readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-0" />

            <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col justify-center h-full">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-2xl"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                        </span>
                        Future of Digital Marketing is Here
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                        Radhay Global <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-yellow-200">
                            Connectd
                        </span>
                    </h1>

                    <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
                        Radhay Global is a premium digital agency fusing AI technology with creative brilliance. We build immersive web experiences and data-driven marketing strategies.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link href="/contact">
                            <Button size="lg" className="w-full sm:w-auto hover:scale-105 transition-transform">
                                Get Your Proposal <ArrowRight className="w-4 h-4" />
                            </Button>
                        </Link>
                        <Link href="/services">
                            <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                                Explore Services
                            </Button>
                        </Link>
                    </div>

                    <div className="mt-12 flex items-center gap-8 text-sm text-gray-500">
                        <div className="flex -space-x-4">
                            {[
                                { src: "/brand/tss-logo.png", alt: "The Silicon Services" },
                                { src: "/brand/saraswati-logo.jpg", alt: "Saraswati Academy Public School" },
                                { src: "/brand/drishti-logo.jpg", alt: "Drishti News 24x7" },
                                { src: "/brand/kidzee-logo.png", alt: "Kidzee" },
                            ].map((logo, i) => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-white overflow-hidden relative">
                                    <Image
                                        src={logo.src}
                                        alt={logo.alt}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            ))}
                        </div>
                        <div>
                            <p className="font-semibold text-white">Trusted by 250+ Brands</p>
                            <div className="flex text-accent">★★★★★</div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: "reverse" }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
            >
                <span className="text-xs tracking-widest uppercase">Scroll to Explore</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent" />
            </motion.div>
        </section>
    );
}
