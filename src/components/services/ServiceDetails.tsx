"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { siteData } from "@/data/siteData";
import { CheckCircle, Zap, TrendingUp, ShieldCheck } from "lucide-react";

export function ServiceDetails({ serviceId }: { serviceId: string }) {
    const service = siteData.services.find((s) => s.id === serviceId);

    if (!service) return null;

    return (
        <div className="flex flex-col gap-24">
            {/* 1. Image Carousel (Infinite Marquee) */}
            {service.carouselImages && (
                <section className="w-full overflow-hidden py-10 bg-white/5 border-y border-white/10">
                    <div className="relative w-full max-w-[100vw]">
                        <div className="flex w-max gap-8 animate-marquee hover:[animation-play-state:paused]">
                            {[...service.carouselImages, ...service.carouselImages, ...service.carouselImages].map((img, i) => (
                                <div key={i} className="relative w-[300px] h-[200px] md:w-[400px] md:h-[260px] rounded-xl overflow-hidden shadow-lg border border-white/10 shrink-0">
                                    <Image
                                        src={img}
                                        alt={`${service.title} showcase ${i}`}
                                        fill
                                        className="object-cover hover:scale-110 transition-transform duration-500"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 2. Stats Section */}
            {service.serviceStats && (
                <section className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {service.serviceStats.map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 flex flex-col items-center text-center hover:border-accent/40 transition-colors"
                            >
                                <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-sm uppercase tracking-wider text-accent font-medium">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </section>
            )}

            {/* 3. Technologies Used */}
            {service.technologies && (
                <section className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4">Tech <span className="text-accent">Stack</span></h2>
                        <p className="text-gray-400">Powered by the latest tools and frameworks.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {service.technologies.map((tech, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
                                className="group relative h-72 rounded-2xl overflow-hidden border border-white/10 bg-white/5 hover:border-accent/40 hover:shadow-[0_0_30px_-5px_var(--accent-glow)] transition-all duration-500"
                                style={{ "--accent-glow": service.color || "#00f2ff" } as React.CSSProperties}
                            >
                                {/* Background Image */}
                                <Image
                                    src={tech.icon}
                                    alt={tech.name}
                                    fill
                                    className="object-cover opacity-60 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700"
                                />

                                {/* Overlay Gradient - Stronger at bottom for text readability */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300" />

                                {/* Content Container */}
                                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-accent transition-colors duration-300">{tech.name}</h3>

                                        {/* Description - Revealed on Hover */}
                                        <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-in-out">
                                            <div className="overflow-hidden">
                                                <p className="text-sm text-gray-300 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                                    {/* @ts-ignore - description is optional in siteData */}
                                                    {tech.description || "Powerful technology driving this service."}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="w-12 h-1 bg-accent rounded-full mt-4 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>
            )}

            {/* 4. Process */}
            {service.process && (
                <section className="container mx-auto px-4 md:px-6 relative">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4">Our <span className="text-accent">Process</span></h2>
                        <p className="text-gray-400">A systematic approach to delivering excellence.</p>
                    </div>

                    <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden lg:block absolute top-[2.5rem] left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-accent/50 to-transparent z-0" />

                        {service.process.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                className="relative z-10 flex flex-col items-center text-center group"
                            >
                                <div className="w-20 h-20 rounded-full bg-[#02060f] border-2 border-accent/30 flex items-center justify-center mb-6 group-hover:border-accent group-hover:scale-110 transition-all duration-300 shadow-[0_0_20px_rgba(var(--accent-rgb),0.2)]">
                                    <span className="text-2xl font-bold text-accent">{i + 1}</span>
                                </div>
                                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                <p className="text-sm text-gray-400 leading-relaxed md:px-4">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
