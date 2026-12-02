
import { motion } from "framer-motion";
import { CgFigma } from "react-icons/cg";
import { SiNestjs } from "react-icons/si";
import { TbBrandNextjs } from "react-icons/tb";

import {
    SiGit,
    SiJavascript,
    SiNodedotjs,
    SiPostgresql,
    SiReact,
    SiTypescript,
} from "react-icons/si";

const techs = [
    { rang: "A", nom: "React", Icon: SiReact, z: "z-[1]" },
    { rang: "K", nom: "TypeScript", Icon: SiTypescript, z: "z-[2]" },
    { rang: "Q", nom: "JavaScript", Icon: SiJavascript, z: "z-[3]" },
    { rang: "J", nom: "Node.js", Icon: SiNodedotjs, z: "z-[4]" },
    { rang: "10", nom: "PostgreSQL", Icon: SiPostgresql, z: "z-[5]" },
    { rang: "9", nom: "Git", Icon: SiGit, z: "z-[6]" },
    { rang: "8", nom: "Next.js", Icon: TbBrandNextjs, z: "z-[7]" },
    { rang: "7", nom: "NestJS", Icon: SiNestjs, z: "z-[8]" },
    { rang: "6", nom: "Figma", Icon: CgFigma, z: "z-[9]" },
];

const categories = [
    {
        titre: "Frontend",
        items: [
            "React",
            "Next.js",
            "JavaScript",
            "TypeScript",
            "HTML5",
            "CSS3",
            "Tailwind CSS",
            "Responsive Design",
        ],
    },
    {
        titre: "Backend et Base de données",
        items: [
            "Node.js",
            "NestJS",
            "REST API",
            "Intégration API",
            "PostgreSQL",
            "MySQL",
        ],
    },
    {
        titre: "Outils",
        items: [
            "Git",
            "GitHub",
            "Figma",
            "VS Code",
            "Postman",
            "npm",
            "Vercel",
            "Docker",
        ],
    },
];

export default function About() {
    return (
        <section
            id="apropos"
            className="scroll-mt-24 overflow-hidden bg-black px-4 pb-16 pt-12 text-center sm:px-8 md:pb-20 lg:pb-24 lg:pt-5"
        >
            {/* CARTES TECHNOLOGIQUES */}
            <div className="relative mx-auto w-full max-w-xl lg:mb-16 lg:h-[280px] lg:max-w-none">
                <ul className="grid grid-cols-3 gap-x-3 gap-y-4 px-1 cursor-pointer sm:gap-x-4 lg:absolute lg:bottom-0 lg:left-1/2 lg:block lg:h-0 lg:w-0 lg:origin-bottom lg:scale-75 lg:p-0 xl:scale-90 2xl:scale-100">
                    {techs.map(({ rang, nom, Icon, z }, i) => {
                        const blanche = i % 2 === 0;

                        return (
                            <motion.li
                                key={nom}
                                title={nom}
                                initial={{
                                    opacity: 0,
                                    x: -50,
                                    y: 30,
                                }}
                                whileInView={{
                                    opacity: 1,
                                    x: 0,
                                    y: 0,
                                }}
                                viewport={{
                                    once: true,
                                    amount: 0.2,
                                }}
                                transition={{
                                    duration: 0.6,
                                    delay: i * 0.18,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                style={{
                                    "--i": i - (techs.length - 1) / 2,
                                    "--t": i % 2 === 0 ? "-3deg" : "3deg",
                                }}
                                className={`relative aspect-[5/7] w-full rounded-xl shadow-[0_8px_22px_rgba(0,0,0,0.6)] transition-all duration-500 ease-in-out [rotate:var(--t)] hover:-translate-y-2 hover:z-30 lg:absolute lg:-left-[77px] lg:bottom-0 lg:h-[220px] lg:w-[155px] lg:origin-[50%_calc(100%_+_1000px)] lg:rounded-2xl lg:shadow-[0_12px_34px_rgba(0,0,0,0.65)] lg:[rotate:calc(var(--i)*7deg)] lg:hover:-translate-y-5 lg:hover:scale-105 ${z} ${blanche
                                        ? "bg-[#fafafa] text-[#0b1120]"
                                        : "border-[1.5px] border-white bg-[#0b1120] text-white"
                                    }`}
                            >
                                {/* CADRE INTERIEUR */}
                                <span
                                    aria-hidden="true"
                                    className={`absolute inset-[6px] rounded-[7px] border transition-colors duration-500 lg:inset-[9px] lg:rounded-[9px] ${blanche
                                            ? "border-[#d6d6d6]"
                                            : "border-[#3a3a3a]"
                                        }`}
                                />

                                {/* INDICE EN HAUT */}
                                <span className="absolute left-3 top-[11px] flex flex-col items-center gap-0.5 leading-none transition-transform duration-500 lg:left-[16px] lg:top-[14px] lg:gap-[3px]">
                                    <b className="text-[15px] font-bold tracking-tight lg:text-[19px]">
                                        {rang}
                                    </b>
                                    <Icon className="h-[13px] w-[13px] lg:h-4 lg:w-4" />
                                </span>

                                {/* LOGO CENTRAL */}
                                <span className="absolute inset-0 grid place-items-center transition-transform duration-500 ease-in-out group-hover:scale-110">
                                    <Icon className="h-auto w-[46%] lg:h-[75px] lg:w-[75px]" />
                                </span>

                                {/* INDICE EN BAS */}
                                <span className="absolute bottom-[11px] right-3 flex rotate-180 flex-col items-center gap-0.5 leading-none transition-transform duration-500 lg:bottom-[14px] lg:right-[16px] lg:gap-[3px]">
                                    <b className="text-[15px] font-bold tracking-tight lg:text-[19px]">
                                        {rang}
                                    </b>
                                    <Icon className="h-[13px] w-[13px] lg:h-4 lg:w-4" />
                                </span>
                            </motion.li>
                        );
                    })}
                </ul>
            </div>

            {/* TITRE */}
            <motion.h2
                className="mt-10 lg:mt-5 text-balance text-[clamp(1.4rem,7vw,3.5rem)] font-black uppercase leading-[1.05] tracking-[-0.04em] text-white lg:text-[clamp(2rem,3.8vw,4.8rem)]"
                initial={{
                    opacity: 0,
                    scale: 0.92,
                    filter: "blur(14px)",
                }}
                whileInView={{
                    opacity: 1,
                    scale: 1,
                    filter: "blur(0px)",
                }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                    duration: 1.2,
                    ease: [0.22, 1, 0.36, 1],
                }}
            >
                À propos
            </motion.h2>

            {/* TEXTE */}
            <p className="mx-auto max-w-4xl mt-2 text-balance text-[clamp(1.05rem,3.8vw,1.5rem)] leading-[1.35] tracking-tight text-white/60 lg:text-[clamp(0.775rem,1vw,0.8rem)] lg:leading-[1.6]"
                data-aos="zoom-in"
            >
                Je m'appelle Mickael, <span className="text-[#ffffff] font-bold">développeur web junior</span> basé à Madagascar.
                Je travaille aussi bien sur l'<span className="text-[#ffffff] font-bold">interface</span> (React, Next.js) que sur
                le <span className="text-[#ffffff] font-bold">serveur et la base de données</span> (Node.js, NestJS, PostgreSQL).
                J'aime comprendre le problème avant d'écrire du code, et <span className="text-[#ffffff] font-bold">finir ce que je commence</span>.
                Je cherche un <span className="text-[#ffffff] font-bold">stage ou un premier poste</span> pour apprendre avec une vraie équipe.
            </p>

            {/* TROIS CADRES : FRONTEND / BACKEND / OUTILS */}
            <div className="mx-auto mt-10 grid max-w-md gap-3 md:max-w-4xl md:grid-cols-3 lg:mt-8 lg:gap-4">
                {categories.map(({ titre, items }, i) => {
                    const blanc = titre === "Backend et Base de données";

                    const animation =
                        i === 0 ? "fade-right" :
                            i === 1 ? "fade-up" :
                                "fade-left";

                    return (
                        <div
                            key={titre}
                            data-aos={animation}
                            data-aos-duration="1000"
                            data-aos-delay={i * 150}
                            className={`rounded-2xl border p-5 transition-all duration-300 ${blanc
                                    ? "border-[#393939] bg-[#101010] hover:border-white/25"
                                    : "border-white/10 bg-[#050912] hover:border-white/25"
                                }`}
                        >
                            <h3
                                className={`text-base font-semibold ${blanc ? "text-white" : "text-white"
                                    }`}
                            >
                                {titre}
                            </h3>

                            <ul className="mt-3 flex flex-wrap justify-center gap-2">
                                {items.map((nom) => (
                                    <li
                                        key={nom}
                                        className={`rounded-full px-3 py-1 text-[13px] transition-colors duration-300 lg:text-xs ${blanc
                                                ? "bg-white/[0.07] text-white/80 hover:bg-black/10"
                                                : "bg-white/[0.07] text-white/80 hover:bg-white/[0.12]"
                                            }`}
                                    >
                                        {nom}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    );
                })}
            </div>

        </section>
    );
}