"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteData } from "@/data/siteData";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight } from "lucide-react";

export function PortfolioContent() {
    const [filter, setFilter] = useState("All");
    const categories = ["All", ...Array.from(new Set(siteData.portfolio.map(item => item.category)))];
    const filteredItems = filter === "All" ? siteData.portfolio : siteData.portfolio.filter(item => item.category === filter);

    return (
        <div className="pt-24 pb-20 container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-6xl font-bold mb-6">
                    Our <span className="text-gradient">Work</span>
                </h1>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    A showcase of our most innovative projects and digital transformations.
                </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-6 py-2 rounded-full border text-sm font-medium transition-all duration-300 ${filter === cat ? "bg-accent text-primary border-accent" : "bg-white/5 text-gray-400 border-white/10 hover:bg-white/10"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <AnimatePresence>
                    {filteredItems.map((item) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                            key={item.id}
                            className="group relative aspect-[4/3] rounded-2xl overflow-hidden glass-panel border border-white/10 cursor-pointer"
                        >
                            {/* 1. Image */}
                            <img
                                src={item.image}
                                alt={item.title}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                            {/* Content Content */}
                            <div className="absolute inset-0 p-6 flex flex-col justify-end">
                                {/* 2. Portfolio Name Overlay (ID or Category Label) */}
                                <div className="absolute top-6 right-6 px-3 py-1 glass-panel rounded-full text-xs font-mono text-accent border border-accent/20 backdrop-blur-md">
                                    {item.category}
                                </div>

                                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    {/* 3. Subheading */}
                                    <p className="text-accent text-sm font-medium mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                                        {item.subtitle || "Project Showcase"}
                                    </p>

                                    {/* 4. Main Heading */}
                                    <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
                                        {item.title}
                                    </h3>

                                    {/* 5. Project Description */}
                                    <p className="text-gray-300 text-sm mb-4 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                        {item.description}
                                    </p>

                                    {/* 6. Keywords/Tags */}
                                    <div className="flex flex-wrap gap-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150">
                                        {item.tags?.map((tag, i) => (
                                            <span key={i} className="text-[10px] px-2 py-1 rounded bg-white/10 text-gray-300 border border-white/5">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* 7. View Live Project Button */}
                                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                                        <Button
                                            size="sm"
                                            className="w-full bg-accent hover:bg-accent/90 text-primary font-bold"
                                            onClick={() => window.open(item.liveLink || "#", "_blank")}
                                        >
                                            View Live Project <ArrowUpRight className="ml-2 w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
