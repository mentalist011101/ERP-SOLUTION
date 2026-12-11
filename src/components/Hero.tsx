import type { ReactNode } from 'react'
import { Button, Fict, Panel, Row } from './ui'
import { Reveal } from './Reveal'

const orbitInner = ['Stock', 'Ventes', 'Achats', 'Devis']
const orbitOuter = ['Cahiers', 'Excel', 'Mobile Money', 'Comptabilité', 'Clients', 'Fournisseurs']

function Orbit({ items, radius, className }: { items: string[]; radius: number; className: string }) {
  return (
    <div className={`absolute inset-0 motion-safe-only ${className}`} aria-hidden="true">
      {items.map((label, i) => {
        const angle = (360 / items.length) * i
        return (
          <span
            key={label}
            className="absolute left-1/2 top-1/2"
            style={{ transform: `rotate(${angle}deg) translateY(-${radius}px) rotate(-${angle}deg)` }}
          >
            <span className="block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-line bg-s1 px-3 py-1.5 text-xs font-medium text-ink shadow-lg">
              {label}
            </span>
          </span>
        )
      })}
    </div>
  )
}

export function Hero() {
  return (
    <header id="top" className="relative overflow-hidden px-[max(5vw,16px)] pb-16 pt-14 md:pt-24">
      {/* Anneaux décoratifs */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[-280px] size-[900px] -translate-x-1/2 rounded-full border border-line/60" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[-180px] size-[700px] -translate-x-1/2 rounded-full border border-line/50" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[-60px] h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-acc/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1240px]">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-s1/70 px-3 py-1 text-sm text-mute">
            <span className="size-1.5 rounded-full bg-acc motion-safe:animate-pulse-dot" />
            Projet en conception · PME camerounaises
          </span>
          <h1 className="mt-6 text-[clamp(40px,6.4vw,76px)] font-bold leading-[1.02] tracking-tight">
            Un vrai ERP,<br className="hidden sm:block" /> <span className="text-acc">sans s’y perdre.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-[clamp(17px,1.6vw,20px)] text-mute">
            Nous mettons en service un ERP libre à partir de vos cahiers et fichiers Excel, nous l’hébergeons et l’entretenons.
            Votre équipe l’utilise en posant ses questions à un assistant, et chacun ne voit que ce qu’il a le droit de voir.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="#contact">Parler de votre entreprise</Button>
            <Button href="#fonctionnement" variant="ghost">Voir comment ça marche</Button>
          </div>
        </Reveal>

        <div className="mt-16 grid items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
          {/* Graphique en orbite */}
          <Reveal delay={100} className="relative mx-auto hidden aspect-square w-full max-w-[460px] sm:block">
            <div className="absolute inset-[18%] rounded-full border border-dashed border-line" />
            <div className="absolute inset-0 rounded-full border border-line/70" />
            <Orbit items={orbitInner} radius={150} className="animate-spin-slow" />
            <Orbit items={orbitOuter} radius={228} className="animate-spin-slower-rev" />
            <div className="absolute inset-[34%] grid place-items-center rounded-full border border-acc/40 bg-s1 shadow-[0_0_80px_-10px_rgba(255,106,61,.5)]">
              <div className="text-center">
                <div className="text-lg font-bold">Relais</div>
                <div className="text-xs text-mute">ERP + assistant</div>
              </div>
            </div>
          </Reveal>

          {/* Conversation d'exemple */}
          <Reveal delay={200}>
            <Panel title="Assistant · connecté en tant que vendeur">
              <div role="img" aria-label="Exemple de conversation avec l'assistant : consultation de stock puis vente confirmée">
                <Bubble me>Il reste combien de câbles HDMI 2 m ?</Bubble>
                <Bubble>Voici l’article.</Bubble>
                <div className="my-2 rounded-2xl bg-s2 p-4 text-[15px]">
                  <Row k="Article" v="Câble HDMI 2 m" />
                  <Row k="En stock" v="46" />
                  <Row k="Stock minimum" v="20" />
                  <Row k="Prix de vente" v="3 500 FCFA" />
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Pill>Enregistrer une vente</Pill>
                    <Pill>Voir les mouvements</Pill>
                  </div>
                </div>
                <Bubble me>Vends-en 3, payé par MoMo.</Bubble>
                <div className="mt-2 rounded-2xl bg-s2 p-4 text-[15px]">
                  <Row k="Vente à confirmer" v="3 × 3 500 FCFA" />
                  <Row k="Total" v="10 500 FCFA" />
                  <Row k="Paiement" v="Mobile Money" />
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Pill on>Confirmer</Pill>
                    <Pill>Modifier</Pill>
                  </div>
                </div>
              </div>
              <Fict>Exemple fictif : articles, quantités et prix inventés pour l’illustration.</Fict>
            </Panel>
          </Reveal>
        </div>
      </div>
    </header>
  )
}

export function Bubble({ children, me = false }: { children: ReactNode; me?: boolean }) {
  return (
    <div
      className={`mb-2.5 max-w-[88%] rounded-2xl px-4 py-2.5 text-[15px] ${me ? 'ml-auto rounded-br-md bg-s2' : 'rounded-bl-md border border-line'}`}
    >
      {children}
    </div>
  )
}

export function Pill({ children, on = false }: { children: ReactNode; on?: boolean }) {
  return (
    <span className={`rounded-xl border px-3 py-1.5 text-sm ${on ? 'border-acc bg-acc font-semibold text-acc-ink' : 'border-line bg-s1'}`}>
      {children}
    </span>
  )
}
