import type { ReactNode } from 'react'
import { SectionHead } from './ui'
import { Reveal } from './Reveal'

function Numbered({ n, title, text, children, flip = false }: { n: string; title: string; text: string; children: ReactNode; flip?: boolean }) {
  return (
    <div className="grid items-center gap-8 border-t border-black/10 py-14 md:grid-cols-2 md:gap-16">
      <Reveal className={flip ? 'md:order-2' : ''}>
        <span className="font-mono text-sm font-semibold text-acc">{n}</span>
        <h3 className="mt-3 text-[clamp(24px,2.6vw,32px)] font-bold leading-tight tracking-tight">{title}</h3>
        <p className="mt-4 max-w-xl text-lg text-[#55554f]">{text}</p>
      </Reveal>
      <Reveal delay={120} className={flip ? 'md:order-1' : ''}>{children}</Reveal>
    </div>
  )
}

function Box({ children, sub, ok = false }: { children: ReactNode; sub?: string; ok?: boolean }) {
  return (
    <span className={`rounded-xl border px-3 py-2 text-[15px] ${ok ? 'border-acc bg-[#fff1ec]' : 'border-[#cfcdc6] bg-[#f7f6f2]'}`}>
      {children}
      {sub && <small className="block text-xs text-[#66665f]">{sub}</small>}
    </span>
  )
}

function Layer({ k, children }: { k: string; children: ReactNode }) {
  return (
    <div className="grid items-center gap-3 rounded-2xl bg-white p-5 sm:grid-cols-[140px_1fr]">
      <span className="font-bold">{k}</span>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  )
}

const Arrow = () => <span aria-hidden="true" className="mx-auto block h-5 w-0.5 bg-[#b9b7af]" />

export function Architecture() {
  return (
    <section id="erp" className="bg-paper px-[max(5vw,16px)] py-20 text-[#151515] md:py-28">
      <div className="mx-auto max-w-[1240px]">
        <Reveal>
          <SectionHead
            light
            eyebrow="Architecture"
            title="Un seul assistant, plusieurs ERP"
            text="L’assistant parle à une couche d’outils commune. Chaque ERP a son adaptateur. Ajouter un ERP ne change rien pour vos équipes."
          />
        </Reveal>

        <div className="mt-12">
          <Numbered n="01" title="Une phrase au lieu de cinq écrans" text="Dans un ERP, enregistrer une vente demande de connaître les menus et l’ordre des champs. Avec l’assistant, le vendeur dit ce qu’il veut, vérifie la carte et confirme.">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-5">
                <p className="text-sm font-semibold text-[#66665f]">Dans les écrans de l’ERP</p>
                <ol className="mt-3 grid gap-2 text-[15px]">
                  {['Menu Ventes', 'Nouvelle commande', 'Choisir le client', 'Ajouter les lignes', 'Valider et encaisser'].map((s, i) => (
                    <li key={s} className="flex gap-2"><span className="tabular-nums text-[#9a9890]">{i + 1}.</span>{s}</li>
                  ))}
                </ol>
              </div>
              <div className="rounded-2xl border-2 border-acc bg-white p-5">
                <p className="text-sm font-semibold text-acc">Avec l’assistant</p>
                <p className="mt-3 rounded-xl bg-[#f2f1ec] px-3 py-2 text-[15px]">« Vends-en 3, payé par MoMo. »</p>
                <p className="mt-3 text-[15px]">Une carte récapitule la vente, le vendeur appuie sur <b>Confirmer</b>.</p>
              </div>
            </div>
            <p className="mt-3 text-xs text-[#66665f]">Illustration du principe, pas une mesure.</p>
          </Numbered>

          <Numbered flip n="02" title="Une couche d’outils commune" text="Rechercher un article, enregistrer une vente, créer un devis : ces gestes sont décrits une fois. Un adaptateur les traduit pour chaque ERP.">
            <div className="grid gap-2">
              <Layer k="Vos équipes">
                <Box>Conversation</Box><Box>Cartes et boutons</Box><Box sub="envisagé">WhatsApp</Box>
              </Layer>
              <Arrow />
              <Layer k="Outils communs">
                <Box>Rechercher un article</Box><Box>Enregistrer une vente</Box><Box>Créer un devis</Box><Box>Suivre le stock</Box><Box>Mettre en service une société</Box>
              </Layer>
              <Arrow />
              <Layer k="Adaptateurs ERP">
                <Box ok sub="pris en charge en premier">Axelor</Box><Box sub="à l’étude">Odoo Community</Box><Box sub="plus tard">Autres ERP avec API</Box>
              </Layer>
            </div>
          </Numbered>

          <Numbered n="03" title="Une configuration par scripts, réutilisable" text="Chaque mise en service suit les mêmes étapes, décrites dans des scripts. Une nouvelle entreprise du même secteur repart d’un modèle au lieu de repartir de zéro.">
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ['Vos données', 'Cahiers, fichiers Excel, liste des rôles'],
                ['Scripts', 'Société, droits, articles, stock initial'],
                ['ERP prêt', 'Vérifié avec vous, puis l’assistant branché'],
              ].map(([t, d], i) => (
                <div key={t} className={`rounded-2xl bg-white p-5 ${i === 2 ? 'border-2 border-acc' : ''}`}>
                  <span className="font-mono text-xs text-[#9a9890]">étape {i + 1}</span>
                  <p className="mt-1 font-bold">{t}</p>
                  <p className="mt-2 text-sm text-[#55554f]">{d}</p>
                </div>
              ))}
            </div>
          </Numbered>
        </div>
      </div>
    </section>
  )
}
