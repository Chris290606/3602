"use client";

import { motion, useMotionValue, useSpring, useTransform, AnimatePresence, PanInfo, useAnimation } from "framer-motion";
import { useState, useRef, useEffect, useCallback } from "react";
import { ArrowUpRight, Sparkles, Clock, CheckCircle2, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

const disciplines = [
    {
        id: "intro",
        label: "Úvod do AI",
        title: "Úvod do generativní AI v marketingu",
        duration: "2 hodiny",
        color: "from-blue-500 to-indigo-600",
        shadow: "shadow-blue-500/20",
        learning: [
            "Jak funguje ChatGPT, Claude, Gemini a další LLM modely",
            "Jaké jsou možnosti a limity současné AI",
            "Přehled AI nástrojů pro různé marketingové disciplíny",
            "Základy AI strategie pro tvůj byznys"
        ],
        output: "Vytvoříš si vlastní AI toolkit – přehled nástrojů pro tvůj obor",
        tools: []
    },
    {
        id: "prompting",
        label: "Promptování",
        title: "Jak psát prompty jako profesionál",
        duration: "2 hodiny",
        color: "from-fuchsia-500 to-pink-600",
        shadow: "shadow-fuchsia-500/20",
        learning: [
            "Anatomie perfektního promptu (role–úkol–kontext–forma)",
            "Pokročilé techniky promptování (few-shot, chain-of-thought)",
            "Jak dostat z AI přesně to, co potřebuješ",
            "Přepis slabých promptů na silné"
        ],
        output: "Vlastní knihovna 50+ šablon promptů pro různé marketingové situace",
        tools: []
    },
    {
        id: "copy",
        label: "AI Copywrting",
        title: "AI pro copywriting a obsahovou strategii",
        duration: "2,5 hodiny",
        color: "from-emerald-400 to-teal-500",
        shadow: "shadow-emerald-500/20",
        learning: [
            "Tvorba blogových článků, landing pages a webového obsahu",
            "Psaní reklamních textů a CTA, které konvertují",
            "Copywriting pro e-maily, newslettery a automatizace",
            "Storytelling a brand voice s pomocí AI",
            "Správa tónu a konzistence napříč všemi materiály"
        ],
        output: "Kompletní obsahový plán na 1 měsíc\n5 hotových landing page textů\nŠablony e-mailů pro různé kampaně",
        tools: ["ChatGPT", "Claude", "Jasper", "Copy.ai"]
    },
    {
        id: "visual",
        label: "Vizuální Identita",
        title: "AI pro vizuální identitu a kreativu",
        duration: "2,5 hodiny",
        color: "from-violet-500 to-purple-600",
        shadow: "shadow-violet-500/20",
        learning: [
            "Generování obrázků (Midjourney, DALL-E, Stable Diffusion)",
            "Tvorba brand identity a vizuálního stylu",
            "Designové principy pro AI generování",
            "Úpravy a vylepšování obrázků pomocí AI",
            "Tvorba konzistentních vizuálů pro celou kampaň"
        ],
        output: "Mini brandbook s konzistentní vizuální identitou\n20+ hotových vizuálů pro sociální sítě\nSada produktových fotek / mockupů",
        tools: ["Midjourney", "DALL-E 3", "Canva AI", "Photoshop Generative Fill"]
    },
    {
        id: "video",
        label: "AI Video",
        title: "AI pro video a multimediální obsah",
        duration: "2 hodiny",
        color: "from-rose-500 to-red-600",
        shadow: "shadow-rose-500/20",
        learning: [
            "Tvorba video scénářů pomocí AI",
            "Generování videa z textu (Runway, Pika, Sora)",
            "Střih a editace videa s AI asistenty",
            "Tvorba voice-overů a audio obsahu",
            "Automatická tvorba podcastů a prezentací"
        ],
        output: "3 hotová krátká videa pro sociální sítě\nScénář pro 10minutové produktové video\nAudio podcast generovaný z článků",
        tools: ["Runway ML", "Pika Labs", "ElevenLabs", "Descript", "NotebookLM"]
    },
    {
        id: "data",
        label: "Data a Auto",
        title: "AI v analýze dat, personalizaci a automatizaci",
        duration: "2,5 hodiny",
        color: "from-cyan-400 to-blue-500",
        shadow: "shadow-cyan-500/20",
        learning: [
            "Analýza marketingových dat pomocí AI",
            "Vytváření reportů a vizualizací",
            "Segmentace zákazníků a persony",
            "Personalizace obsahu pro různé segmenty",
            "Prediktivní analytics a trendy",
            "Automatizace kampaní a workflows"
        ],
        output: "Automatizovaný dashboard s klíčovými metrikami\nPersony zákazníků založené na datech\nNastavené automatizační workflow",
        tools: ["ChatGPT Advanced Data Analysis", "Google Analytics + AI", "Make.com", "Zapier"]
    },
    {
        id: "ads",
        label: "Reklama",
        title: "AI v reklamě a optimalizaci kampaní",
        duration: "2 hodiny",
        color: "from-amber-400 to-orange-500",
        shadow: "shadow-amber-500/20",
        learning: [
            "Tvorba reklamních kreativ pro Meta, Google, LinkedIn",
            "A/B testování s pomocí AI",
            "Optimalizace bidding strategií",
            "Analýza výkonu kampaní a predikce ROI",
            "Targeting a cílení s AI doporučeními"
        ],
        output: "Kompletní reklamní kampaň připravená k spuštění\n10 variant reklamních kreativ\nA/B testovací plán",
        tools: ["Meta Advantage+", "Google Performance Max", "ChatGPT pro Ad Copy"]
    },
    {
        id: "ethics",
        label: "Etika",
        title: "Etika, rizika AI a budoucnost marketingu",
        duration: "1,5 hodiny",
        color: "from-slate-400 to-zinc-500",
        shadow: "shadow-zinc-500/20",
        learning: [
            "Etické využívání AI v marketingu",
            "Transparentnost a důvěra zákazníků",
            "GDPR a ochrana dat při používání AI",
            "Předsudky (bias) v AI systémech",
            "Budoucí trendy – kam se AI marketing ubírá",
            "Jak zůstat relevantní v době AI"
        ],
        output: "AI etický kodex pro tvoji firmu\nDlouhodobá AI marketingová strategie",
        tools: []
    }
];

const ITEM_ANGLE = 45; // 360 / 8
const RADIUS = 750; // Increase radius for sphere look

export function DisciplinesGlobe() {
    const [activeIndex, setActiveIndex] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);

    // Motion Values
    const rotation = useMotionValue(0);
    const velocity = useMotionValue(0);
    const springRotation = useSpring(rotation, { stiffness: 60, damping: 20, mass: 1.2 });

    // Controls for snapping
    const controls = useAnimation();

    // Track active index derived from rotation
    useEffect(() => {
        const unsubscribe = springRotation.on("change", (latest) => {
            // Normalize rotation to find closest index
            // Divide by 45deg to get step, then negate because moving Left increases angle but we want index 0,1,2...
            const normalized = -latest / ITEM_ANGLE;
            let index = Math.round(normalized) % disciplines.length;
            if (index < 0) index += disciplines.length;
            if (index !== activeIndex) setActiveIndex(index);
        });
        return () => unsubscribe();
    }, [springRotation, activeIndex]);

    const handleDrag = (event: any, info: PanInfo) => {
        // Direct 1:1 feel, adjusting sensitivity
        const newRotation = rotation.get() + info.delta.x * 0.3;
        rotation.set(newRotation);
        velocity.set(info.velocity.x);
    };

    const handleDragEnd = (event: any, info: PanInfo) => {
        const currentRotation = rotation.get();
        const velocityValue = info.velocity.x;

        // Inertia throw
        const targetRotation = currentRotation + velocityValue * 0.4;

        // Snap logic
        const snapIndex = Math.round(targetRotation / ITEM_ANGLE);
        const finalRotation = snapIndex * ITEM_ANGLE;

        rotation.set(finalRotation);
    };

    const activeItem = disciplines[activeIndex];

    return (
        <section className="relative w-full h-[100vh] min-h-[800px] bg-[#030303] overflow-hidden flex flex-col items-center justify-center py-20 perspective-[2000px]">

            {/* Ambient Glow based on active item */}
            <div className="absolute inset-0 transition-colors duration-1000 bg-neutral-950">
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r ${activeItem.color} opacity-[0.15] blur-[150px] transition-all duration-700 rounded-full`} />
            </div>

            <div className="absolute top-12 md:top-20 flex flex-col items-center gap-2 z-20 mix-blend-plus-lighter">
                <span className="text-[10px] md:text-xs font-mono text-white/40 uppercase tracking-[0.2em]">Interactive Portfolio</span>
                <div className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-white/50 animate-pulse" />
                    <span className="text-xs md:text-sm text-white/70 tracking-widest font-light">DRAG TO EXPLORE</span>
                    <div className="w-1 h-1 rounded-full bg-white/50 animate-pulse" />
                </div>
            </div>

            {/* Main 3D Stage */}
            <div className="relative w-full h-[400px] flex items-center justify-center z-30" ref={containerRef}>

                {/* INVISIBLE TOUCH LAYER - Covers the whole area for robust swiping */}
                <motion.div
                    className="absolute inset-0 z-50 cursor-grab active:cursor-grabbing touch-pan-y"
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0}
                    onDrag={handleDrag}
                    onDragEnd={handleDragEnd}
                    style={{ touchAction: "pan-y" }} // Allow vertical scroll, capture horizontal
                />

                {/* Container for Items - Tilted to show 3D arc */}
                <div
                    className="relative flex items-center justify-center w-full h-full transform-style-3d pointer-events-none"
                    style={{ transform: "rotateX(-15deg)" }} // TILT THE GLOBE
                >
                    {disciplines.map((item, i) => {
                        const angle = i * ITEM_ANGLE;

                        return (
                            <GlobeItem
                                key={item.id}
                                item={item}
                                baseAngle={angle}
                                rotation={springRotation}
                            />
                        );
                    })}
                </div>

                {/* Vignette Gradients */}
                <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[#030303] to-transparent pointer-events-none z-40" />
                <div className="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[#030303] to-transparent pointer-events-none z-40" />
            </div>


            {/* Card Reveal - Expanded Size & Layout */}
            <div className="relative z-10 w-full max-w-4xl mt-12 h-[600px] pointer-events-none">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeItem.id}
                        initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                        transition={{ duration: 0.5, ease: "circOut" }}
                        className="absolute inset-0 p-1 pointer-events-auto"
                    >
                        <div className="relative h-full w-full rounded-3xl overflow-hidden glass-panel border border-white/10 bg-black/60 backdrop-blur-2xl group flex flex-col">
                            {/* Top line gradient */}
                            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${activeItem.color}`} />

                            {/* Header Section */}
                            <div className="p-8 border-b border-white/5 flex justify-between items-start shrink-0">
                                <div>
                                    <h3 className="text-2xl md:text-4xl font-bold text-white mb-2 tracking-tight leading-tight max-w-2xl">{activeItem.title}</h3>
                                    <div className="flex items-center gap-3 text-sm text-neutral-400">
                                        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/5">
                                            <Clock className="w-3.5 h-3.5" />
                                            <span>{activeItem.duration}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-[10px] font-mono text-white/30 border border-white/10 px-2 py-1 rounded-full uppercase shrink-0">
                                    0{activeIndex + 1} / 08
                                </div>
                            </div>

                            {/* Scrollable Content Area */}
                            <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">

                                    {/* Left Column: Learning Points */}
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Sparkles className="w-4 h-4 text-white/40" />
                                            <h4 className="text-xs uppercase tracking-wider text-white/50 font-semibold">Co se naučíš</h4>
                                        </div>
                                        <ul className="space-y-3">
                                            {activeItem.learning.map((point: string, i: number) => (
                                                <li key={i} className="flex gap-3 text-neutral-300 text-sm leading-relaxed group/item">
                                                    <span className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-br ${activeItem.color} shrink-0 opacity-70`} />
                                                    <span className="group-hover/item:text-white transition-colors duration-300">{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Right Column: Output & Tools */}
                                    <div className="space-y-8">

                                        {/* Practical Output Box */}
                                        <div className="rounded-xl bg-white/5 border border-white/5 p-5">
                                            <div className="flex items-center gap-2 mb-3 text-emerald-400/80">
                                                <CheckCircle2 className="w-4 h-4" />
                                                <h4 className="text-xs uppercase tracking-wider font-semibold">Praktický výstup</h4>
                                            </div>
                                            <div className="text-sm text-neutral-300 whitespace-pre-line leading-relaxed">
                                                {activeItem.output}
                                            </div>
                                        </div>

                                        {/* Tools */}
                                        {activeItem.tools && activeItem.tools.length > 0 && (
                                            <div>
                                                <div className="flex items-center gap-2 mb-3 text-blue-400/60">
                                                    <Wrench className="w-3.5 h-3.5" />
                                                    <h4 className="text-xs uppercase tracking-wider font-semibold">Nástroje</h4>
                                                </div>
                                                <div className="flex flex-wrap gap-2">
                                                    {activeItem.tools.map((tool: string, i: number) => (
                                                        <span key={i} className="px-3 py-1.5 rounded-md bg-white/5 border border-white/5 text-xs text-neutral-400 hover:bg-white/10 hover:text-white transition-colors duration-300 cursor-default">
                                                            {tool}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Decorative background noise */}
                            <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none mix-blend-overlay" />
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

        </section>
    );
}

// Billboard Item: Calculates X/Z position but faces Forward with Counter-Tilt
function GlobeItem({ item, baseAngle, rotation }: { item: any, baseAngle: number, rotation: any }) {
    const [transform, setTransform] = useState({ x: 0, z: 0, opacity: 0, filter: '', zIndex: 0, scale: 1 });

    useEffect(() => {
        const unsubscribe = rotation.on("change", (latest: number) => {
            // Current angle in degrees
            const currentAngleDeg = baseAngle + latest;
            // Current angle in degrees normalized to -180 to 180
            let diff = (baseAngle + latest) % 360;
            if (diff > 180) diff -= 360;
            if (diff < -180) diff += 360;
            const absDiff = Math.abs(diff);

            const rad = ((baseAngle + latest) * Math.PI) / 180;

            // Calculate 3D position
            const x = Math.sin(rad) * RADIUS;
            const z = Math.cos(rad) * RADIUS;

            // VISIBILITY LOGIC v5 (Strict Globe Horizon)
            // Goal: "Get smaller and disappear" at the edge. No backface.

            // 1. Backface Culling
            // If angle > 90 degrees (z < 0), it's strictly hidden.
            if (absDiff > 90) {
                setTransform({ x, z, opacity: 0, filter: '', zIndex: -1, scale: 0 });
                return;
            }

            // 2. Horizon Falloff
            // We want it to be 1.0 at center (0deg) and 0.0 at edge (90deg).
            const cosVal = Math.cos(rad); // 1 -> 0

            // VISIBILITY FIX: "Fourth item" moving issue.
            // Problem: It was reducing scale too slowly, so it looked like it was sliding sideways.
            // Solution: Increase power dramatically.
            // Power 3.5 means neighbor items shrink faster, preventing text overlap.
            const scale = Math.pow(cosVal, 3.5);

            // Opacity: Fade out completely as it hits the edge
            // Power 4.0 ensures neighbors are quite dim (cleaner look)
            const opacity = Math.pow(cosVal, 4.0);

            // Blur: Increase blur at edges to help it recede
            const blur = (1 - cosVal) * 20;

            setTransform({
                x,
                z,
                opacity,
                filter: `blur(${blur}px)`,
                zIndex: Math.round(z),
                scale
            });
        });
        return () => unsubscribe();
    }, [rotation, baseAngle]);

    // If completely invisible, don't render DOM (optimization)
    if (transform.opacity < 0.01) return null;

    return (
        <motion.div
            className="absolute flex flex-col items-center justify-center backface-hidden origin-center select-none will-change-transform"
            style={{
                // IMPORTANT: moving X and Z, but NOT rotating Y. Text stays flat.
                // Counter-rotate X by 15deg (positive) to undo parent's -15deg tilt
                transform: `translateX(${transform.x}px) translateZ(${transform.z}px) rotateX(15deg) scale(${transform.scale})`,
                opacity: transform.opacity,
                filter: transform.filter,
                zIndex: transform.zIndex
            }}
        >
            {/* Main Text: Solid White for Crispness (Removed gradient) */}
            <h2 className="text-6xl md:text-9xl font-black text-white tracking-tighter whitespace-nowrap">
                {item.label}
            </h2>
            {/* Reflection Effect - ScaleY(-1) creates the mirror, it also billboards automatically since parent does */}
            {/* Reflection: Kept as visual spice, barely visible */}
            <h2 className="text-6xl md:text-9xl font-black text-white/10 tracking-tighter absolute top-full scale-y-[-0.6] origin-top mask-image-gradient whitespace-nowrap pointer-events-none">
                {item.label}
            </h2>
        </motion.div>
    );
}
