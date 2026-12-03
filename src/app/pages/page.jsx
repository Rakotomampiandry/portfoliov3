
import ScrollIndicator from "../components/scrol"
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-black px-4 pb-8 pt-24 sm:px-8 md:pb-12"
    >
      {/* Halo lumineux */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-60%] h-[130%] w-[130%] -translate-x-1/2 bg-[radial-gradient(closest-side,transparent_0%,transparent_58%,#0b1120_68%,#111827_74%,#1e293b_80%,#64748b_86%,transparent_95%)] blur-xl md:w-[120%]" />

        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black via-[#000] to-transparent" />
      </div>

      {/* Contenu principal */}
      <div
        className="flex flex-1 flex-col items-center justify-center py-10 text-center"
        data-aos-duration="800"
      >
        {/* Titre du poste */}
        <h2 className="mb-4 text-xl font-semibold text-white lg:text-[clamp(1.1rem,1.7vw,1.3rem)] lg:mb-0"
            data-aos="fade-down"
        >
          Développeur web Junior
        </h2>

        {/* Nom */}
        <motion.h1
    className="overflow-hidden text-balance text-[clamp(1.4rem,7vw,3.5rem)] font-black uppercase leading-[1.05] tracking-[-0.04em] text-white lg:text-[clamp(2rem,3.8vw,4.8rem)]"
    initial="hidden"
    animate="visible"
    variants={{
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.2,
            },
        },
    }}
>
    <motion.span
        className="block lg:inline"
        variants={{
            hidden: {
                opacity: 0,
                y: 60,
                filter: "blur(10px)",
            },
            visible: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: {
                    duration: 2,
                    ease: [0.22, 1, 0.36, 1],
                },
            },
        }}
    >
            RAKOTOMAMPIANDRY
          </motion.span>{" "}

          <motion.span
            className="block text-transparent [-webkit-text-stroke:1px_white] lg:inline"
            variants={{
              hidden: {
                opacity: 0,
                y: 60,
                filter: "blur(10px)",
              },
              visible: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: {
                  duration: 3,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
          >
            Mickael
          </motion.span>
        </motion.h1>

        {/* Description */}
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 lg:mt-3 lg:text-[clamp(0.775rem,1vw,0.5rem)] lg:leading-[1.6]"
          data-aos="fade-right"
        >
          Je crée des sites et des applications web, de l'interface jusqu'à la base de
          données. J'aime bien comprendre le problème avant d'écrire la première ligne
          de code, et je cherche une équipe où je pourrai continuer à apprendre en
          travaillant sur de vrais projets.
        </p>

        {/* Boutons */}
        <div className="mt-6 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row lg:mt-5 lg:gap-2.5"
          data-aos="fade-up"
        >
          <a
            href="/CV_Mickael_Développeur_Full-Stack.pdf"
            download
            className="inline-flex h-12 w-full font-bold items-center justify-center rounded-full bg-white px-6 text-sm text-black transition-all duration-300 hover:bg-white/85 active:scale-95 sm:w-auto lg:h-10 lg:text-[13px]"
          >
            Télécharger mon CV
          </a>

          <a
            href="#projet"
            className="inline-flex font-bold h-12 w-full items-center justify-center rounded-full border border-white px-6 text-sm text-white shadow-[0_0_18px_rgba(50,50,255,0.1)] transition-all duration-300 hover:bg-[#1e293b] active:scale-95 sm:w-auto lg:h-10 lg:text-[13px]"
          >
            Voir mon projet
          </a>
        </div>
      </div>

      {/* Un seul Scroll */}
      <div className="mt-10 flex justify-center lg:absolute lg:bottom-8 lg:left-1/2 lg:-translate-x-1/2">
        <ScrollIndicator />
      </div>
    </section>
  )
}
