"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { MouseEvent } from "react";
import { Target, Briefcase, Palette, ShoppingCart, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const personas = [
    {
        title: "Marketing & Brand Manažeři",
        icon: Target,
        benefits: [
            "Tvorba kampaní bez čekání na dodavatele",
            "Zvýšení produktivity týmu",
            "Snížení nákladů na agentury"
        ],
        gradient: "from-blue-500 to-indigo-500"
    },
    {
        title: "Podnikatelé & Freelanceři",
        icon: Briefcase,
        benefits: [
            "Zvládneš víc za méně času",
            "Nepotřebuješ velký rozpočet",
            "Konkurence velkým firmám"
        ],
        gradient: "from-emerald-500 to-green-500"
    },
    {
        title: "Kreativní profesionálové",
        icon: Palette,
        benefits: [
            "Zrychlení tvorby vizuálů a textů",
            "Více času na kreativní strategii",
            "AI jako parťák, ne náhrada"
        ],
        gradient: "from-purple-500 to-pink-500"
    },
    {
        title: "Majitelé e-shopů & SaaS",
        icon: ShoppingCart,
        benefits: [
            "Automatická tvorba obsahu (blog, soc. sítě)",
            "Personalizace pro tisíce zákazníků",
            "Škálování marketingu bez náboru"
        ],
        gradient: "from-orange-500 to-red-500"
    }
];

function SpotlightCard({ persona, index }: { persona: typeof personas[0], index: number }) {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative border border-white/10 bg-white/5 rounded-3xl px-8 py-10 overflow-hidden"
            onMouseMove={handleMouseMove}
        >
            {/* Spotlight Gradient */}
            <motion.div
                className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
                        radial-gradient(
                          650px circle at ${mouseX}px ${mouseY}px,
                          rgba(255,255,255,0.1),
                          transparent 80%
                        )
                    `,
                }}
            />

            {/* Content */}
            <div className="relative z-10 flex flex-col h-full">
                <div className={cn("p-3 w-fit rounded-2xl mb-6 bg-gradient-to-br opacity-80 group-hover:opacity-100 transition-opacity", persona.gradient)}>
                    <persona.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-neutral-400 transition-all">
                    {persona.title}
                </h3>

                <ul className="space-y-4 mt-auto">
                    {persona.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-3 text-neutral-400 group-hover:text-neutral-200 transition-colors">
                            <CheckCircle2 className="w-5 h-5 text-neutral-500 group-hover:text-white transition-colors shrink-0 mt-0.5" />
                            <span className="text-sm font-light leading-relaxed">{benefit}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
        </motion.div>
    );
}

export function ForWho() {
    return (
        <section className="py-32 w-full bg-black relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Kdo by měl absolvovat <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                            AI Marketing 360°?
                        </span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-neutral-400 max-w-2xl mx-auto text-lg"
                    >
                        Školení je navrženo pro ty, kteří chtějí využít AI k získání nefér výhody na trhu.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {personas.map((persona, index) => (
                        <SpotlightCard key={index} persona={persona} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
