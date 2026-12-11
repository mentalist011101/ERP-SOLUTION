import { useState } from 'react'
import { Logo, SectionHead } from './ui'
import { Reveal } from './Reveal'

export function Audience() {
  const items = [
    ['Les PME commerciales', 'Vous avez de 5 à 30 personnes, vous suivez votre stock sur cahier ou sur Excel, vous vendez en boutique et sur les réseaux, et vos clients paient en espèces ou par Mobile Money. Vous voulez savoir ce qui reste sans tout recompter.'],
    ['Les prestataires ERP', 'Vous installez des ERP libres pour vos clients et leurs équipes peinent à les utiliser. Nous aimerions savoir si un assistant prêt à brancher vous serait utile.'],
  ]
  return (
    <section id="pour-qui" className="px-[max(5vw,16px)] py-20 md:py-28">
      <div className="mx-auto max-w-[1240px]">
        <Reveal><SectionHead eyebrow="Pour qui" title="Pour les entreprises qui vendent, et ceux qui les équipent" /></Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {items.map(([t, d], i) => (
            <Reveal key={t} delay={i * 100} className="group rounded-3xl border border-line bg-s1 p-7 transition hover:border-acc/60">
              <h3 className="text-2xl font-bold">{t}</h3>
              <p className="mt-3 text-mute">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Steps() {
  const steps = [
    ['Entretien', 'Nous comprenons votre activité, vos rôles et vos documents.'],
    ['Reprise des données', 'Vos cahiers deviennent un fichier que nous vérifions avec vous.'],
    ['Mise en service', 'L’ERP est configuré par scripts, puis votre équipe le prend en main.'],
    ['Au quotidien', 'Hébergement, entretien et assistant, avec un interlocuteur.'],
  ]
  return (
    <section className="px-[max(5vw,16px)] pb-20 md:pb-28">
      <div className="mx-auto max-w-[1240px]">
        <Reveal><SectionHead eyebrow="Démarche" title="Comment ça se passe" /></Reveal>
        <ol className="relative mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <span aria-hidden="true" className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-line to-transparent lg:block" />
          {steps.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 110} className={`relative rounded-2xl border bg-s1 p-6 ${i === steps.length - 1 ? 'border-acc' : 'border-line'}`}>
              <span className="grid size-7 place-items-center rounded-full bg-acc text-sm font-bold text-acc-ink">{i + 1}</span>
              <h3 className="mt-4 text-xl font-bold">{t}</h3>
              <p className="mt-2 text-[15px] text-mute">{d}</p>
            </Reveal>
          ))}
        </ol>
        <p className="mt-10 text-center text-mute"><b className="text-ink">Tarifs :</b> des frais de mise en service, puis un abonnement mensuel. Les montants sont en cours de définition.</p>
      </div>
    </section>
  )
}

const faqs: { group: string; items: [string, string][] }[] = [
  {
    group: 'Pour commencer',
    items: [
      ['J’utilise déjà un ERP. Dois-je en changer ?', 'Pas forcément. Le premier ERP pris en charge est Axelor. Odoo Community est à l’étude, et d’autres ERP libres disposant d’une API pourront suivre si des entreprises le demandent.'],
      ['Combien ça coûte ?', 'Des frais de mise en service, puis un abonnement mensuel qui couvre l’hébergement, l’entretien et l’assistant. Les montants ne sont pas encore fixés.'],
      ['Mes données dans des cahiers peuvent-elles être reprises ?', 'Oui. Elles sont d’abord recopiées dans un fichier que nous vérifions avec vous, puis chargées dans l’ERP par des scripts.'],
    ],
  },
  {
    group: 'Assistant et données',
    items: [
      ['L’assistant peut-il se tromper ?', 'Oui, comme tout assistant. C’est pour cela que chaque écriture, une vente ou un devis par exemple, vous est montrée et attend votre confirmation, et que l’assistant n’agit qu’avec les droits de l’utilisateur connecté.'],
      ['Que se passe-t-il quand la connexion ou l’assistant tombe ?', 'Les écrans habituels de l’ERP restent utilisables quand l’assistant ne répond pas. Un fonctionnement sans connexion Internet n’est pas prévu à ce stade.'],
      ['Où sont hébergées mes données ?', 'Le choix de l’hébergement et du modèle de langage est à l’étude au regard de la loi camerounaise sur la protection des données personnelles. Il sera fixé avant tout déploiement.'],
    ],
  },
]

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-t border-line">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-lg font-semibold"
      >
        {q}
        <span aria-hidden="true" className={`text-2xl leading-none text-acc transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>+</span>
      </button>
      <div className={`grid transition-[grid-template-rows] duration-300 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="min-h-0 overflow-hidden">
          <p className="pb-5 text-mute">{a}</p>
        </div>
      </div>
    </div>
  )
}

export function Faq() {
  return (
    <section id="questions" className="px-[max(5vw,16px)] pb-20 md:pb-28">
      <div className="mx-auto max-w-[1240px]">
        <Reveal><SectionHead eyebrow="Questions" title="Les questions qu’on nous pose" /></Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {faqs.map((g, i) => (
            <Reveal key={g.group} delay={i * 100}>
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-[.14em] text-mute">{g.group}</h3>
              <div className="border-b border-line">
                {g.items.map(([q, a]) => <FaqItem key={q} q={q} a={a} />)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FinalCta() {
  return (
    <section id="contact" className="relative overflow-hidden bg-acc px-[max(5vw,16px)] py-20 text-center text-acc-ink md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 size-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/10" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/10" />
      <Reveal className="relative mx-auto max-w-3xl">
        <h2 className="text-[clamp(30px,4.4vw,54px)] font-bold leading-[1.04] tracking-tight">Le projet est en conception. Parlons de votre entreprise.</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg">Nous cherchons des entreprises et des prestataires prêts à nous dire si cette approche répond à leurs besoins.</p>
        {/* À remplacer par une adresse e-mail ou un numéro WhatsApp avant diffusion. */}
        <span className="mt-8 inline-block rounded-xl border-2 border-dashed border-acc-ink px-5 py-3 font-semibold">
          Coordonnées de contact : à compléter avant diffusion
        </span>
      </Reveal>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="px-[max(5vw,16px)] py-10">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 text-sm text-mute">
        <div className="flex items-center gap-3"><Logo className="text-base text-ink" /><span>nom provisoire · projet en conception · 2026</span></div>
        <span>Aucune donnée n’est collectée sur cette page.</span>
      </div>
    </footer>
  )
}
