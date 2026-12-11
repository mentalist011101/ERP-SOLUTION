import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { useRef, useState } from 'react'
import { FadeIn, Logo, SectionTitle, ease } from './primitives'

export function Audience() {
  const items = [
    {
      t: 'Les PME commerciales',
      d: 'De 5 à 30 personnes, un stock suivi sur cahier ou sur Excel, des ventes en boutique et sur les réseaux, des clients qui paient en espèces ou par Mobile Money. Vous voulez savoir ce qui reste sans tout recompter.',
      tags: ['Stock', 'Ventes', 'Mobile Money', 'Plusieurs employés'],
    },
    {
      t: 'Les prestataires ERP',
      d: 'Vous installez des ERP libres pour vos clients, et leurs équipes peinent à s’en servir. Nous aimerions savoir si un assistant prêt à brancher vous serait utile.',
      tags: ['Mise en service', 'Formation', 'Adoption'],
    },
  ]
  return (
    <section id="pour-qui" className="px-[max(5vw,20px)] py-28 md:py-36">
      <div className="mx-auto max-w-[1180px]">
        <SectionTitle eyebrow="Pour qui" title={<>Pour ceux qui vendent, <span className="serif-accent text-soft">et ceux qui les équipent</span></>} />
        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {items.map((it, i) => (
            <FadeIn key={it.t} delay={i * 0.1}>
              <article className="group relative h-full overflow-hidden rounded-3xl bg-card p-8 ring-1 ring-edge transition-[box-shadow,transform] duration-500 ease-out-soft hover:-translate-y-1 hover:ring-edge-strong md:p-10">
                <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-[radial-gradient(circle,rgba(143,191,159,.10),transparent_65%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                <h3 className="text-[26px] font-medium tracking-[-.03em]">{it.t}</h3>
                <p className="mt-4 leading-relaxed text-soft">{it.d}</p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {it.tags.map((t) => <span key={t} className="rounded-full px-3 py-1 font-mono text-[11px] text-mute ring-1 ring-edge">{t}</span>)}
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Process() {
  const ref = useRef<HTMLOListElement | null>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const steps = [
    ['Entretien', 'Nous comprenons votre activité, vos rôles et vos documents.'],
    ['Reprise des données', 'Vos cahiers deviennent un fichier que nous vérifions avec vous.'],
    ['Mise en service', 'L’ERP est configuré par scripts, puis votre équipe le prend en main.'],
    ['Au quotidien', 'Hébergement, entretien et assistant, avec un interlocuteur.'],
  ]
  return (
    <section className="px-[max(5vw,20px)] pb-28 md:pb-36">
      <div className="mx-auto max-w-[1180px]">
        <SectionTitle eyebrow="Démarche" title="Comment ça se passe" />
        <ol ref={ref} className="relative mx-auto mt-16 grid max-w-2xl gap-12 pl-12">
          <span aria-hidden="true" className="absolute bottom-3 left-[15px] top-3 w-px bg-white/10" />
          <motion.span aria-hidden="true" style={{ scaleY: fill }} className="absolute bottom-3 left-[15px] top-3 w-px origin-top bg-gradient-to-b from-sage to-sage/30" />
          {steps.map(([t, d], i) => (
            <motion.li
              key={t}
              className="relative"
              initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '0px 0px -80px 0px' }}
              transition={{ duration: 0.9, delay: 0.05 * i, ease }}
            >
                <span className="absolute -left-12 top-0 grid size-[31px] place-items-center rounded-full bg-bg font-mono text-[12px] text-soft ring-1 ring-edge-strong">{i + 1}</span>
                <h3 className="text-[22px] font-medium tracking-[-.025em]">{t}</h3>
                <p className="mt-2 text-soft">{d}</p>
            </motion.li>
          ))}
        </ol>
        <FadeIn className="mx-auto mt-16 max-w-2xl rounded-2xl bg-card px-6 py-5 text-center ring-1 ring-edge">
          <p className="text-soft"><span className="text-ink">Tarifs :</span> des frais de mise en service, puis un abonnement mensuel. Les montants sont en cours de définition.</p>
        </FadeIn>
      </div>
    </section>
  )
}

const FAQS: [string, string][] = [
  ['J’utilise déjà un ERP. Dois-je en changer ?', 'Pas forcément. Le premier ERP pris en charge est Axelor. Odoo Community est à l’étude, et d’autres ERP libres disposant d’une API pourront suivre si des entreprises le demandent.'],
  ['Mes données sont dans des cahiers. Peuvent-elles être reprises ?', 'Oui. Elles sont d’abord recopiées dans un fichier que nous vérifions avec vous, puis chargées dans l’ERP par des scripts.'],
  ['L’assistant peut-il se tromper ?', 'Oui, comme tout assistant. C’est pour cela que chaque écriture, une vente ou un devis par exemple, vous est montrée et attend votre confirmation, et que l’assistant n’agit qu’avec les droits de l’utilisateur connecté.'],
  ['Que se passe-t-il quand la connexion ou l’assistant tombe ?', 'Les écrans habituels de l’ERP restent utilisables quand l’assistant ne répond pas. Un fonctionnement sans connexion Internet n’est pas prévu à ce stade.'],
  ['Où sont hébergées mes données ?', 'Le choix de l’hébergement et du modèle de langage est à l’étude au regard de la loi camerounaise sur la protection des données personnelles. Il sera fixé avant tout déploiement.'],
  ['Combien ça coûte ?', 'Des frais de mise en service, puis un abonnement mensuel qui couvre l’hébergement, l’entretien et l’assistant. Les montants ne sont pas encore fixés.'],
]

function FaqItem({ q, a, i }: { q: string; a: string; i: number }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-edge">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`faq-${i}`}
        onClick={() => setOpen((o) => !o)}
        className="group flex w-full items-center justify-between gap-6 py-6 text-left"
      >
        <span className={`text-[18px] tracking-[-.015em] transition-colors duration-300 ${open ? 'text-ink' : 'text-soft group-hover:text-ink'}`}>{q}</span>
        <span className="relative size-4 shrink-0" aria-hidden="true">
          <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-soft" />
          <motion.span className="absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-soft" animate={{ scaleY: open ? 0 : 1 }} transition={{ duration: 0.35, ease }} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`faq-${i}`}
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-7 leading-relaxed text-mute">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Faq() {
  return (
    <section id="questions" className="px-[max(5vw,20px)] pb-28 md:pb-36">
      <div className="mx-auto grid max-w-[1180px] gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <SectionTitle align="left" eyebrow="Questions" title={<>Les questions <span className="serif-accent text-soft">qu’on nous pose</span></>} />
        <FadeIn className="border-t border-edge">
          {FAQS.map(([q, a], i) => <FaqItem key={q} q={q} a={a} i={i} />)}
        </FadeIn>
      </div>
    </section>
  )
}

export function Cta() {
  return (
    <section id="contact" className="px-[max(5vw,20px)] pb-24">
      <FadeIn className="grain relative mx-auto max-w-[1180px] overflow-hidden rounded-[32px] bg-ink px-6 py-24 text-center text-bg md:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-80 w-[700px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(143,191,159,.35),transparent_65%)]" />
        <div className="relative">
          <h2 className="mx-auto max-w-3xl text-[clamp(34px,5vw,64px)] font-medium leading-[1] tracking-[-.045em]">
            Le projet est en conception. <span className="serif-accent text-[#3d3c38]">Parlons de votre entreprise.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-[17px] text-[#4a4843]">
            Nous cherchons des entreprises et des prestataires prêts à nous dire si cette approche répond à leurs besoins.
          </p>
          {/* À remplacer par une adresse e-mail ou un numéro WhatsApp avant diffusion. */}
          <span className="mt-10 inline-flex items-center gap-2 rounded-full border border-dashed border-[#0b0b0a]/30 px-5 py-3 font-mono text-[12px] text-[#3d3c38]">
            Coordonnées de contact : à compléter avant diffusion
          </span>
        </div>
      </FadeIn>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-edge px-[max(5vw,20px)] py-10">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 text-[13px] text-mute">
        <div className="flex items-center gap-3"><Logo className="text-[15px] text-ink" /><span>nom provisoire · projet en conception · 2026</span></div>
        <span>Aucune donnée n’est collectée sur cette page.</span>
      </div>
    </footer>
  )
}
