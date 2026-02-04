import Link from "next/link";

export function Footer() {
    return (
        <footer className="w-full relative overflow-hidden bg-[#050505] pt-24 pb-12 px-6">

            {/* Massive Watermark */}
            <div className="absolute bottom-0 left-0 w-full select-none pointer-events-none z-0">
                <h1 className="text-[15vw] leading-[0.8] font-bold text-neutral-900/50 text-center tracking-tighter">
                    CREATIVE
                </h1>
            </div>

            <div className="container mx-auto relative z-10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-neutral-500">
                <div className="flex gap-6">
                    <Link href="#" className="hover:text-white transition-colors">Twitter</Link>
                    <Link href="#" className="hover:text-white transition-colors">Instagram</Link>
                    <Link href="#" className="hover:text-white transition-colors">LinkedIn</Link>
                </div>
                <div>
                    © 2026 elevaty.ai. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
