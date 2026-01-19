"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, Globe, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

const footerLinks = {
    services: [
        { name: "Website Development", href: "/services/web-development" },
        { name: "SEO Optimization", href: "/services/seo" },
        { name: "Social Media Handling", href: "/services/social-media" },
        { name: "AI Cyber Security", href: "/services/cyber-security" },
        { name: "Branding & Designing", href: "/services/branding" },
        { name: "Performance Marketing", href: "/services/performance-marketing" },
    ],
    company: [
        { name: "About Us", href: "/about" },
        { name: "Our Process", href: "/about#process" },
        { name: "Case Studies", href: "/portfolio" },
        { name: "Contact", href: "/contact" },
        { name: "Privacy Policy", href: "/privacy-policy" },
    ],
};

export function Footer() {
    return (
        <footer className="relative bg-[#02060f] border-t border-white/5 pt-20 pb-10 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-[#02060f] to-[#02060f] pointer-events-none" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="w-10 h-10 rounded-full border border-accent/20 overflow-hidden">
                                <img src="/brand/logo.jpg" alt="Logo" className="w-full h-full object-cover" />
                            </div>
                            <span className="text-xl font-bold font-sans text-white">
                                RADHAY<span className="text-accent">GLOBAL</span>
                            </span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Transforming businesses with AI-powered marketing, cutting-edge web development, and next-gen security solutions. The future of digital excellence is here.
                        </p>
                        <div className="flex gap-4">
                            {[
                                { Icon: Facebook, href: "https://www.facebook.com/profile.php?id=61582086973957" },
                                { Icon: Twitter, href: "https://x.com/RadhayGlobal" },
                                { Icon: Instagram, href: "https://www.instagram.com/radhay_global_connectd/" },
                                { Icon: Linkedin, href: "https://www.linkedin.com/in/radhayglobalconnectd/" }
                            ].map(({ Icon, href }, i) => (
                                <a
                                    key={i}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent hover:scale-110 transition-all duration-300 bg-white/5 hover:bg-white/10"
                                >
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-6">Services</h3>
                        <ul className="space-y-3">
                            {footerLinks.services.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-gray-400 hover:text-accent text-sm flex items-center gap-2 group transition-colors">
                                        <span className="w-1 h-1 rounded-full bg-accent/50 group-hover:bg-accent group-hover:scale-150 transition-all" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-6">Company</h3>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-gray-400 hover:text-accent text-sm transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-6">
                        <h3 className="text-white font-semibold">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-gray-400 text-sm">
                                <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                                <a href="mailto:radhayglobalconnectd@gmail.com" className="hover:text-white transition-colors">
                                    radhayglobalconnectd@gmail.com
                                </a>
                            </li>
                            <li className="flex items-start gap-3 text-gray-400 text-sm">
                                <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                                <a href="tel:+919572263109" className="hover:text-white transition-colors">
                                    +91-9572263109
                                </a>
                            </li>
                            <li className="flex items-start gap-3 text-gray-400 text-sm">
                                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                                <span>
                                    2nd floor sona center, saguna more,<br />
                                    801503 danapur bihar
                                </span>
                            </li>
                        </ul>
                        <Button size="sm" variant="outline" className="w-full justify-between group">
                            Get Directions <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <p>© {new Date().getFullYear()} Radhay Global Connectd Pvt Ltd. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
