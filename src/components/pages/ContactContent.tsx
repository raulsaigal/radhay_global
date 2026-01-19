"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ContactContent() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        service: "",
        message: "",
        honey: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.honey) return;

        setIsSubmitting(true);
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setIsSubmitting(false);
        setStatus("success");
        setFormData({ name: "", phone: "", email: "", service: "", message: "", honey: "" });
    };

    return (
        <div className="min-h-screen bg-background relative overflow-hidden">
            {/* WhatsApp Floating Button */}
            <a
                href="https://wa.me/919572263109"
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
            >
                <MessageSquare className="w-6 h-6" />
            </a>

            <section className="pt-32 pb-20 container mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">
                        Let's <span className="text-gradient">Connect</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Ready to transform your digital presence? Reach out to us for a consultation or quote.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info & Map */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-8"
                    >
                        <div className="glass-panel p-8 rounded-2xl space-y-6">
                            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-semibold text-white">Email Us</p>
                                    <a href="mailto:radhayglobalconnectd@gmail.com" className="text-gray-400 hover:text-accent transition-colors">
                                        radhayglobalconnectd@gmail.com
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-semibold text-white">Call Us</p>
                                    <a href="tel:+919572263109" className="text-gray-400 hover:text-accent transition-colors">
                                        +91-9572263109
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-semibold text-white">Visit Us</p>
                                    <p className="text-gray-400">
                                        2nd floor sona center, saguna more,<br />
                                        801503 danapur bihar
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="glass-panel p-2 rounded-2xl h-[300px] overflow-hidden">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3114.962921483739!2d85.0409849!3d25.623821799999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed57f8f89714f1%3A0xb4ace72e054878fe!2sDigital%20Marketing%20%7C%7C%20Radhay%20Global%20Connectd%20Pvt.Ltd.!5e1!3m2!1sen!2sin!4v1768198184626!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                className="rounded-xl grayscale hover:grayscale-0 transition-all duration-500"
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="glass-panel p-8 rounded-2xl"
                    >
                        <h3 className="text-2xl font-bold mb-6">Send Message</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input type="text" name="honey" value={formData.honey} onChange={handleChange} className="hidden" />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-300">Name</label>
                                    <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-accent outline-none transition-colors" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-300">Phone</label>
                                    <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-accent outline-none transition-colors" placeholder="+91..." />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300">Email</label>
                                <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-accent outline-none transition-colors" placeholder="john@example.com" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300">Service Interested In</label>
                                <select name="service" value={formData.service} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-accent outline-none transition-colors text-gray-300">
                                    <option value="" className="bg-gray-900">Select a Service</option>
                                    <option value="web-dev" className="bg-gray-900">Website Development</option>
                                    <option value="seo" className="bg-gray-900">SEO Optimization</option>
                                    <option value="social-media" className="bg-gray-900">Social Media Handling</option>
                                    <option value="cyber-security" className="bg-gray-900">AI Cyber Security</option>
                                    <option value="branding" className="bg-gray-900">Branding & Designing</option>
                                    <option value="marketing" className="bg-gray-900">Performance Marketing</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300">Message</label>
                                <textarea name="message" required rows={4} value={formData.message} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-accent outline-none transition-colors resize-none" placeholder="Tell us about your project..." />
                            </div>
                            <Button type="submit" className="w-full" size="lg" isLoading={isSubmitting} disabled={isSubmitting || status === "success"}>
                                {status === "success" ? "Message Sent!" : "Send Message"}
                                {!isSubmitting && status !== "success" && <Send className="ml-2 w-4 h-4" />}
                            </Button>
                        </form>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
