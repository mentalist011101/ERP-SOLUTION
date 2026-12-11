import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useState } from 'react'
import { Button, Logo, ease } from './primitives'

const LINKS = [
  { href: '#fonctionnement', label: 'Fonctionnement' },
  { href: '#erp', label: 'ERP' },
  { href: '#pour-qui', label: 'Pour qui' },
  { href: '#questions', label: 'Questions' },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 12))

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <nav
        className={`mx-auto flex h-14 max-w-[1180px] items-center gap-6 rounded-2xl px-4 transition-all duration-500 ease-out-soft ${scrolled ? 'bg-bg/70 shadow-[0_10px_40px_-20px_rgba(0,0,0,.8)] ring-1 ring-edge backdrop-blur-xl' : 'ring-1 ring-transparent'}`}
      >
        <a href="#top" aria-label="Relais, retour en haut" className="flex items-center gap-2.5">
          <Logo />
          <span className="hidden rounded-full px-2 py-0.5 font-mono text-[10px] text-mute ring-1 ring-edge sm:inline">nom provisoire</span>
        </a>
        <div className="mx-auto hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="rounded-full px-3.5 py-1.5 text-[14px] text-mute transition-colors duration-300 hover:bg-white/[.04] hover:text-ink">{l.label}</a>
          ))}
        </div>
        <div className="hidden md:block"><Button href="#contact" className="h-9 px-4 text-[14px]">Nous contacter</Button></div>
        <button
          type="button"
          className="ml-auto grid size-10 place-items-center rounded-xl text-soft ring-1 ring-edge md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <motion.path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" animate={{ d: open ? 'M4 4l10 10' : 'M3 6.5h12' }} transition={{ duration: 0.3, ease }} />
            <motion.path stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" animate={{ d: open ? 'M14 4L4 14' : 'M3 11.5h12' }} transition={{ duration: 0.3, ease }} />
          </svg>
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            initial={{ opacity: 0, y: -8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.3, ease }}
            className="mx-auto mt-2 grid max-w-[1180px] gap-1 rounded-2xl bg-bg/90 p-3 ring-1 ring-edge backdrop-blur-xl md:hidden"
          >
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-soft hover:bg-white/[.04] hover:text-ink">{l.label}</a>
            ))}
            <Button href="#contact" className="mt-1">Nous contacter</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
