"use client";

import { motion } from "framer-motion";

const companies = [
    "PENTAGRAM",
    "LIONSGATE",
    "TECHCRUNCH",
    "CNET",
    "ADWEEK",
    "WIRED",
    "THE VERGE",
];

export function InfiniteTicker() {
    return (
        <section className="w-full py-12 overflow-hidden border-y border-white/5 bg-black/20 backdrop-blur-sm">
            <div className="container px-4 md:px-6 mb-8 text-center">
                <p className="text-sm text-neutral-500 uppercase tracking-widest">Trusted by creative teams worldwide</p>
            </div>

            <div className="flex relative overflow-hidden mask-gradient-to-r">
                <motion.div
                    animate={{ x: "-50%" }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="flex gap-16 whitespace-nowrap px-8"
                >
                    {[...companies, ...companies, ...companies].map((company, i) => (
                        <div key={i} className="text-2xl font-bold text-neutral-800 dark:text-neutral-700 select-none">
                            {company}
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
