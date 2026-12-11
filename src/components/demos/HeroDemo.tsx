import { AnimatePresence, motion } from 'motion/react'
import type { ReactNode } from 'react'
import { AppWindow, Dots, Flip, Typed, ease, useTimeline } from '../primitives'

/*
  Séquence de la démonstration (en boucle) :
  0 attente · 1 le vendeur tape sa question · 2 l'assistant lit l'ERP (ligne surlignée)
  3 réponse avec la fiche · 4 le vendeur demande la vente · 5 l'assistant remplit l'écran de vente
  6 carte de confirmation, le curseur appuie sur Confirmer · 7 vente enregistrée, stock mis à jour · 8 pause
*/
const DURATIONS = [900, 2300, 1500, 2200, 2000, 2600, 2100, 3200, 1400]
const FINAL = 7

const ITEMS = [
  { name: 'Câble HDMI 2 m', ref: 'CAB-HDMI-2', qty: 46, min: 20, price: '3 500' },
  { name: 'Rallonge 5 m', ref: 'RAL-5M', qty: 14, min: 15, price: '4 000' },
  { name: 'Ampoule LED 9 W', ref: 'AMP-LED-9', qty: 120, min: 40, price: '1 200' },
  { name: 'Multiprise 4 prises', ref: 'MUL-4P', qty: 32, min: 10, price: '5 500' },
]

const Q1 = 'Il reste combien de câbles HDMI 2 m ?'
const Q2 = 'Vends-en 3, payé par MoMo.'

export function HeroDemo() {
  const { ref, step } = useTimeline(DURATIONS, { finalStep: FINAL })
  const showSale = step === 5 || step === 6
  const sold = step >= 7

  return (
    <div ref={ref} className="relative">
      <AppWindow
        title={<>erp.entreprise.cm <span className="text-faint">/</span> {showSale ? 'Ventes / Nouvelle vente' : 'Stock / Articles'}</>}
        right={<span className="hidden items-center gap-1.5 font-mono text-[10px] text-mute sm:flex"><span className="size-1.5 rounded-full bg-sage" />Axelor</span>}
      >
        <div className="grid min-h-[430px] grid-cols-1 md:grid-cols-[150px_1fr_300px]">
          {/* Barre latérale de l'ERP */}
          <aside className="hidden border-r border-edge p-3 md:block" aria-hidden="true">
            {['Tableau de bord', 'Ventes', 'Stock', 'Achats', 'Clients', 'Comptabilité'].map((m) => {
              const active = showSale ? m === 'Ventes' : m === 'Stock'
              return (
                <div key={m} className={`relative mb-0.5 rounded-md px-2.5 py-1.5 text-[12px] transition-colors duration-500 ${active ? 'text-ink' : 'text-mute'}`}>
                  {active && <motion.span layoutId="erp-nav" className="absolute inset-0 rounded-md bg-white/[.06]" transition={{ duration: 0.5, ease }} />}
                  <span className="relative">{m}</span>
                </div>
              )
            })}
          </aside>

          {/* Écran de l'ERP */}
          <div className="relative hidden overflow-hidden p-4 sm:block" aria-hidden="true">
            <AnimatePresence mode="wait">
              {!showSale ? (
                <motion.div key="table" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.4, ease }}>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[13px] font-medium">Articles</span>
                    <span className="rounded-md bg-white/[.04] px-2 py-1 font-mono text-[10px] text-mute">4 lignes</span>
                  </div>
                  <div className="overflow-hidden rounded-lg ring-1 ring-edge">
                    <div className="grid grid-cols-[1.6fr_.8fr_.6fr] bg-white/[.025] px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-faint">
                      <span>Article</span><span>Prix</span><span className="text-right">Stock</span>
                    </div>
                    {ITEMS.map((it, i) => {
                      const scanning = i === 0 && (step === 2 || step === 3)
                      const updated = i === 0 && sold
                      return (
                        <div key={it.ref} className="relative grid grid-cols-[1.6fr_.8fr_.6fr] items-center border-t border-edge px-3 py-2.5 text-[12px]">
                          <AnimatePresence>
                            {(scanning || updated) && (
                              <motion.span
                                className={`absolute inset-0 ${updated ? 'bg-sage/[.09]' : 'bg-white/[.05]'}`}
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
                              />
                            )}
                          </AnimatePresence>
                          {scanning && step === 2 && (
                            <motion.span className="absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/10 to-transparent" initial={{ left: '-10%' }} animate={{ left: '100%' }} transition={{ duration: 1.1, ease: 'easeInOut' }} />
                          )}
                          <span className="relative">
                            <span className="block text-ink">{it.name}</span>
                            <span className="font-mono text-[10px] text-faint">{it.ref}</span>
                          </span>
                          <span className="relative text-soft">{it.price}</span>
                          <span className={`relative text-right font-mono ${it.qty < it.min ? 'text-[#d6a77a]' : 'text-ink'}`}>
                            {i === 0 ? <Flip value={sold ? 43 : 46} className={updated ? 'text-sage' : ''} /> : it.qty}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                  <AnimatePresence>
                    {sold && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease, delay: 0.2 }}
                        className="mt-4 flex items-center gap-2 rounded-lg bg-sage/10 px-3 py-2 text-[12px] text-sage ring-1 ring-sage/20"
                      >
                        <svg width="14" height="14" viewBox="0 0 14 14"><path d="M3 7.5 6 10l5-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        Vente enregistrée dans l’ERP · stock mis à jour
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <motion.div key="form" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.4, ease }}>
                  <div className="mb-3 text-[13px] font-medium">Nouvelle vente</div>
                  <div className="grid gap-2.5">
                    {[
                      ['Client', 'Vente comptoir'],
                      ['Article', 'Câble HDMI 2 m'],
                      ['Quantité', '3'],
                      ['Prix unitaire', '3 500 FCFA'],
                      ['Paiement', 'Mobile Money'],
                    ].map(([k, v], i) => (
                      <div key={k} className="grid grid-cols-[100px_1fr] items-center gap-3">
                        <span className="text-[11px] text-mute">{k}</span>
                        <div className="relative h-8 overflow-hidden rounded-md bg-white/[.03] px-2.5 text-[12px] leading-8 ring-1 ring-edge">
                          <motion.span
                            className="absolute inset-0 rounded-md ring-1 ring-sage/50"
                            initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0] }} transition={{ duration: 0.9, delay: 0.25 + i * 0.35 }}
                          />
                          <motion.span initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, delay: 0.35 + i * 0.35, ease }}>
                            {v}
                          </motion.span>
                        </div>
                      </div>
                    ))}
                    <div className="mt-1 grid grid-cols-[100px_1fr] items-center gap-3">
                      <span className="text-[11px] text-mute">Total</span>
                      <motion.span className="font-mono text-[13px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1 }}>10 500 FCFA</motion.span>
                    </div>
                  </div>
                  <motion.p className="mt-4 font-mono text-[10px] text-faint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                    Rempli par l’assistant, avec les droits du vendeur
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Assistant */}
          <div className="flex flex-col border-edge bg-bg/40 md:border-l">
            <div className="flex items-center gap-2 border-b border-edge px-4 py-2.5">
              <span className="grid size-5 place-items-center rounded-md bg-ink">
                <svg width="10" height="10" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 11h5V5h5" fill="none" stroke="#0b0b0a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <span className="text-[12px] font-medium">Assistant</span>
              <span className="ml-auto font-mono text-[10px] text-mute">vendeur</span>
            </div>

            <div className="flex flex-1 flex-col justify-end gap-2.5 p-3.5 text-[12.5px]" role="img" aria-label="Démonstration : le vendeur demande le stock d'un article, puis fait enregistrer une vente que l'assistant remplit dans l'ERP et fait confirmer.">
              <AnimatePresence initial={false}>
                {step >= 2 && <Msg key="q1" me>{Q1}</Msg>}
                {step === 2 && <Msg key="t1"><span className="flex items-center gap-2 text-mute"><Dots /> Je regarde le stock…</span></Msg>}
                {step >= 3 && (
                  <Msg key="a1">
                    <p>Il en reste <b className="font-medium text-ink"><Flip value={sold ? 43 : 46} /></b>, au-dessus du minimum de 20.</p>
                    <div className="mt-2 grid grid-cols-2 gap-1.5">
                      <Chip>Enregistrer une vente</Chip><Chip>Mouvements</Chip>
                    </div>
                  </Msg>
                )}
                {step >= 5 && <Msg key="q2" me>{Q2}</Msg>}
                {step === 5 && <Msg key="t2"><span className="flex items-center gap-2 text-mute"><Dots /> Je prépare la vente dans l’ERP…</span></Msg>}
                {step >= 6 && (
                  <Msg key="a2">
                    <p className="text-soft">Vente à confirmer</p>
                    <div className="mt-1.5 rounded-lg bg-white/[.03] p-2.5 ring-1 ring-edge">
                      <Line k="3 × Câble HDMI 2 m" v="10 500 FCFA" />
                      <Line k="Paiement" v="Mobile Money" />
                    </div>
                    <div className="relative mt-2 grid grid-cols-2 gap-1.5">
                      <motion.span
                        className={`rounded-md py-1.5 text-center text-[11.5px] font-medium ${sold ? 'bg-sage/15 text-sage' : 'bg-ink text-bg'}`}
                        animate={step === 6 ? { scale: [1, 1, 0.94, 1] } : {}}
                        transition={{ duration: 1.8, times: [0, 0.7, 0.8, 1] }}
                      >
                        {sold ? 'Confirmée' : 'Confirmer'}
                      </motion.span>
                      <Chip>Modifier</Chip>
                      {step === 6 && <Cursor />}
                    </div>
                  </Msg>
                )}
              </AnimatePresence>
            </div>

            <div className="border-t border-edge p-3">
              <div className="flex h-9 items-center rounded-lg bg-white/[.03] px-3 text-[12px] ring-1 ring-edge">
                {step === 1 ? <Typed text={Q1} active /> : step === 4 ? <Typed text={Q2} active /> : <span className="text-faint">Posez une question…</span>}
              </div>
            </div>
          </div>
        </div>
      </AppWindow>
    </div>
  )
}

function Msg({ children, me = false }: { children: ReactNode; me?: boolean }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={{ duration: 0.45, ease }}
      className={me ? 'ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-white/[.07] px-3 py-2' : 'max-w-[96%] text-soft'}
    >
      {children}
    </motion.div>
  )
}

function Chip({ children }: { children: ReactNode }) {
  return <span className="rounded-md py-1.5 text-center text-[11.5px] text-soft ring-1 ring-edge">{children}</span>
}

function Line({ k, v }: { k: string; v: string }) {
  return <div className="flex justify-between gap-2 py-0.5 text-[11.5px]"><span className="text-mute">{k}</span><span className="text-ink">{v}</span></div>
}

function Cursor() {
  return (
    <motion.svg
      width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"
      className="pointer-events-none absolute drop-shadow-[0_2px_6px_rgba(0,0,0,.6)]"
      initial={{ left: '120%', top: '160%', opacity: 0 }}
      animate={{ left: '22%', top: '35%', opacity: 1 }}
      transition={{ duration: 1.1, ease }}
    >
      <path d="M3 2l11 6.5-5 1.2L6.8 15z" fill="#efede8" stroke="#0b0b0a" strokeWidth="1" strokeLinejoin="round" />
    </motion.svg>
  )
}
