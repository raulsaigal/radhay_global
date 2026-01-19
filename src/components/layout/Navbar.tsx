"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe, ChevronDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { siteData } from "@/data/siteData";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Case Studies", href: "/portfolio" },
    { name: "Contact", href: "/contact" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [isServicesOpen, setIsServicesOpen] = useState(false); // For mobile
    const [isDesktopServicesHovered, setIsDesktopServicesHovered] = useState(false); // For desktop
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                scrolled ? "glass-panel py-3" : "bg-transparent py-5"
            )}
        >
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="relative w-10 h-10 overflow-hidden rounded-full border border-accent/20 group-hover:border-accent/100 transition-colors">
                        <img
                            src="/brand/logo.jpg"
                            alt="Radhay Global"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl font-bold font-sans tracking-wide text-foreground">
                            RADHAY<span className="text-accent">GLOBAL</span>
                        </span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => {
                        if (link.name === "Services") {
                            return (
                                <div
                                    key={link.href}
                                    className="relative"
                                    onMouseEnter={() => setIsDesktopServicesHovered(true)}
                                    onMouseLeave={() => setIsDesktopServicesHovered(false)}
                                >
                                    <Link
                                        href={link.href}
                                        className={cn(
                                            "text-sm font-medium transition-colors hover:text-accent relative py-3 flex items-center gap-1",
                                            pathname.startsWith("/services") ? "text-accent" : "text-foreground/80"
                                        )}
                                    >
                                        {link.name}
                                        <ChevronDown className={cn("w-3 h-3 transition-transform", isDesktopServicesHovered ? "rotate-180" : "")} />
                                        {pathname === link.href && (
                                            <motion.div
                                                layoutId="navbar-underline"
                                                className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                                            />
                                        )}
                                    </Link>

                                    {/* Dropdown */}
                                    <AnimatePresence>
                                        {isDesktopServicesHovered && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
                                                animate={{ opacity: 1, y: 0, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
                                                exit={{ opacity: 0, y: 10, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
                                                transition={{ duration: 0.2 }}
                                                className="absolute top-full left-1/2 -translate-x-1/2 w-[600px] bg-[#02060f]/95 border border-white/10 backdrop-blur-md rounded-xl p-6 shadow-2xl z-50 grid grid-cols-2 gap-4"
                                            >
                                                {siteData.services.map((service) => (
                                                    <Link
                                                        key={service.id}
                                                        href={`/services/${service.id}`}
                                                        className="flex items-start gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors group/item"
                                                    >
                                                        <div className="p-2 rounded-md bg-white/5 border border-white/10 group-hover/item:border-[var(--service-color)]/50 transition-colors" style={{ "--service-color": service.color } as React.CSSProperties}>
                                                            <service.icon className="w-5 h-5 text-gray-300 group-hover/item:text-[var(--service-color)] transition-colors" />
                                                        </div>
                                                        <div>
                                                            <div className="text-sm font-semibold text-white group-hover/item:text-accent transition-colors">{service.title}</div>
                                                            <div className="text-xs text-gray-500 line-clamp-2">{service.shortDesc}</div>
                                                        </div>
                                                    </Link>
                                                ))}
                                                <div className="col-span-2 mt-2 pt-4 border-t border-white/10 flex justify-between items-center">
                                                    <div className="text-xs text-gray-500">Need specific solution?</div>
                                                    <Link href="/services" className="text-xs text-accent hover:underline flex items-center gap-1">
                                                        View All Services <ArrowRight className="w-3 h-3" />
                                                    </Link>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        }

                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-accent relative py-1",
                                    pathname === link.href ? "text-accent" : "text-foreground/80"
                                )}
                            >
                                {link.name}
                                {pathname === link.href && (
                                    <motion.div
                                        layoutId="navbar-underline"
                                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                                    />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* CTA & Mobile Toggle */}
                <div className="flex items-center gap-4">
                    <Link href="/contact" className="hidden md:block">
                        <Button variant="primary" size="sm">
                            Get a Quote
                        </Button>
                    </Link>

                    <button
                        className="md:hidden text-foreground hover:text-accent transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass-panel border-t border-white/10 overflow-hidden"
                    >
                        <nav className="flex flex-col p-4 gap-2">
                            {navLinks.map((link) => {
                                if (link.name === "Services") {
                                    return (
                                        <div key={link.href} className="flex flex-col border-b border-white/5">
                                            <div
                                                className={cn(
                                                    "flex items-center justify-between text-lg font-medium py-3 cursor-pointer",
                                                    pathname.startsWith("/services") ? "text-accent" : "text-foreground/80"
                                                )}
                                                onClick={() => setIsServicesOpen(!isServicesOpen)}
                                            >
                                                Services
                                                <ChevronDown className={cn("w-5 h-5 transition-transform", isServicesOpen ? "rotate-180" : "")} />
                                            </div>
                                            <AnimatePresence>
                                                {isServicesOpen && (
                                                    <motion.div
                                                        initial={{ opacity: 0, height: 0 }}
                                                        animate={{ opacity: 1, height: "auto" }}
                                                        exit={{ opacity: 0, height: 0 }}
                                                        className="overflow-hidden pl-4 pb-2"
                                                    >
                                                        {siteData.services.map((service) => (
                                                            <Link
                                                                key={service.id}
                                                                href={`/services/${service.id}`}
                                                                onClick={() => setIsOpen(false)}
                                                                className="block py-2 text-sm text-gray-400 hover:text-white"
                                                            >
                                                                {service.title}
                                                            </Link>
                                                        ))}
                                                        <Link
                                                            href="/services"
                                                            onClick={() => setIsOpen(false)}
                                                            className="block py-2 text-sm text-accent font-medium mt-1"
                                                        >
                                                            View All Services
                                                        </Link>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    );
                                }

                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className={cn(
                                            "text-lg font-medium py-3 border-b border-white/5",
                                            pathname === link.href ? "text-accent" : "text-foreground/80"
                                        )}
                                    >
                                        {link.name}
                                    </Link>
                                );
                            })}
                            <Link href="/contact" onClick={() => setIsOpen(false)} className="mt-4">
                                <Button variant="primary" className="w-full">
                                    Get a Quote
                                </Button>
                            </Link>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
