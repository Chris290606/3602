"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Image as ImageIcon, FileText, Megaphone } from "lucide-react";

const works = [
    {
        id: 1,
        title: "Rebrand E-shopu",
        category: "Visual Identity",
        author: "Jana M.",
        icon: ImageIcon,
        color: "bg-purple-500"
    },
    {
        id: 2,
        title: "LinkedIn Strategie",
        category: "Copywriting",
        author: "Tomáš K.",
        icon: FileText,
        color: "bg-blue-500"
    },
    {
        id: 3,
        title: "Launch Kampaň",
        category: "Marketing",
        author: "David L.",
        icon: Megaphone,
        color: "bg-orange-500"
    },
    {
        id: 4,
        title: "AI Produktové Foto",
        category: "GenAI Art",
        author: "Petra H.",
        icon: ImageIcon,
        color: "bg-pink-500"
    }
];

export function StudentShowcase() {
    return (
        <section className="py-32 bg-black relative">
            <div className="container px-4 md:px-6 mx-auto">

                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                            Výsledky, které <br />
                            <span className="text-neutral-500">mluví za vše</span>
                        </h2>
                        <p className="text-lg text-neutral-400 max-w-md">
                            Ukázky reálných projektů našich studentů vytvořených během 8 týdnů.
                        </p>
                    </div>
                    <button className="px-6 py-3 rounded-full border border-white/10 text-white hover:bg-white/5 transition-colors flex items-center gap-2">
                        Zobrazit celou galerii <ArrowUpRight className="w-4 h-4" />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {works.map((work, i) => (
                        <motion.div
                            key={work.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative aspect-[4/5] rounded-3xl overflow-hidden bg-neutral-900 border border-white/5 hover:border-white/20 transition-all cursor-crosshair"
                        >
                            {/* Abstract Visual Placeholder */}
                            <div className={`absolute inset-0 bg-gradient-to-br from-neutral-800 to-black group-hover:scale-110 transition-transform duration-700`} />

                            {/* Colorful Glow */}
                            <div className={`absolute -bottom-24 -right-24 w-48 h-48 ${work.color} opacity-20 blur-[60px] group-hover:opacity-40 transition-opacity`} />

                            {/* Icon */}
                            <div className="absolute top-6 left-6 w-12 h-12 rounded-full bg-white/5 backdrop-blur-md flex items-center justify-center border border-white/10 text-white">
                                <work.icon className="w-5 h-5" />
                            </div>

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent">
                                <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-1">{work.category}</p>
                                <h3 className="text-xl font-bold text-white mb-2">{work.title}</h3>
                                <div className="flex items-center gap-2 text-sm text-neutral-500">
                                    <div className="w-6 h-px bg-neutral-700" />
                                    {work.author}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
