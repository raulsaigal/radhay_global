"use client";

import { motion } from "framer-motion";
import { Flag, Users, Target, Zap, Rocket } from "lucide-react";

export function AboutContent() {
    const steps = [
        { title: "Discovery", desc: "We analyze your brand, market, and goals to build a roadmap.", icon: Target },
        { title: "Strategy", desc: "Our AI agents structure a data-driven campaign tailored for you.", icon: Zap },
        { title: "Execution", desc: "We deploy high-impact web & marketing solutions.", icon: Rocket }, // Reusing ScanIcon or similar
        { title: "Scaling", desc: "Continuous optimization to ensure exponential growth.", icon: Users },
    ];

    return (
        <div className="pt-24 pb-20">
            <div className="container mx-auto px-4 md:px-6 mb-24 text-center">
                <h1 className="text-4xl md:text-6xl font-bold mb-6">
                    About <span className="text-gradient">Radhay Global</span>
                </h1>
                <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                    We are more than a digital agency; we are architects of the future. By fusing artificial intelligence with human creativity, we redefine what's possible in the digital realm.
                </p>
            </div>

            <section className="container mx-auto px-4 md:px-6 mb-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden group"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                        <img
                            src="/images/about/mission-vision.jpg"
                            alt="Mission and Vision"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                    </motion.div>

                    <div className="space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="glass-panel p-8 rounded-2xl border-l-4 border-accent relative overflow-hidden group"
                        >
                            <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="relative z-10">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="p-3 rounded-full bg-accent/20">
                                        <Flag className="w-6 h-6 text-accent" />
                                    </div>
                                    <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Our Mission</h2>
                                </div>
                                <p className="text-gray-400 leading-relaxed">
                                    To empower businesses with futuristic tools and strategies that ensure they don't just survive but dominate in the digital era.
                                    We are passionate about using technology to solve business problems. Whether you need an enterprise software solution, a custom web application, a digital marketing campaign, an Meta ads campaign, or a social media management solution, our team of experts is here to help you.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="glass-panel p-8 rounded-2xl border-l-4 border-primary-light relative overflow-hidden group"
                        >
                            <div className="absolute inset-0 bg-primary-light/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="relative z-10">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="p-3 rounded-full bg-primary-light/20">
                                        <Users className="w-6 h-6 text-primary-light" />
                                    </div>
                                    <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Our Vision</h2>
                                </div>
                                <p className="text-gray-400 leading-relaxed">
                                    To be the global node for innovation, connecting brands with their audiences through seamless, intelligent, and immersive experiences.
                                    To build a future where every business—small or large—can confidently compete and grow online by combining the power of AI with strategy-led digital marketing, creative branding, high-converting websites, and strong cybersecurity. We aim to make advanced technology and performance-driven promotion accessible to every startup, local business, and established brand, so they can attract the right customers, build trust, and scale sustainably in the digital world.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="bg-white/5 py-20 relative">
                <div className="container mx-auto px-4 md:px-6">
                    <h2 className="text-3xl font-bold mb-16 text-center">Our Process</h2>
                    <div className="relative">
                        <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 hidden md:block" />
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                            {steps.map((step, i) => {
                                const Icon = step.icon;
                                return (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.2 }}
                                        className="glass-panel p-6 rounded-xl text-center hover:-translate-y-2 transition-transform duration-300"
                                    >
                                        <div className="w-12 h-12 mx-auto bg-accent rounded-full flex items-center justify-center text-primary mb-4 relative z-10 ring-8 ring-background">
                                            <Icon className="w-6 h-6" />
                                        </div>
                                        <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                                        <p className="text-sm text-gray-400">{step.desc}</p>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
