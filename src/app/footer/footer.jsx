import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import { FiArrowUp, FiMail } from 'react-icons/fi'
import { motion } from "framer-motion";


const socials = [
  { label: 'GitHub', href: 'https://github.com/Rakotomampiandry', icon: FaGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mickael-rakotomampiandry-888320312', icon: FaLinkedin },
  { label: 'WhatsApp', href: 'https://wa.me/261348984604', icon: FaWhatsapp },
]

// Remonte en douceur vers le haut de la page
const remonter = (e) => {
  e.preventDefault()
  const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduit ? 'auto' : 'smooth' })
}

const titre = "Ouvert aux nouvelles idées";
const sousTitre = "et opportunités";

const lettreVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 bg-black">
      {/* Appel à contact */}
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 pt-8 text-center sm:px-8 lg:pt-5">
        <motion.h2
          className="text-balance text-[clamp(1.5rem,5.5vw,2.5rem)] font-bold leading-tight text-white lg:text-[clamp(2rem,2.6vw,3rem)]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.035,
              },
            },
          }}
        >
          {titre.split("").map((lettre, index) => (
            <motion.span
              key={`titre-${index}`}
              className="inline-block whitespace-pre"
              variants={lettreVariants}
            >
              {lettre}
            </motion.span>
          ))}

          <br className="hidden sm:block" />

          {sousTitre.split("").map((lettre, index) => (
            <motion.span
              key={`sous-titre-${index}`}
              className="inline-block whitespace-pre"
              variants={lettreVariants}
            >
              {lettre}
            </motion.span>
          ))}
        </motion.h2>

        <motion.p
          className="mt-4 px-6 text-sm leading-relaxed text-white/80 lg:px-10 lg:text-[clamp(0.875rem,1vw,1rem)] lg:leading-[1.6]"
          initial={{
            opacity: 0,
            y: 20,
            filter: "blur(6px)",
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{
            duration: 0.8,
            delay: 1.2,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          Je suis ouvert aux nouveaux projets, aux opportunités et aux défis qui me
          permettent de créer, d'apprendre et d'évoluer.
        </motion.p>

        <a
          href="mailto:rakotomampiandry@gmail.com"
          className="inline-flex h-12 w-full mt-5 lg:mt-5 font-bold items-center justify-center rounded-full bg-white px-8 text-sm text-black transition-all duration-300 hover:bg-white/85 active:scale-95 sm:w-auto lg:h-10 lg:text-[13px]"
        >
          <FiMail className="h-4 w-4 mr-2" />
          Email
        </a>
      </div>

      {/* Bas de page : rectangle sur mobile/tablette, pointe sur laptop et desktop */}
      <div className="relative mt-20 lg:mt-24">
        {/* Forme grise */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#111] lg:[clip-path:polygon(7%_100%,46.5%_0,53.5%_0,93%_100%)]"
        />

        {/* Losange : retour en haut (animé) */}
        <a
          href="accueil"
          onClick={remonter}
          aria-label="Retour en haut"
          className="group absolute left-1/2 top-0 z-10 flex h-[70px] w-[70px] -translate-x-1/2 -translate-y-1/2 rotate-45 items-center justify-center rounded-lg border-[5px] border-black bg-[#111] transition-all duration-300 hover:bg-white/70 hover:scale-105 active:scale-90"
        >
          <FiArrowUp className="-rotate-45 h-6 w-6 text-white transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-black" />
        </a>

        <div className="relative flex flex-col items-center gap-5 px-4 pb-6 pt-20">
          <ul className="flex items-center gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#222] text-white transition-all duration-300 hover:scale-105 hover:bg-[#2c2c44] active:scale-90 lg:h-[50px] lg:w-[50px]"
                >
                  <Icon className="h-6 w-6 lg:h-7 lg:w-7" />
                </a>
              </li>
            ))}
          </ul>

          <p className="text-center text-[8px] font-semibold text-white/80 sm:text-xs lg:mb-[-12px]">
            © {new Date().getFullYear()} Mickael Rakotomampiandry — Tous droits réservés.
            Développé avec passion.
          </p>
        </div>
      </div>
    </footer>
  )
}