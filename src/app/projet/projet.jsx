import { useEffect, useRef, useState } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

// Mettez vos 3 captures dans public/projets/ (projet-1.jpg, projet-2.jpg, projet-3.jpg)
const projets = [
    { titre: 'Projet 1', image: './public/images/projets/avo.png' },
    { titre: 'Projet 2', image: './public/images/projets/kaika/kaika1.png' },
    { titre: 'Projet 3', image: './public/images/projets/ecommerce/Home.png' },
]

export default function Projet() {
    // Image mise en avant : 1 = celle du milieu (état normal)
    const [actif, setActif] = useState(1)
    const listeRef = useRef(null)

    // Sur téléphone : centre l'image du milieu au chargement du carrousel
    useEffect(() => {
        const liste = listeRef.current
        if (!liste || !window.matchMedia('(max-width: 767px)').matches) return
        const milieu = liste.children[1]
        liste.scrollLeft = milieu.offsetLeft - (liste.clientWidth - milieu.clientWidth) / 2
    }, [])

    return (
        <section
            id="projet"
            className="scroll-mt-24 bg-black px-4 py-16 sm:px-8 md:py-20 lg:py-28"
        >
            <div className="mx-auto max-w-7xl">
                {/* Titre entre deux crochets */}
                <div className="relative px-8 py-6 text-center sm:px-12 md:px-16 lg:py-8">
                    <span
                        aria-hidden="true"
                        className="absolute left-0 top-0 h-full w-3 border-y-[1.5px] border-l-[1.5px] border-white md:w-5"
                    />
                    <span
                        aria-hidden="true"
                        className="absolute right-0 top-0 h-full w-3 border-y-[1.5px] border-r-[1.5px] border-white md:w-5"
                    />

                    <motion.h2
                        className="text-balance text-[clamp(1.4rem,7vw,3.5rem)] font-black uppercase leading-[1.05] tracking-[-0.04em] text-white lg:text-[clamp(2rem,3.8vw,4.8rem)]"
                        initial={{
                            opacity: 0,
                            x: -12,
                            filter: "blur(6px)",
                            textShadow: "3px 0 #38bdf8, -3px 0 #ffffff",
                        }}
                        whileInView={{
                            opacity: 1,
                            x: 0,
                            filter: "blur(0px)",
                            textShadow: [
                                "3px 0 #38bdf8, -3px 0 #ffffff",
                                "-4px 0 #38bdf8, 4px 0 #ffffff",
                                "2px 0 #38bdf8, -2px 0 #ffffff",
                                "0px 0 transparent, 0px 0 transparent",
                            ],
                        }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{
                            opacity: { duration: 0.5 },
                            x: { duration: 0.6, ease: "easeOut" },
                            filter: { duration: 0.7 },
                            textShadow: {
                                duration: 2,
                                times: [0, 0.25, 0.55, 1],
                                ease: "easeInOut",
                            },
                        }}
                    >
                        Quelques projets
                    </motion.h2>


                    <motion.p
                        className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/80 lg:mt-2 lg:text-[clamp(0.775rem,1vw,0.8rem)] lg:leading-[1.6]"
                        initial={{
                            opacity: 0,
                            y: 25,
                            filter: "blur(8px)",
                        }}
                        whileInView={{
                            opacity: 1,
                            y: 0,
                            filter: "blur(0px)",
                        }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{
                            duration: 0.9,
                            delay: 0.3,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        Voici quelques projets sur lesquels j'ai travaillé. Ce ne sont pas les plus
                        gros, mais chacun m'a appris quelque chose de nouveau, de la conception
                        jusqu'à la mise en ligne.
                    </motion.p>

                </div>

                {/* Trois images : carrousel sur téléphone, l'image survolée s'agrandit sur md+ */}
                <ul
                    ref={listeRef}
                    onMouseLeave={() => setActif(1)}
                    className="-mx-4 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[19vw] [scrollbar-width:none] sm:-mx-8 md:mx-0 md:mt-10 md:snap-none md:gap-5 md:overflow-visible md:px-0 lg:gap-6 [&::-webkit-scrollbar]:hidden"
                >
                    {projets.map((p, i) => (
                        <li
                            key={p.titre}
                            onMouseEnter={() => setActif(i)}
                            className={`min-w-0 shrink-0 basis-[62vw] snap-center md:shrink md:basis-0 md:transition-[flex-grow] md:duration-500 md:ease-in-out motion-reduce:transition-none ${actif === i ? 'md:grow-[2.8]' : 'md:grow'
                                }`}
                        >
                            <a
                                href={p.lien}
                                onFocus={() => setActif(i)}
                                onBlur={() => setActif(1)}
                                className="block aspect-[3/5] overflow-hidden rounded-2xl sm:aspect-[4/5] md:aspect-auto md:h-[clamp(14rem,32vw,30rem)] md:rounded-3xl"
                            >
                                <img
                                    src={p.image}
                                    alt={p.titre}
                                    loading="lazy"
                                    draggable="false"
                                    className="h-full w-full select-none object-cover"
                                />
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Bouton */}
                <div className="mt-8 flex justify-center lg:mt-10">
                    <Link
                        to="/tous-projets"
                        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white px-6 text-sm text-white transition-all duration-300 hover:bg-[#1e293b] active:scale-95 sm:w-auto lg:h-10 lg:text-[13px]"
                    >
                        Voir tous les projets
                        <FiArrowUpRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </section>
    )
}