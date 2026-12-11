import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Caption, SectionTitle, ease } from './primitives'
import { SetupDemo } from './demos/SetupDemo'
import { AskDemo, CareDemo, RolesDemo } from './demos/SmallDemos'

type Tab = { id: string; label: string; title: string; text: string; demo: ReactNode; ms: number }

const TABS: Tab[] = [
  {
    id: 'setup',
    label: 'Mise en service',
    title: 'De vos cahiers à un ERP prêt, par scripts',
    text: 'Vos articles, votre stock et vos ventes sont repris depuis vos cahiers ou un fichier Excel. Un script configure la société, les rôles et les droits à partir d’un modèle de secteur, au lieu de semaines de réglages à la main.',
    demo: <SetupDemo />,
    ms: 14000,
  },
  {
    id: 'ask',
    label: 'Assistant',
    title: 'Des questions en français, des réponses tirées de l’ERP',
    text: 'Plus besoin de connaître les menus. Le gérant demande ce qui manque, le comptable ce qui a été encaissé, le magasinier note une réception. Toute écriture attend une confirmation.',
    demo: <AskDemo />,
    ms: 15000,
  },
  {
    id: 'roles',
    label: 'Droits',
    title: 'Chacun voit ce qu’il a le droit de voir',
    text: 'L’assistant se connecte avec le compte de chaque utilisateur. C’est l’ERP qui applique les droits : prix d’achat et marges restent réservés à ceux qui y ont accès.',
    demo: <RolesDemo />,
    ms: 11000,
  },
  {
    id: 'care',
    label: 'Entretien',
    title: 'Hébergé et entretenu pour vous',
    text: 'La licence d’un ERP libre est gratuite, mais il faut un serveur, des sauvegardes et des mises à jour. Nous les prenons en charge, sur un serveur en centre de données plutôt que dans la boutique.',
    demo: <CareDemo />,
    ms: 11000,
  },
]

export function FeatureTabs() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const ref = useRef<HTMLDivElement | null>(null)
  const inView = useInView(ref, { margin: '-20% 0px -20% 0px' })
  const reduce = useReducedMotion()
  const running = inView && !paused && !reduce

  useEffect(() => {
    if (!running) return
    const t = window.setTimeout(() => setActive((a) => (a + 1) % TABS.length), TABS[active].ms)
    return () => window.clearTimeout(t)
  }, [active, running])

  const tab = TABS[active]

  return (
    <section id="fonctionnement" className="px-[max(5vw,20px)] py-28 md:py-36">
      <div className="mx-auto max-w-[1180px]">
        <SectionTitle
          eyebrow="Fonctionnement"
          title={<>Un ERP libre, <span className="serif-accent text-soft">mis en service</span> et rendu simple</>}
          text="Les ERP libres savent gérer le stock, les ventes, les achats et la comptabilité. Ce qui bloque, c’est leur mise en service et leurs écrans. Nous nous occupons des deux."
        />

        <div
          ref={ref}
          className="mt-16 grid items-start gap-10 lg:grid-cols-[380px_1fr] lg:gap-16"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div role="tablist" aria-label="Fonctionnalités" className="grid gap-1">
            {TABS.map((t, i) => {
              const on = i === active
              return (
                <button
                  key={t.id}
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={on}
                  aria-controls={`panel-${t.id}`}
                  onClick={() => setActive(i)}
                  className={`relative overflow-hidden rounded-xl px-5 py-4 text-left transition-colors duration-500 ${on ? 'bg-white/[.035]' : 'hover:bg-white/[.02]'}`}
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-[11px] text-faint">0{i + 1}</span>
                    <span className={`text-[17px] font-medium tracking-[-.015em] transition-colors duration-500 ${on ? 'text-ink' : 'text-mute'}`}>{t.label}</span>
                  </span>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease }}
                        className="overflow-hidden"
                      >
                        <p className="pl-[30px] pt-2 text-[15px] leading-relaxed text-soft">{t.title}. <span className="text-mute">{t.text}</span></p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {on && (
                    <span className="absolute inset-x-5 bottom-0 h-px bg-white/[.06]">
                      <motion.span
                        key={`${active}-${running}`}
                        className="block h-full bg-sage/70"
                        initial={{ width: running ? '0%' : '100%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: running ? t.ms / 1000 : 0, ease: 'linear' }}
                      />
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          <div id={`panel-${tab.id}`} role="tabpanel" aria-labelledby={`tab-${tab.id}`} className="relative">
            <div aria-hidden="true" className="pointer-events-none absolute -inset-10 -z-10 rounded-[40px] bg-[radial-gradient(ellipse_at_center,rgba(143,191,159,.08),transparent_65%)]" />
            <AnimatePresence mode="wait">
              <motion.div
                key={tab.id}
                initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(8px)' }}
                transition={{ duration: 0.55, ease }}
              >
                {tab.demo}
              </motion.div>
            </AnimatePresence>
            <Caption />
          </div>
        </div>
      </div>
    </section>
  )
}
