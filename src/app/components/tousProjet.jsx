
import ProjetCard from "./cadreProjet";
import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

const projets = [
    {
        id: 1,
        titre: "Kaika",
        description:
            "Plateforme citoyenne de recherche de personnes disparues",
        images: [
            "/images/projets/kaika/kaika1.PNG",
            "/images/projets/kaika/kaika2.PNG",
            "/images/projets/kaika/kaika3.PNG",
        ],
        technologies: [
            "NextJs",
            "NestJS",
            "PostgreSQL",
            "PostGis",
            "Doker",
            "Tailwind CSS",
        ],
        categorie: "Projet personnelle",
        type: "Full Stack",
        annee: "2026",
        lienGithub: "https://github.com/Rakotomampiandry/findaura.git",
        lienProjet: "",
    },

    {
        id: 2,
        titre: "SafeCity",
        description:
            "Plateforme citoyenne de signalement des situations dangereuses",
        images: [
            "/images/projets/safecity/safecity1.PNG",
            "/images/projets/safecity/safecity2.PNG"
        ],
        technologies: [
            "Nextjs",
            "NodeJs",
            "MySQL",
            "Tailwind CSS",
        ],
        categorie: "Projet en aquipe",
        type: "Développeur Frontend",
        annee: "2026",
        lienGithub: "https://github.com/Andrianary/front-safe-city.git",
        lienProjet: "https://adminsafecity.vercel.app/login",
    },

    {
        id: 3,
        titre: "MagiPix",
        description:
            "Plateforme de traitement et d'optimisation d'images et de vidéos",
        images: [
            "/images/projets/magie/magipix4.PNG",
            "/images/projets/magie/magipix1.PNG",
            "/images/projets/magie/magipix2.PNG",
            "/images/projets/magie/magipix3.PNG",
        ],
        technologies: [
            "React",
            "Tailwind CSS",
            "FastApi",
            "Ant Design",
        ],
        categorie: "Projet personnel",
        type: "Full Stack",
        annee: "2025",
        lienGithub: "https://github.com/Rakotomampiandry/magipix.git",
        lienProjet: "",
    },

    {
        id: 4,
        titre: "E-commerce",
        description:
            "Application web de commerce en ligne avec gestion des produits et des commandes.",
        images: [
            "/images/projets/ecommerce/Home.png",
            "/images/projets/ecommerce/Bag.png",
            "/images/projets/ecommerce/Product.png",
        ],
        technologies: [
            "React",
            "NestJS",
            "PostgreSQL",
            "Tailwind CSS",
        ],
        categorie: "Projet académique",
        type: "Full Stack",
        annee: "2025",
        lienGithub: "",
        lienProjet: "",
    },

    {
        id: 5,
        titre: "Portfolio v2",
        description:
            "Deuxième version de mon portfolio personnel, présentant mes compétences, mes expériences et mes réalisations à travers une interface moderne, interactive et responsive.",
        images: [
            "/images/projets/portfolio1/portfolio1.PNG",
            "/images/projets/portfolio1/portfolio2.PNG",
            "/images/projets/portfolio1/portfolio3.PNG",
        ],
        technologies: [
            "React",
            "Tailwind CSS",
            "Vercel"
        ],
        categorie: "Portfolio",
        type: "Développeur Frontend",
        annee: "2025",
        lienGithub: "https://github.com/Rakotomampiandry/portfolioty.git",
        lienProjet: "https://mickael-phi.vercel.app/",
    },

    {
        id: 6,
        titre: "Hackaton",
        description:
            "Participation à un hackathon autour du thème de la gestion des achats, avec la conception et le développement d'une solution numérique visant à optimiser le processus d'achat.",
        images: [
            "/images/projets/bank/banck.png",
            "/images/projets/bank/bank1.png",
            "/images/projets/bank/bank2.png",
        ],
        technologies: [
            "React",
            "Tailwind CSS",
            "PostgreSQL",
            "Python"
        ],
        categorie: "Participation hackaton",
        type: "Développeur Frontend",
        annee: "2025",
        lienGithub: "https://github.com/AnaiaRn/INNOVATORS.git",
        lienProjet: "",
    },

    {
        id: 7,
        titre: "Gestion de laboratoire",
        description:
            "Application web de gestion de laboratoire permettant d'organiser les activités, de suivre les opérations et de centraliser les informations pour faciliter la gestion quotidienne.",
        images: [
            "/images/projets/labo/logo.png",
            "/images/projets/labo/labo1.PNG",
            "/images/projets/labo/labo2.PNG"
        ],
        technologies: [
            "NextJs",
            "Tailwind CSS",
            "PostgreSQL",
            "NestJs"
        ],
        categorie: "Projet Académique",
        type: "Full stack",
        annee: "2024",
        lienGithub: "",
        lienProjet: "",
    },

    {
        id: 8,
        titre: "Portfolio V1",
        description:
            "Application web de gestion de laboratoire permettant d'organiser les activités, de suivre les opérations et de centraliser les informations pour faciliter la gestion quotidienne.",
        images: [
            "/images/projets/portfoliov1/portfoliov1.PNG",
            "/images/projets/portfoliov1/portfoliov2.PNG",
            "/images/projets/portfoliov1/portfoliov3.PNG"
        ],
        technologies: [
            "React",
            "Tailwind CSS",
        ],
        categorie: "Portfolio",
        type: "Développeur Frontend",
        annee: "2024",
        lienGithub: "https://github.com/Rakotomampiandry/porfolio.git",
        lienProjet: "https://rakotomampiandry.vercel.app/",
    },
];

export default function TousProjet() {
    return (
        <main className="min-h-screen bg-black px-4 py-14 text-white sm:px-6 sm:py-20 lg:px-10 lg:py-24">

            {/* En-tête */}
            <div className="mx-auto mb-10 max-w-[1500px] sm:mb-14">
                <div className="mb-6">
                    <Link
                        to="/"
                        className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#080808] px-4 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:border-[#38bdf8]/40 hover:bg-[#111111] hover:text-[#38bdf8] active:scale-95"
                    >
                        <FiArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />

                        <span>Retour à l'accueil</span>
                    </Link>
                </div>

                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                    Quelques projets
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/50 sm:text-base">
                    Découvrez quelques réalisations, les technologies
                    utilisées et les différentes interfaces développées.
                </p>
            </div>

            {/* Grille des projets */}
            <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-stretch gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-6 xl:gap-8">
                {projets.map((projet) => (
                    <ProjetCard
                        key={projet.id}
                        {...projet}
                    />
                ))}
            </div>

        </main>
    );
}