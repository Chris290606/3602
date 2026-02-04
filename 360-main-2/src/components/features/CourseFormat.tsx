"use client";

import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { useRef, useState } from "react";
import { MonitorPlay, Users, Zap, Library, HeartHandshake, Check, ChevronDown } from "lucide-react";

// --- Data ---
const steps = [
    {
        id: 1,
        title: "Online LIVE / Prezenční",
        subtitle: "Odstartujeme živými lekcemi",
        icon: MonitorPlay,
        gradient: "from-cyan-400 via-blue-500 to-indigo-600",
        glowColor: "59, 130, 246",
        bullets: [
            "Živé lekce s lektorem v reálném čase",
            "Okamžitá zpětná vazba na tvoji práci",
            "Možnost ptát se a diskutovat"
        ]
    },
    {
        id: 2,
        title: "Malé skupiny (max 15 lidí)",
        subtitle: "Osobní přístup garantován",
        icon: Users,
        gradient: "from-violet-400 via-purple-500 to-fuchsia-600",
        glowColor: "139, 92, 246",
        bullets: [
            "Personalizovaný přístup",
            "Čas na tvoje konkrétní otázky",
            "Networking s dalšími marketéry"
        ]
    },
    {
        id: 3,
        title: "90% praxe, 10% teorie",
        subtitle: "Hands-on od první minuty",
        icon: Zap,
        gradient: "from-amber-400 via-orange-500 to-red-500",
        glowColor: "245, 158, 11",
        bullets: [
            "Aktivně pracuješ na vlastních projektech",
            "Každý modul = konkrétní výstup",
            "Žádné pasivní poslouchání"
        ]
    },
    {
        id: 4,
        title: "Materiály na 12 měsíců",
        subtitle: "Tvoje znalostní knihovna",
        icon: Library,
        gradient: "from-emerald-400 via-green-500 to-teal-600",
        glowColor: "16, 185, 129",
        bullets: [
            "Záznamy všech lekcí",
            "Aktualizace materiálů zdarma",
            "Komunita absolventů"
        ]
    },
    {
        id: 5,
        title: "Podpora i po školení",
        subtitle: "Nejsi v tom nikdy sám",
        icon: HeartHandshake,
        gradient: "from-rose-400 via-pink-500 to-purple-600",
        glowColor: "236, 72, 153",
        bullets: [
            "30 dní konzultací zdarma",
            "Přístup do privátní Slack/Discord komunity",
            "Měsíční Q&A webináře"
        ]
    }
];

// --- Card Component with Sexy Animations ---
function StepCard({ step, direction }: { step: typeof steps[0], direction: number }) {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: direction >= 0 ? 120 : -120,
                scale: 0.85,
                rotateX: direction >= 0 ? 12 : -12,
            }}
            animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                rotateX: 0,
            }}
            exit={{
                opacity: 0,
                y: direction >= 0 ? -80 : 80,
                scale: 0.9,
                rotateX: direction >= 0 ? -8 : 8,
            }}
            transition={{
                type: "spring",
                stiffness: 80,
                damping: 18,
                mass: 1.2,
            }}
            className="w-full max-w-5xl mx-auto px-4"
            style={{ perspective: "1200px" }}
        >
            <motion.div
                className="relative overflow-hidden rounded-3xl bg-black/60 backdrop-blur-2xl border border-white/10"
                initial={{ boxShadow: "0 0 0 rgba(255,255,255,0)" }}
                animate={{ boxShadow: `0 30px 100px -30px rgba(${step.glowColor}, 0.5)` }}
                transition={{ delay: 0.2, duration: 0.8 }}
            >
                {/* Top Gradient Line - animated width */}
                <motion.div
                    className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${step.gradient}`}
                    initial={{ scaleX: 0, originX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.15, duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
                />

                <div className="p-8 md:p-12">
                    {/* Header Row */}
                    <div className="flex items-start justify-between mb-8">
                        <div className="flex items-center gap-6">
                            {/* Icon - with spring pop */}
                            <motion.div
                                className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${step.gradient} p-[2px] shadow-lg`}
                                initial={{ scale: 0, rotate: -90 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.1 }}
                            >
                                <div className="w-full h-full bg-[#0a0a0a] rounded-2xl flex items-center justify-center">
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.3, type: "spring" }}
                                    >
                                        <step.icon className="w-8 h-8 md:w-10 md:h-10 text-white" strokeWidth={1.5} />
                                    </motion.div>
                                </div>
                            </motion.div>
                            <div>
                                <motion.span
                                    className={`inline-block text-sm font-bold tracking-widest uppercase bg-gradient-to-r ${step.gradient} bg-clip-text text-transparent`}
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.15, duration: 0.5 }}
                                >
                                    KROK {step.id}
                                </motion.span>
                                <motion.h3
                                    className="text-2xl md:text-4xl font-black text-white tracking-tight mt-1"
                                    initial={{ opacity: 0, y: 25 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2, duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
                                >
                                    {step.title}
                                </motion.h3>
                                <motion.p
                                    className="text-lg text-neutral-400 mt-2"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.35, duration: 0.5 }}
                                >
                                    {step.subtitle}
                                </motion.p>
                            </div>
                        </div>

                        {/* Step Counter */}
                        <motion.div
                            className="hidden md:flex items-center gap-2 text-sm text-white/30 font-mono"
                            initial={{ opacity: 0, scale: 0.5, rotate: 20 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{ type: "spring", stiffness: 150, delay: 0.3 }}
                        >
                            <span className={`text-4xl font-black bg-gradient-to-r ${step.gradient} bg-clip-text text-transparent`}>
                                {step.id}
                            </span>
                            <span className="text-xl">/ 5</span>
                        </motion.div>
                    </div>

                    {/* Bullets - elegant staggered reveal */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {step.bullets.map((bullet, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{
                                    type: "spring",
                                    stiffness: 120,
                                    damping: 14,
                                    delay: 0.35 + idx * 0.1
                                }}
                                whileHover={{
                                    scale: 1.02,
                                    backgroundColor: "rgba(255,255,255,0.08)",
                                    transition: { duration: 0.2 }
                                }}
                                className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5 cursor-default"
                            >
                                <motion.div
                                    className={`mt-0.5 p-1.5 rounded-full bg-gradient-to-br ${step.gradient} shrink-0`}
                                    initial={{ scale: 0, rotate: -180 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    transition={{ type: "spring", stiffness: 250, delay: 0.45 + idx * 0.1 }}
                                >
                                    <Check className="w-3 h-3 text-white" strokeWidth={3} />
                                </motion.div>
                                <span className="text-neutral-300 text-sm leading-relaxed">{bullet}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

// --- Progress Dots with Pulse Effect ---
function ProgressDots({ activeIndex }: { activeIndex: number }) {
    return (
        <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-center gap-3">
            {steps.map((step, i) => (
                <motion.div
                    key={i}
                    className="relative"
                    initial={false}
                    animate={{
                        scale: i === activeIndex ? 1 : 0.8,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                    {/* Pulse ring for active */}
                    {i === activeIndex && (
                        <motion.div
                            className={`absolute inset-0 rounded-full bg-gradient-to-r ${step.gradient}`}
                            initial={{ scale: 1, opacity: 0.5 }}
                            animate={{ scale: 2, opacity: 0 }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        />
                    )}
                    <div
                        className={`relative w-3 h-3 rounded-full border-2 transition-all duration-300 ${i === activeIndex
                            ? 'border-white bg-white'
                            : i < activeIndex
                                ? 'border-white/50 bg-white/50'
                                : 'border-white/20 bg-transparent'
                            }`}
                    />
                </motion.div>
            ))}
            <motion.div
                className="mt-4 text-xs font-mono text-white/40"
                key={activeIndex}
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
            >
                {activeIndex + 1}/5
            </motion.div>
        </div>
    );
}

// --- Main Component ---
export function CourseFormat() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Update active index based on scroll
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const segmentSize = 1 / steps.length;
        const newIndex = Math.min(
            steps.length - 1,
            Math.max(0, Math.floor(latest / segmentSize))
        );
        if (newIndex !== activeIndex) {
            setDirection(newIndex > activeIndex ? 1 : -1);
            setActiveIndex(newIndex);
        }
    });

    const activeStep = steps[activeIndex];

    return (
        <section
            ref={containerRef}
            className="relative h-[400vh] bg-[#050505]"
        >
            {/* Sticky Viewport */}
            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-[#050505]">

                {/* Ambient Background - Subtle extended glow */}
                <div className="absolute inset-0 pointer-events-none">

                    {/* Single subtle glow that extends from card area */}
                    <motion.div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1600px] h-[1000px] rounded-full blur-[350px]"
                        animate={{ backgroundColor: `rgba(${activeStep.glowColor}, 0.04)` }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                    />

                    {/* Very subtle grid pattern */}
                    <div
                        className="absolute inset-0 opacity-[0.015]"
                        style={{
                            backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
                            backgroundSize: '120px 120px',
                        }}
                    />
                </div>



                {/* Progress Dots */}
                <ProgressDots activeIndex={activeIndex} />

                {/* Content - Header and Card together */}
                <div className="relative z-10 w-full max-w-6xl mx-auto px-4 flex flex-col items-center">
                    {/* Header - Integrated with card */}
                    <div className="text-center mb-8">
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tight">
                            Jak funguje{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                                AI Marketing 360°?
                            </span>
                        </h2>
                        <p className="text-neutral-500 text-sm mt-4 flex items-center justify-center gap-2">
                            <ChevronDown className="w-4 h-4 animate-bounce" />
                            Scrolluj pro prozkoumání
                            <ChevronDown className="w-4 h-4 animate-bounce" />
                        </p>
                    </div>

                    {/* Card */}
                    <AnimatePresence mode="wait" initial={false}>
                        <StepCard key={activeStep.id} step={activeStep} direction={direction} />
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
