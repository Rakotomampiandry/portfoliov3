
import { useRef, useState } from "react";
import { FaGithub } from "react-icons/fa";
import {
    FiArrowUpRight,
    FiChevronLeft,
    FiChevronRight,
} from "react-icons/fi";

export default function ProjetCard({
    titre,
    description,
    images = [],
    technologies = [],
    categorie = "Projet personnel",
    type = "Full Stack",
    annee,
    lienGithub,
    lienProjet,
}) {
    const galerieRef = useRef(null);
    const [imageActive, setImageActive] = useState(0);

    const faireDefiler = (direction) => {
        const galerie = galerieRef.current;

        if (!galerie || images.length === 0) return;

        const nouvelleImage = Math.max(
            0,
            Math.min(images.length - 1, imageActive + direction)
        );

        galerie.scrollTo({
            left: nouvelleImage * galerie.clientWidth,
            behavior: "smooth",
        });
    };

    const synchroniserGalerie = () => {
        const galerie = galerieRef.current;

        if (!galerie || galerie.clientWidth === 0) return;

        const index = Math.round(
            galerie.scrollLeft / galerie.clientWidth
        );

        setImageActive(index);
    };

    const allerAImage = (index) => {
        const galerie = galerieRef.current;

        if (!galerie) return;

        galerie.scrollTo({
            left: index * galerie.clientWidth,
            behavior: "smooth",
        });

        setImageActive(index);
    };

    return (
        <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-[#080808] p-4 transition-all duration-300 hover:border-white/15 sm:rounded-3xl sm:p-5 lg:p-6">

            {/* En-tête */}
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <h2 className="break-words text-xl font-bold tracking-tight text-white sm:text-2xl lg:text-[26px]">
                        {titre}
                    </h2>

                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/55 sm:text-sm">
                        {description}
                    </p>
                </div>

                {lienGithub && (
                    <a
                        href={lienGithub}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Voir le code source de ${titre} sur GitHub`}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-all duration-300 hover:border-[#38bdf8]/40 hover:bg-[#38bdf8]/10 hover:text-[#38bdf8] sm:h-10 sm:w-10"
                    >
                        <FaGithub size={21} />
                    </a>
                )}
            </div>

            {/* Galerie */}
            <div className="relative mt-5 sm:mt-6">
                {images.length > 0 ? (
                    <>
                        <div
                            ref={galerieRef}
                            onScroll={synchroniserGalerie}
                            className="flex snap-x snap-mandatory overflow-x-auto rounded-xl scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                        >
                            {images.map((image, index) => {
                                const src =
                                    typeof image === "string"
                                        ? image
                                        : image.src;

                                const alt =
                                    typeof image === "string"
                                        ? `${titre} - Capture ${index + 1}`
                                        : image.alt ||
                                          `${titre} - Capture ${index + 1}`;

                                return (
                                    <div
                                        key={`${src}-${index}`}
                                        className="w-full shrink-0 snap-center"
                                    >
                                        <div className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#111111] sm:aspect-[16/9]">
                                            <img
                                                src={src}
                                                alt={alt}
                                                loading="lazy"
                                                draggable="false"
                                                className="h-full w-full select-none object-contain object-center"
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Navigation */}
                        {images.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    onClick={() => faireDefiler(-1)}
                                    disabled={imageActive === 0}
                                    aria-label="Image précédente"
                                    className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/75 text-white backdrop-blur-md transition-all hover:bg-[#38bdf8] hover:text-black disabled:pointer-events-none disabled:opacity-0 sm:h-9 sm:w-9"
                                >
                                    <FiChevronLeft size={20} />
                                </button>

                                <button
                                    type="button"
                                    onClick={() => faireDefiler(1)}
                                    disabled={imageActive === images.length - 1}
                                    aria-label="Image suivante"
                                    className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/75 text-white backdrop-blur-md transition-all hover:bg-[#38bdf8] hover:text-black disabled:pointer-events-none disabled:opacity-0 sm:h-9 sm:w-9"
                                >
                                    <FiChevronRight size={20} />
                                </button>
                            </>
                        )}

                        {/* Pagination */}
                        {images.length > 1 && (
                            <div className="mt-4 flex items-center justify-center gap-2">
                                {images.map((_, index) => (
                                    <button
                                        key={index}
                                        type="button"
                                        onClick={() => allerAImage(index)}
                                        aria-label={`Afficher la capture ${index + 1}`}
                                        aria-current={
                                            imageActive === index
                                                ? "true"
                                                : undefined
                                        }
                                        className={`h-1.5 rounded-full transition-all duration-300 ${
                                            imageActive === index
                                                ? "w-7 bg-[#38bdf8]"
                                                : "w-1.5 bg-white/20 hover:bg-white/50"
                                        }`}
                                    />
                                ))}
                            </div>
                        )}
                    </>
                ) : (
                    <div className="flex aspect-[16/10] items-center justify-center rounded-xl bg-[#111111] text-sm text-white/30">
                        Aucune capture disponible
                    </div>
                )}
            </div>

            {/* Technologies */}
            <div className="mt-7">
                <div className="mb-4 flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-white sm:text-lg">
                        Technologies
                    </h3>

                    <span className="text-xs text-white/45 sm:text-sm">
                        {type}
                    </span>
                </div>

                <div className="flex flex-wrap gap-2">
                    {technologies.map((tech) => (
                        <span
                            key={tech}
                            className="rounded-lg border border-white/[0.04] bg-[#191919] px-3 py-2 text-xs font-medium text-white/80 transition-all duration-300 hover:border-[#38bdf8]/30 hover:bg-[#38bdf8]/10 hover:text-[#38bdf8] sm:text-sm"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>

            {/* Séparateur */}
            <div className="my-6 h-px w-full bg-white/15" />

            {/* Pied de carte */}
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                <div>
                    <p className="text-xs text-white/50 sm:text-sm">
                        {categorie}
                    </p>

                    {annee && (
                        <p className="mt-1 text-[10px] tracking-wider text-white/25">
                            {annee}
                        </p>
                    )}
                </div>

                {lienProjet && (
                    <a
                        href={lienProjet}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#38bdf8] transition-all duration-300 hover:gap-2.5 sm:text-sm"
                    >
                        Découvrir
                        <FiArrowUpRight size={17} />
                    </a>
                )}
            </div>
        </article>
    );
}