import { useEffect, useState, type ReactNode } from 'react'
import { Fict, Panel, Row, SectionHead, Button } from './ui'
import { Reveal, useInView } from './Reveal'

function Feature({ title, text, bullets, visual, flip = false }: {
  title: string
  text: string
  bullets: string[]
  visual: ReactNode
  flip?: boolean
}) {
  return (
    <div className="grid items-center gap-10 border-t border-line py-14 first:border-t-0 md:grid-cols-2 md:gap-16 md:py-20">
      <Reveal className={flip ? 'md:order-2' : ''}>
        <h3 className="text-[clamp(24px,2.6vw,32px)] font-bold leading-tight tracking-tight">{title}</h3>
        <p className="mt-4 max-w-xl text-lg text-mute">{text}</p>
        <ul className="mt-6 grid gap-3">
          {bullets.map((b) => (
            <li key={b} className="relative pl-6 before:absolute before:left-0 before:top-[.7em] before:h-0.5 before:w-3 before:bg-acc">{b}</li>
          ))}
        </ul>
      </Reveal>
      <Reveal delay={120} className={flip ? 'md:order-1' : ''}>{visual}</Reveal>
    </div>
  )
}

const setupSteps: [string, 'fait' | 'en cours' | 'à venir'][] = [
  ['Société, devises et exercice', 'fait'],
  ['Utilisateurs et droits par rôle', 'fait'],
  ['Articles et stock initial depuis Excel', 'en cours'],
  ['Clients, fournisseurs, comptabilité', 'à venir'],
  ['Contrôle avec vous', 'à venir'],
]

function SetupVisual() {
  const { ref, inView } = useInView<HTMLDivElement>()
  const [shown, setShown] = useState(0)

  useEffect(() => {
    if (!inView) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { setShown(setupSteps.length); return }
    const id = window.setInterval(() => {
      setShown((n) => {
        if (n >= setupSteps.length) { window.clearInterval(id); return n }
        return n + 1
      })
    }, 260)
    return () => window.clearInterval(id)
  }, [inView])

  return (
    <div ref={ref}>
      <Panel title="Mise en service par scripts">
        <ul className="grid gap-2">
          {setupSteps.map(([label, state], i) => (
            <li
              key={label}
              className={`flex justify-between gap-3 rounded-xl bg-s2 px-4 py-3 text-[15px] transition duration-500 ${i < shown ? 'translate-x-0 opacity-100' : 'translate-x-3 opacity-0'}`}
            >
              <span>{label}</span>
              <span className={state === 'à venir' ? 'text-mute' : 'text-acc'}>
                {state === 'en cours' && <span className="mr-1.5 inline-block size-1.5 rounded-full bg-acc align-middle motion-safe:animate-pulse-dot" />}
                {state}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center justify-between text-sm text-mute">
          <span>Avancement</span>
          <span className="tabular-nums text-ink">{Math.min(shown, 2)} / 5 étapes faites</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-acc transition-[width] duration-[1600ms] ease-out" style={{ width: inView ? '50%' : '0%' }} />
        </div>
        <Fict>Exemple d’avancement, à titre d’illustration.</Fict>
      </Panel>
    </div>
  )
}

function RolesVisual() {
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-line bg-s1 p-5 text-[15px]">
          <h4 className="mb-3 font-semibold">Vu par un vendeur</h4>
          <Row k="Stock" v="46" />
          <Row k="Prix de vente" v="3 500 FCFA" />
          <Row k="Prix d’achat" v="masqué" hidden />
          <Row k="Marge" v="masquée" hidden />
        </div>
        <div className="rounded-2xl border border-acc/50 bg-s1 p-5 text-[15px]">
          <h4 className="mb-3 font-semibold">Vu par le gérant</h4>
          <Row k="Stock" v="46" />
          <Row k="Prix de vente" v="3 500 FCFA" />
          <Row k="Prix d’achat" v="2 100 FCFA" />
          <Row k="Marge" v="40 %" />
        </div>
      </div>
      <Fict>Exemple fictif.</Fict>
    </div>
  )
}

const feed = [
  ['Vendeur', 'Vente de 3 câbles HDMI, payée par Mobile Money', 'confirmée'],
  ['Magasinier', 'Réception de 24 rallonges, fournisseur habituel', 'confirmée'],
  ['Gérant', 'Quels articles sont sous le stock minimum ?', 'réponse'],
  ['Vendeur', 'Devis pour 10 ampoules LED', 'en attente'],
  ['Comptable', 'Total des ventes de la semaine par mode de paiement', 'réponse'],
  ['Gérant', 'Ajout d’un nouvel utilisateur avec le rôle vendeur', 'à confirmer'],
]

function FeedVisual() {
  return (
    <Panel title="Activité de l’assistant">
      <div className="fade-y h-[300px] overflow-hidden">
        <ul className="grid animate-ticker gap-2 motion-safe-only">
          {[...feed, ...feed].map(([who, what, state], i) => (
            <li key={i} aria-hidden={i >= feed.length} className="rounded-xl bg-s2 px-4 py-3">
              <div className="flex items-center justify-between gap-3 text-xs text-mute">
                <span className="font-semibold uppercase tracking-wider">{who}</span>
                <span className={state === 'confirmée' || state === 'réponse' ? 'text-acc' : ''}>{state}</span>
              </div>
              <p className="mt-1 text-[15px]">{what}</p>
            </li>
          ))}
        </ul>
      </div>
      <Fict>Exemples fictifs de demandes courantes.</Fict>
    </Panel>
  )
}

function UpkeepVisual() {
  const items = [
    ['Sauvegarde quotidienne', 'active', true],
    ['Mise à jour de l’ERP', 'testée avant', false],
    ['Assistant', 'en ligne', true],
    ['Support', 'disponible', true],
  ] as const
  return (
    <Panel title="Entretien">
      <ul className="grid gap-2">
        {items.map(([label, state, ok]) => (
          <li key={label} className="flex justify-between gap-3 rounded-xl bg-s2 px-4 py-3 text-[15px]">
            <span>{label}</span>
            <span className={`flex items-center gap-2 ${ok ? 'text-acc' : 'text-mute'}`}>
              {ok && <span className="size-2 rounded-full bg-acc motion-safe:animate-pulse-dot" />}
              {state}
            </span>
          </li>
        ))}
      </ul>
      <Fict>Illustration du service prévu.</Fict>
    </Panel>
  )
}

export function Features() {
  return (
    <section id="fonctionnement" className="px-[max(5vw,16px)] py-20 md:py-28">
      <div className="mx-auto max-w-[1240px]">
        <Reveal>
          <SectionHead
            eyebrow="Fonctionnement"
            title="Du cahier à l’ERP, puis un assistant pour toute l’équipe"
            text="Les ERP libres savent gérer le stock, les ventes, les achats et la comptabilité. Ce qui bloque, c’est leur mise en service et leurs écrans. Nous nous occupons des deux."
          />
        </Reveal>
        <div className="mt-10">
          <Feature
            title="Mise en service à partir de ce que vous avez déjà"
            text="Vos articles, votre stock et vos ventes sont repris depuis vos cahiers ou un fichier Excel. Des scripts configurent la société, les utilisateurs et leurs droits, au lieu de semaines de réglages à la main."
            bullets={['Objectif : quelques jours, pas quelques mois.', 'Les mêmes modèles servent d’une entreprise à l’autre dans un même secteur.']}
            visual={<SetupVisual />}
          />
          <Feature
            flip
            title="Chacun voit ce qu’il a le droit de voir"
            text="L’assistant se connecte avec le compte de chaque utilisateur. C’est l’ERP qui applique les droits, et les prix d’achat et les marges restent réservés à ceux qui y ont accès."
            bullets={['Rien n’est écrit sans être montré et confirmé.', 'Des cartes et des boutons pour les gestes courants, des phrases pour les questions.']}
            visual={<RolesVisual />}
          />
          <Feature
            title="Des questions en français, des réponses tirées de l’ERP"
            text="Plus besoin de connaître les menus. Le vendeur demande ce qui reste, le gérant ce qui manque, le comptable ce qui a été encaissé. L’assistant va chercher la réponse dans l’ERP."
            bullets={['Les écritures passent toujours par une confirmation.', 'Les écrans habituels de l’ERP restent disponibles.']}
            visual={<FeedVisual />}
          />
          <Feature
            flip
            title="Hébergé et entretenu pour vous"
            text="La licence d’un ERP libre est gratuite, mais il faut un serveur, des sauvegardes et des mises à jour. Nous les prenons en charge, sur un serveur en centre de données plutôt que dans la boutique."
            bullets={['Sauvegardes et mises à jour suivies.', 'Un interlocuteur quand quelque chose bloque.', 'Les écrans de l’ERP restent utilisables si l’assistant ne répond pas.']}
            visual={<UpkeepVisual />}
          />
        </div>
      </div>
    </section>
  )
}

export function MidCta() {
  return (
    <section className="px-[max(5vw,16px)]">
      <Reveal className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[28px] border border-line bg-s1 px-6 py-16 text-center md:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-acc/15 blur-[100px]" />
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 size-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line/70" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-[clamp(28px,3.6vw,44px)] font-bold leading-tight tracking-tight">Votre équipe pose la question. L’ERP fait le reste.</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-mute">Nous cherchons des entreprises prêtes à nous dire si cette approche répond à leurs besoins.</p>
          <div className="mt-8 flex justify-center"><Button href="#contact">Parler de votre entreprise</Button></div>
        </div>
      </Reveal>
    </section>
  )
}
