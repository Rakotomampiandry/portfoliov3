
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const PARTICLES = Array.from({ length: 65 }, (_, i) => ({
    id: i,
    x: `${(i * 37) % 100}%`,
    y: `${(i * 61) % 100}%`,
    delay: (i % 20) * 0.06,
    duration: 3 + (i % 5),
    size: i % 5 === 0 ? 3 : 2,
}));

export default function Intro({ onComplete }) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((previous) => {
                if (previous >= 100) {
                    clearInterval(interval);
                    setTimeout(() => onComplete?.(), 600);
                    return 100;
                }

                return Math.min(previous + 1, 100);
            });
        }, 28);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-[99999] flex flex-col items-center justify-center overflow-hidden bg-black text-white"
        >
            {/* Lumière d'arrière-plan */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#38bdf8]/[0.04] blur-[120px]" />

            {/* Particules */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {PARTICLES.map((particle) => (
                    <motion.span
                        key={particle.id}
                        className="absolute rounded-full bg-[#38bdf8]"
                        style={{
                            left: particle.x,
                            top: particle.y,
                            width: particle.size,
                            height: particle.size,
                            boxShadow: "0 0 8px #38bdf8",
                        }}
                        animate={{
                            opacity: [0.1, 0.8, 0.2],
                            scale: [0.7, 1.5, 0.7],
                            y: [0, -20, 0],
                        }}
                        transition={{
                            duration: particle.duration,
                            delay: particle.delay,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                ))}
            </div>

            {/* Contenu principal */}
            <div className="relative z-10 flex w-full max-w-full flex-col items-center px-5 text-center">

                {/* Label supérieur */}
                <motion.div
                    initial={{ opacity: 0, y: -15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-5 flex items-center gap-3 sm:mb-8"
                >
                    <span className="h-px w-8 bg-[#38bdf8]/50" />

                    <span className="text-[10px] font-medium uppercase tracking-[0.4em] text-white/40">
                        Portfolio
                    </span>

                    <span className="h-px w-8 bg-[#38bdf8]/50" />
                </motion.div>

                {/* Nom */}
                <motion.div
                    className="max-w-full"
                    initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                        duration: 1,
                        delay: 0.2,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                >
                    <h1 className="text-[clamp(1rem,5.6vw,3.75rem)] font-bold tracking-[0.12em]">
                        RAKOTOMAMPIANDRY
                    </h1>

                    <p className="-mr-[0.5em] mt-3 text-sm font-light tracking-[0.5em] text-[#38bdf8] sm:text-base">
                        Mickael
                    </p>
                </motion.div>

                {/* Three Dots Loading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="mx-auto mt-10 w-full max-w-xs sm:mt-16"
                >
                    <div className="mb-3 flex items-center justify-between">
                        <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/40">
                            Miandry kely aloa
                        </span>

                        <span className="font-mono text-xs text-[#38bdf8]">
                            {String(progress).padStart(2, "0")}%
                        </span>
                    </div>

                    {/* Trois points lumineux */}
                    <div className="flex h-10 items-center justify-center gap-4">
                        {[0, 1, 2].map((dot) => (
                            <motion.span
                                key={dot}
                                className="h-2 w-2 rounded-full bg-[#38bdf8]"
                                animate={{
                                    opacity: [0.2, 1, 0.2],
                                    scale: [0.8, 1.4, 0.8],
                                    boxShadow: [
                                        "0 0 0px #38bdf8",
                                        "0 0 14px #38bdf8",
                                        "0 0 0px #38bdf8",
                                    ],
                                }}
                                transition={{
                                    duration: 1,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    delay: dot * 0.2,
                                }}
                            />
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Décoration bas de page (masquée sur les écrans très peu hauts) */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="absolute bottom-6 left-0 right-0 flex items-center justify-center px-4 sm:bottom-8 [@media(max-height:430px)]:hidden"
            >
                <span className="text-center text-[10px] tracking-[0.3em] text-white/20">
                    © 2026 — ALL RIGHTS RESERVED
                </span>
            </motion.div>
        </motion.div>
    );
}