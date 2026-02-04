"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const items = [
    { id: 1, title: "Neon Cyberpunk", category: "Concept Art", size: "tall", color: "bg-purple-900" },
    { id: 2, title: "Eco Brutalism", category: "Architecture", size: "wide", color: "bg-emerald-900" },
    { id: 3, title: "Vogue 2049", category: "Fashion", size: "small", color: "bg-pink-900" },
    { id: 4, title: "Abstract Data", category: "Motion", size: "small", color: "bg-blue-900" },
    { id: 5, title: "Product Render", category: "Advertising", size: "wide", color: "bg-orange-900" },
    { id: 6, title: "Film Study", category: "Photography", size: "tall", color: "bg-neutral-800" },
];

export function ShowcaseGrid() {
    return (
        <section className="relative w-full py-24 bg-[#050505]">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="flex items-end justify-between mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold text-white">Made with elevaty.ai</h2>
                    <button className="hidden md:flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors">
                        View All Projects <ArrowUpRight className="w-4 h-4" />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[250px] gap-4">
                    {items.map((item, i) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className={`relative group overflow-hidden rounded-2xl border border-white/10 ${item.color} ${item.size === 'tall' ? 'md:row-span-2' : item.size === 'wide' ? 'md:col-span-2' : ''
                                }`}
                        >
                            {/* Placeholder Image Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/90 z-0" />

                            {/* Hover Scale Effect */}
                            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="absolute bottom-0 left-0 p-6 z-10 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                <div className="text-xs font-semibold text-accent mb-1">{item.category}</div>
                                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                            </div>

                            <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <ArrowUpRight className="w-4 h-4 text-white" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
