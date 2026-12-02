import { FiTarget, FiTrendingUp, FiUsers } from "react-icons/fi";

const competences = [
    {
        titre: "Conception",
        description: "Comprendre les besoins et proposer des solutions",
        icon: FiTarget,
        active: false,
    },
    {
        titre: "Autonomie",
        description: "Rechercher, apprendre et résoudre des problèmes",
        icon: FiTrendingUp,
        active: true,
    },
    {
        titre: "Collaboration",
        description: "Partager, communiquer et évoluer en équipe",
        icon: FiUsers,
        active: false,
    },
];

export default function Skill() {
    return (
        <section
            id="#"
            className="w-full px-4 py-10 sm:px-6 lg:px-10 lg:py-5"
        >
            <div className="mx-auto max-w-[1800px] overflow-hidden rounded-[32px] border border-white/[0.08] bg-white px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

                    {/* CONTENU GAUCHE */}
                    <div className="w-full">
                        <div className="max-w-3xl">
                            <h2 className="text-[clamp(1.7rem,4vw,3rem)] font-bold leading-[1.15] tracking-[-0.04em] text-black">
                                Ce que je peux apporter à votre équipe
                            </h2>

                            <p className="mt-5 max-w-3xl text-sm leading-7 text-black/65 sm:text-base lg:text-[14px]">
                                Je suis développeur web junior. Je travaille sur l’interface
                                comme sur le serveur, et je cherche une équipe qui me confie
                                de vrais projets, où je pourrai progresser au contact de
                                développeurs plus expérimentés.
                            </p>
                        </div>

                        {/* CARTES COMPÉTENCES */}
                        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                            {competences.map((competence) => {
                                const Icon = competence.icon;

                                return (
                                    <div
                                        key={competence.titre}
                                        className={`flex min-h-[150px] flex-col justify-between rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 ${competence.active
                                                ? "border-black bg-[#000] shadow-[0_0_25px_rgba(30,64,175,0.18)]"
                                                : "border-gray-300 bg-[#bbbbbb] hover:border-gray-400"
                                            }`}
                                    >
                                        {/* ICÔNE */}
                                        <Icon
                                            className={`h-7 w-7 ${competence.active
                                                    ? "text-white"
                                                    : "text-black"
                                                }`}
                                        />

                                        <div className="mt-8">
                                            {/* TITRE */}
                                            <h3
                                                className={`text-sm font-semibold sm:text-base ${competence.active
                                                        ? "text-white"
                                                        : "text-black"
                                                    }`}
                                            >
                                                {competence.titre}
                                            </h3>

                                            {/* DESCRIPTION */}
                                            <p
                                                className={`mt-1 text-xs leading-5 ${competence.active
                                                        ? "text-white/60"
                                                        : "text-black/60"
                                                    }`}
                                            >
                                                {competence.description}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* VISUEL DROITE */}
                    <div className="flex items-center justify-center">
                        <div className="relative w-full max-w-[550px]">
                            <img
                                src="./public/images/photo1.jpg"
                                // src="./public/images/photo1.jpg"
                                alt="Illustration de mon environnement de développement web"
                                className="h-auto w-full object-contain rounded-3xl"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}