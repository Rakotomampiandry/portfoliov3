import { CgFigma } from "react-icons/cg"; 

import {
    FiCode,
    FiMonitor,
    FiServer,
    FiLayers,
    FiUsers,
} from "react-icons/fi";

import {
    SiReact,
    SiNextdotjs,
    SiTypescript,
    SiTailwindcss,
    SiNodedotjs,
    SiNestjs,
    SiPostgresql,
    SiGit,
} from "react-icons/si";

const technologies = [
    { nom: "React", icon: SiReact },
    { nom: "Next.js", icon: SiNextdotjs },
    { nom: "TypeScript", icon: SiTypescript },
    { nom: "Tailwind CSS", icon: SiTailwindcss },
    { nom: "Node.js", icon: SiNodedotjs },
    { nom: "NestJS", icon: SiNestjs },
    { nom: "PostgreSQL", icon: SiPostgresql },
    { nom: "Git", icon: SiGit },
    { nom: "Figma", icon: CgFigma }
];

export default function Apropos() {
    return (
        <section
            id="apropos"
            className="w-full bg-black px-4 py-12 sm:px-6 lg:px-[12vh] lg:pb-10"
        >
            <div className="mx-auto grid max-w-[1800px] items-start gap-10 lg:grid-cols-[0.95fr_1.4fr] lg:gap-12">

                {/* PARTIE GAUCHE : ABOUT */}
                <div className="flex flex-col justify-center lg:sticky lg:top-28">
                    <h2 className="max-w-xl text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.045em] text-white">
                        Un peu plus sur moi
                    </h2>

                    <p className="mt-6 max-w-xl text-justify text-sm leading-7 text-white/60 sm:text-base">
                        Je suis développeur web et j'aime comprendre comment les choses fonctionnent avant de me lancer.
                        Quand je travaille sur un projet, je m'intéresse autant à l'apparence de l'interface qu'à toute
                        la partie technique qui la fait fonctionner. J'aime chercher des solutions, tester différentes
                        approches et voir progressivement une idée prendre forme.
                    </p>

                    <p className="mt-4 max-w-xl text-justify text-sm leading-7 text-white/60 sm:text-base">
                        J'ai appris beaucoup en réalisant mes propres projets et en travaillant avec d'autres personnes.
                        Je sais que j'ai encore des choses à découvrir, et c'est justement ce qui me motive : gagner en expérience,
                        améliorer ma façon de travailler et participer à des projets qui me permettent d'avancer.
                    </p>

                    {/* INFORMATIONS */}
                    <div className="mt-8 flex flex-wrap gap-3">
                        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">
                            <FiCode className="text-white/70" />
                            <span className="text-xs text-white/80">
                                Développement web
                            </span>
                        </div>

                        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2">
                            <FiUsers className="text-white/70" />
                            <span className="text-xs text-white/80">
                                Esprit d'équipe
                            </span>
                        </div>
                    </div>
                </div>

                {/* PARTIE DROITE : VISUELS */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">

                    {/* IMAGE CODE : GRANDE CARTE */}
                    <div className="group relative col-span-2 h-[190px] overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111] sm:h-[230px]">
                        <img
                            src="/images/ph3.jpg"
                            alt="Environnement de développement web"
                            className="h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />

                        <div className="absolute bottom-5 left-5">
                            <h3 className="mt-1 text-lg font-semibold text-white">
                                Du code aux solutions
                            </h3>
                        </div>
                    </div>

                    {/* PHOTO VERTICALE */}
                    <div className="group relative col-span-1 row-span-2 min-h-[300px] overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111] sm:min-h-[360px]">
                        <img
                            src="/images/ph.jpg"
                            alt="Espace de travail de développeur"
                            className="h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />

                        <div className="absolute bottom-5 left-4 right-3">
                            <h3 className="mt-1 text-base font-semibold text-white">
                                Créativité & précision
                            </h3>
                        </div>
                    </div>

                    {/* CARTE FRONTEND */}
                    <div className="flex min-h-[155px] flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#101010] p-5 transition duration-300 hover:border-blue-500/40 hover:bg-[#111827]">
                        <FiMonitor className="h-7 w-7 text-white" />

                        <div>
                            <h3 className="text-sm font-bold text-white">
                                Front-end
                            </h3>
                            <p className="mt-2 text-xs leading-5 text-white/45">
                                Interfaces modernes et intuitives
                            </p>
                        </div>
                    </div>

                    {/* CARTE BACKEND */}
                    <div className="flex min-h-[155px] flex-col justify-between rounded-3xl border border-white/10 bg-white p-5 transition duration-300">
                        <FiServer className="h-7 w-7 text-black" />

                        <div>
                            <h3 className="text-sm font-bold text-black">
                                Back-end
                            </h3>
                            <p className="mt-2 text-xs leading-5 text-black/60">
                                Logique et services applicatifs
                            </p>
                        </div>
                    </div>

                    {/* CARTE TECHNOLOGIES */}
                    <div className="col-span-2 rounded-3xl border border-white/[0.08] bg-[#101010] p-5 sm:p-6 lg:col-span-3">
                        <div className="flex items-center justify-between gap-3">
                            <div>
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
                                    Technologies
                                </span>
                                <h3 className="mt-1 text-lg font-semibold text-white">
                                    Mon environnement technique
                                </h3>
                            </div>

                            <FiLayers className="h-6 w-6 text-white/50" />
                        </div>

                        <div className="mt-5 flex flex-wrap gap-2">
                            {technologies.map((tech) => {
                                const Icon = tech.icon;

                                return (
                                    <span
                                        key={tech.nom}
                                        className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-white/70 transition duration-300 hover:border-blue-500/50 hover:bg-blue-950/40 hover:text-white"
                                    >
                                        <Icon className="h-4 w-4" />
                                        {tech.nom}
                                    </span>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
