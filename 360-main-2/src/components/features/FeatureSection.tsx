"use client";

import { motion } from "framer-motion";
import { Check, Zap, Layers, Image as ImageIcon } from "lucide-react";

const features = [
    {
        title: "One unified process",
        description: "Bring your ideas to life faster than ever before. Every creative AI tool, connected in one environment.",
        icon: Layers,
        align: "left",
    },
    {
        title: "Create at the speed of thought",
        description: "Speak your ideas into existence with a high degree of creative control. Iterate endlessly without friction.",
        icon: Zap,
        align: "right",
    },
];

export function FeatureSection() {
    return (
        <section className="relative z-10 bg-[#050505] py-24">
            <div className="container px-4 md:px-6 mx-auto space-y-32">
                {features.map((feature, i) => (
                    <div key={i} className={`flex flex-col md:flex-row items-center gap-12 md:gap-24 ${feature.align === 'right' ? 'md:flex-row-reverse' : ''}`}>
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            viewport={{ once: true, margin: "-100px" }}
                            className="flex-1 space-y-6"
                        >
                            <div className="inline-flex items-center justify-center p-3 rounded-xl bg-white/5 border border-white/10 text-white">
                                <feature.icon className="w-6 h-6" />
                            </div>
                            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">{feature.title}</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
                                {feature.description}
                            </p>
                            <ul className="space-y-3 pt-4">
                                {["Real-time collaboration", "Version history", "Asset management"].map((item, j) => (
                                    <li key={j} className="flex items-center gap-3 text-sm text-neutral-400">
                                        <div className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-500">
                                            <Check className="w-3 h-3" />
                                        </div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            viewport={{ once: true, margin: "-100px" }}
                            className="flex-1 w-full aspect-video rounded-2xl border border-white/10 bg-neutral-900/50 overflow-hidden relative group"
                        >
                            {/* Mock UI Interface */}
                            <div className="absolute inset-0 bg-gradient-to-br from-neutral-800/50 to-neutral-900/50" />
                            <div className="absolute top-4 left-4 right-4 h-8 bg-black/20 rounded-full flex items-center px-4 gap-2">
                                <div className="w-2 h-2 rounded-full bg-red-500/50" />
                                <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                                <div className="w-2 h-2 rounded-full bg-green-500/50" />
                            </div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <ImageIcon className="w-16 h-16 text-white/5 group-hover:text-white/10 transition-colors duration-500" />
                            </div>
                        </motion.div>
                    </div>
                ))}

                {/* Bento Grid / Pricing Teaser */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="rounded-3xl border border-white/10 bg-neutral-900/20 p-8 md:p-12 text-center space-y-8 overflow-hidden relative"
                >
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.05)_0%,transparent_50%)]" />

                    <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                        <h2 className="text-3xl md:text-5xl font-bold text-white">Simple, transparent pricing.</h2>
                        <p className="text-lg text-muted-foreground">
                            Choose the plan that fits your needs. No hidden fees, cancel anytime.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8">
                            {[
                                { label: "Starter", val: "Free" },
                                { label: "Pro", val: "$29/mo" },
                                { label: "Team", val: "Contact us" }
                            ].map((plan, k) => (
                                <div key={k} className="p-6 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                                    <div className="text-sm text-neutral-400 mb-2">{plan.label}</div>
                                    <div className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors">{plan.val}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
