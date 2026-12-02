import { BsLinkedin } from "react-icons/bs"; 
import { useState } from 'react'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

const links = [
  {label: `Acceuil`, id: `accueil`},
  { label: 'A propos', id: 'apropos' },
  { label: 'Projet', id: 'projet' },
  { label: 'Contact', id: 'contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('accueil')

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
      <nav className="mx-auto max-w-5xl lg:max-w-full">
        {/* Barre en forme de pilule */}
        <div className="relative flex h-12 items-center justify-between rounded-full border border-white/15 bg-black/40 px-4 backdrop-blur-md md:h-14 md:px-6">
          <a
            href="#accueil"
            onClick={() => setActive(null)}
            className="text-base font-bold tracking-wide text-white md:text-lg"
          >
            Mickael<span className="text-[#5c5c5c]">Dev</span>
          </a>

          {/* Liens desktop, centrés */}
          <ul className="hidden items-center gap-1 md:absolute md:left-1/2 md:flex md:-translate-x-1/2 lg:gap-2">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={() => setActive(l.id)}
                  className={`inline-block rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-300 ease-out active:scale-90 lg:px-5 ${
                    active === l.id
                      ? 'bg-white text-black'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Icône à droite (desktop) */}
          <div className="flex">
            <a
              href="https://www.linkedin.com/in/mickael-rakotomampiandry-888320312"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hidden h-9 w-9 items-center justify-center rounded-lg text-white transition-all duration-300 hover:bg-white/10 active:scale-90 md:flex"
            >
              <BsLinkedin className="h-5 w-5" />
            </a>
          </div>
          

          {/* Burger (mobile) */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            className={`flex h-9 w-9 items-center justify-center rounded-full text-white transition-transform duration-300 active:scale-90 md:hidden ${
              open ? 'rotate-90' : 'rotate-0'
            }`}
          >
            {open ? <HiX className="h-6 w-6" /> : <HiMenuAlt3 className="h-6 w-6" />}
          </button>
        </div>

        {/* Menu mobile (ouverture / fermeture animée) */}
        <div
          aria-hidden={!open}
          inert={!open}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out md:hidden ${
            open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <ul className="mt-2 rounded-3xl border border-white/15 bg-black/70 p-2 backdrop-blur-md">
              {links.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={() => {
                      setActive(l.id)
                      setOpen(false)
                    }}
                    className={`block rounded-full px-5 py-3 text-base font-medium transition-all duration-300 ease-out active:scale-95 ${
                      active === l.id ? 'bg-white text-black' : 'text-white'
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}