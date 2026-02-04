"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
    { name: "Showcase", href: "#" },
    { name: "Pricing", href: "#" },
    { name: "Blog", href: "#" },
];

export function Navbar() {
    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12"
        >
            <div className="absolute inset-0 z-[-1] pointer-events-none">
                <div className="absolute inset-0 bg-background/0 backdrop-blur-[2px] mask-gradient-to-b" />
            </div>

            <Link href="/" className="z-10 flex items-center gap-2">
                <span className="text-xl font-bold tracking-tight text-white">elevaty.ai</span>
            </Link>

            <nav className="hidden md:flex items-center gap-8 z-10 p-2 px-6 rounded-full glass border border-white/10">
                {navLinks.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        className="text-sm font-medium text-muted-foreground hover:text-white transition-colors duration-200"
                    >
                        {link.name}
                    </Link>
                ))}
            </nav>

            <div className="z-10 flex items-center gap-4">
                <Link href="#" className="hidden md:block text-sm font-medium text-white hover:text-white/80 transition-colors">
                    Log in
                </Link>
                <button className="group flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-gray-200 transition-all duration-300">
                    Request Access
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
            </div>
        </motion.header>
    );
}
