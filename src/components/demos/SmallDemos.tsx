import { AnimatePresence, motion } from 'motion/react'
import type { ReactNode } from 'react'
import { AppWindow, Dots, ease, useTimeline } from '../primitives'

/* ---------- Questions en français, réponses tirées de l'ERP ---------- */

type Ask = { who: string; q: string; a: ReactNode }

const ASKS: Ask[] = [
  {
    who: 'Gérant',
    q: 'Quels articles sont sous le stock minimum ?',
    a: (
      <div className="grid gap-1">
        {[['Rallonge 5 m', '14 / 15'], ['Douille E27', '6 / 25'], ['Câble USB-C 1 m', '9 / 30']].map(([n, v]) => (
          <div key={n} className="flex justify-between rounded-md bg-white/[.03] px-2.5 py-1.5 ring-1 ring-edge">
            <span>{n}</span><span className="font-mono text-[#d6a77a]">{v}</span>
          </div>
        ))}
        <p className="mt-1 text-mute">Je prépare une commande fournisseur ?</p>
      </div>
    ),
  },
  {
    who: 'Comptable',
    q: 'Encaissements de la semaine, par mode de paiement ?',
    a: (
      <div className="grid gap-2">
        {[['Espèces', 62], ['Mobile Money', 81], ['Virement', 24]].map(([n, w], i) => (
          <div key={n as string} className="grid grid-cols-[90px_1fr] items-center gap-2">
            <span className="text-mute">{n}</span>
            <span className="h-1.5 overflow-hidden rounded-full bg-white/[.05]">
              <motion.span className="block h-full rounded-full bg-soft/70" initial={{ width: 0 }} animate={{ width: `${w}%` }} transition={{ duration: 0.9, delay: 0.15 * i, ease }} />
            </span>
          </div>
        ))}
        <p className="text-mute">Détail par jour disponible.</p>
      </div>
    ),
  },
  {
    who: 'Magasinier',
    q: 'Note la réception de 24 rallonges 5 m.',
    a: (
      <div className="rounded-lg bg-white/[.03] p-2.5 ring-1 ring-edge">
        <div className="flex justify-between"><span className="text-mute">Entrée en stock</span><span>24 × Rallonge 5 m</span></div>
        <div className="mt-2 grid grid-cols-2 gap-1.5 text-center">
          <span className="rounded-md bg-ink py-1 font-medium text-bg">Confirmer</span>
          <span className="rounded-md py-1 ring-1 ring-edge">Modifier</span>
        </div>
      </div>
    ),
  },
]

const ASK_D = [600, 1300, 3400]
const ASK_DURATIONS = ASKS.flatMap(() => ASK_D)

export function AskDemo() {
  const { ref, step } = useTimeline(ASK_DURATIONS, { finalStep: 2 })
  const idx = Math.floor(step / ASK_D.length)
  const phase = step % ASK_D.length
  const ask = ASKS[idx]

  return (
    <div ref={ref}>
      <AppWindow title="assistant · questions de l’équipe" right={<span className="font-mono text-[10px] text-mute">{ask.who.toLowerCase()}</span>}>
        <div className="flex min-h-[340px] flex-col justify-end gap-3 p-5 text-[13px]">
          <AnimatePresence mode="wait">
            <motion.div key={idx} className="grid gap-3" exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }} transition={{ duration: 0.35 }}>
              <motion.div
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease }}
                className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-white/[.07] px-3.5 py-2"
              >
                <span className="mb-0.5 block font-mono text-[10px] uppercase tracking-wider text-mute">{ask.who}</span>
                {ask.q}
              </motion.div>
              {phase === 1 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-mute">
                  <Dots /> Lecture dans l’ERP…
                </motion.div>
              )}
              {phase === 2 && (
                <motion.div initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.5, ease }} className="max-w-[92%] text-[12.5px] text-soft">
                  {ask.a}
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </AppWindow>
    </div>
  )
}

/* ---------- Les droits de l'ERP s'appliquent à l'assistant ---------- */

const ROLE_D = [2800, 2800]

export function RolesDemo() {
  const { ref, step } = useTimeline(ROLE_D, { finalStep: 1 })
  const manager = step === 1
  const rows: [string, string, boolean][] = [
    ['Stock', '46', false],
    ['Prix de vente', '3 500 FCFA', false],
    ['Prix d’achat', '2 100 FCFA', true],
    ['Marge', '40 %', true],
    ['Fournisseur', 'Grossiste habituel', true],
  ]
  return (
    <div ref={ref}>
      <AppWindow
        title="fiche article · Câble HDMI 2 m"
        right={
          <div className="flex gap-1 rounded-full bg-white/[.03] p-0.5 ring-1 ring-edge">
            {['Vendeur', 'Gérant'].map((r, i) => (
              <span key={r} className="relative rounded-full px-2.5 py-0.5 font-mono text-[10px]">
                {(i === 1) === manager && <motion.span layoutId="role" className="absolute inset-0 rounded-full bg-white/10" transition={{ duration: 0.45, ease }} />}
                <span className={`relative ${(i === 1) === manager ? 'text-ink' : 'text-faint'}`}>{r}</span>
              </span>
            ))}
          </div>
        }
      >
        <div className="min-h-[340px] p-5">
          <p className="font-mono text-[11px] text-mute">Connecté en tant que {manager ? 'gérant' : 'vendeur'}</p>
          <div className="mt-4 grid gap-1.5">
            {rows.map(([k, v, restricted]) => {
              const hidden = restricted && !manager
              return (
                <div key={k} className="flex items-center justify-between rounded-lg bg-white/[.025] px-3.5 py-2.5 text-[13px] ring-1 ring-edge">
                  <span className="text-mute">{k}</span>
                  <span className="relative">
                    <motion.span
                      animate={{ filter: hidden ? 'blur(6px)' : 'blur(0px)', opacity: hidden ? 0.35 : 1 }}
                      transition={{ duration: 0.6, ease }}
                      className="inline-block"
                      aria-hidden={hidden}
                    >
                      {v}
                    </motion.span>
                    <AnimatePresence>
                      {hidden && (
                        <motion.span
                          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.35 }}
                          className="absolute inset-0 grid place-items-center"
                        >
                          <svg width="13" height="13" viewBox="0 0 14 14" aria-label="masqué"><rect x="3" y="6.5" width="8" height="5.5" rx="1.2" fill="none" stroke="#85827b" strokeWidth="1.2" /><path d="M5 6.5V5a2 2 0 0 1 4 0v1.5" fill="none" stroke="#85827b" strokeWidth="1.2" /></svg>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                </div>
              )
            })}
          </div>
          <p className="mt-4 text-[12px] text-mute">L’assistant ne voit que ce que l’ERP montre à cet utilisateur.</p>
        </div>
      </AppWindow>
    </div>
  )
}

/* ---------- Hébergement et entretien ---------- */

const CARE = [
  ['02:00', 'Sauvegarde quotidienne', 'faite'],
  ['02:14', 'Copie de la sauvegarde hors du serveur', 'faite'],
  ['03:00', 'Mise à jour de l’ERP testée sur une copie', 'validée'],
  ['03:40', 'Mise à jour appliquée', 'faite'],
  ['07:30', 'Assistant et écrans de l’ERP', 'en ligne'],
]
const CARE_D = [700, 700, 700, 700, 700, 3200]

export function CareDemo() {
  const { ref, step } = useTimeline(CARE_D, { finalStep: 5 })
  return (
    <div ref={ref}>
      <AppWindow title="journal d’entretien · cette nuit">
        <div className="min-h-[340px] p-5">
          <ol className="relative grid gap-4 pl-5">
            <span className="absolute bottom-2 left-[5px] top-2 w-px bg-white/10" aria-hidden="true" />
            <motion.span
              className="absolute left-[5px] top-2 w-px origin-top bg-sage"
              aria-hidden="true"
              animate={{ height: `${Math.min(step, CARE.length) / CARE.length * 92}%` }}
              transition={{ duration: 0.6, ease }}
            />
            {CARE.map(([h, t, s], i) => {
              const done = step > i
              return (
                <li key={t} className="relative grid grid-cols-[48px_1fr_auto] items-center gap-3 text-[13px]">
                  <motion.span
                    className="absolute -left-5 top-1/2 size-[11px] -translate-y-1/2 rounded-full ring-2 ring-raise"
                    animate={{ backgroundColor: done ? '#8fbf9f' : '#2a2a28' }}
                    transition={{ duration: 0.4 }}
                  />
                  <span className="font-mono text-[11px] text-faint">{h}</span>
                  <span className={done ? 'text-ink' : 'text-mute'}>{t}</span>
                  <motion.span animate={{ opacity: done ? 1 : 0 }} className="font-mono text-[11px] text-sage">{s}</motion.span>
                </li>
              )
            })}
          </ol>
          <p className="mt-6 rounded-lg bg-white/[.025] px-3.5 py-2.5 text-[12px] text-mute ring-1 ring-edge">
            Si l’assistant ne répond pas, les écrans habituels de l’ERP restent utilisables.
          </p>
        </div>
      </AppWindow>
    </div>
  )
}
