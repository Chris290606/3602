"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Image as ImageIcon, Box } from "lucide-react";

// Using placeholder colors/gradients to simulate images since we are using generic branding
const nodes = [
    { id: 1, label: "Raw Input", x: 10, y: 30, type: "image", color: "bg-neutral-800" },
    { id: 2, label: "Diffusion Model", x: 45, y: 50, type: "process", color: "bg-neutral-900" },
    { id: 3, label: "Upscaled Render", x: 80, y: 25, type: "image", color: "bg-emerald-900/20" },
    { id: 4, label: "Final Asset", x: 85, y: 65, type: "output", color: "bg-indigo-900/20" },
];

const connections = [
    { from: 1, to: 2 },
    { from: 2, to: 3 },
    { from: 2, to: 4 },
];

export function HeroNodeGraph() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-60 md:opacity-100">
            {/* Enhanced Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

            <div className="relative w-full h-full max-w-7xl mx-auto">
                <svg className="absolute inset-0 w-full h-full z-0">
                    {connections.map((conn, i) => {
                        const fromNode = nodes.find(n => n.id === conn.from);
                        const toNode = nodes.find(n => n.id === conn.to);
                        if (!fromNode || !toNode) return null;

                        return (
                            <motion.path
                                key={i}
                                d={`M ${fromNode.x}% ${fromNode.y}% C ${fromNode.x + 20}% ${fromNode.y}%, ${toNode.x - 20}% ${toNode.y}%, ${toNode.x}% ${toNode.y}%`}
                                fill="none"
                                stroke="url(#gradient-line)"
                                strokeWidth="1"
                                strokeDasharray="5 5"
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={{ pathLength: 1, opacity: 0.3 }}
                                transition={{ duration: 1.5, delay: 0.5 + i * 0.2 }}
                            />
                        );
                    })}
                    <defs>
                        <linearGradient id="gradient-line" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#666" />
                            <stop offset="100%" stopColor="#fff" />
                        </linearGradient>
                    </defs>
                </svg>

                {nodes.map((node, i) => (
                    <motion.div
                        key={node.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
                        transition={{
                            opacity: { duration: 0.5, delay: i * 0.1 },
                            scale: { duration: 0.5, delay: i * 0.1 },
                            y: { repeat: Infinity, duration: 4 + i, ease: "easeInOut", delay: i * 0.5 }
                        }}
                        style={{ left: `${node.x}%`, top: `${node.y}%` }}
                        // Translating to center the node on the coordinate
                        className={`absolute -translate-x-1/2 -translate-y-1/2 w-32 md:w-48 aspect-square rounded-2xl border border-white/10 ${node.color} backdrop-blur-md shadow-2xl z-10 overflow-hidden group`}
                    >
                        {/* Simulated Image Content */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            {node.type === 'image' || node.type === 'output' ? (
                                <div className="relative w-full h-full p-2">
                                    <div className="w-full h-full rounded-xl bg-white/5 flex items-center justify-center overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50" />
                                        <ImageIcon className="text-white/20 w-8 h-8 md:w-12 md:h-12" />
                                    </div>
                                    {/* Status pill */}
                                    <div className="absolute top-4 left-4 flex gap-1">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                    </div>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center gap-2">
                                    <Box className="text-white/40 w-8 h-8" />
                                    <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">{node.label}</span>
                                </div>
                            )}
                        </div>

                        {/* Hover info */}
                        <div className="absolute inset-x-0 bottom-0 p-3 bg-black/60 backdrop-blur-sm transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                            <div className="text-xs font-medium text-white">{node.label}</div>
                            <div className="text-[10px] text-gray-400">0.4s inference</div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
