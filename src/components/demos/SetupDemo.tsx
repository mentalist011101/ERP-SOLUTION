import { AnimatePresence, motion } from 'motion/react'
import { AppWindow, ease, useTimeline } from '../primitives'

/*
  Le même script de mise en service, joué sur deux ERP :
  seule la cible change, le modèle d'entreprise reste le même.
*/
type Target = { id: string; label: string; note: string }
const TARGETS: Target[] = [
  { id: 'axelor', label: 'Axelor', note: 'pris en charge en premier' },
  { id: 'odoo', label: 'Odoo Community', note: 'adaptateur à l’étude' },
]

const LINES = [
  { t: 'Société, devise XAF, exercice', d: 'créés' },
  { t: 'Rôles : gérant, vendeur, magasinier, comptable', d: '4 rôles' },
  { t: 'Utilisateurs et droits', d: '6 comptes' },
  { t: 'Articles depuis stock.xlsx', d: '312 lignes', progress: true },
  { t: 'Stock initial et contrôle des écarts', d: '0 écart' },
]

// étapes : 0 commande · 1..5 lignes · 6 prêt · puis même chose sur la 2e cible
const PER_TARGET = [1200, 700, 700, 700, 1700, 800, 2200]
const DURATIONS = [...PER_TARGET, ...PER_TARGET]

export function SetupDemo() {
  const { ref, step } = useTimeline(DURATIONS, { finalStep: PER_TARGET.length - 1 })
  const tIndex = step < PER_TARGET.length ? 0 : 1
  const local = step % PER_TARGET.length
  const target = TARGETS[tIndex]

  return (
    <div ref={ref}>
      <AppWindow
        title="terminal · mise en service"
        right={
          <div className="flex gap-1 rounded-full bg-white/[.03] p-0.5 ring-1 ring-edge">
            {TARGETS.map((t, i) => (
              <span key={t.id} className="relative rounded-full px-2.5 py-0.5 font-mono text-[10px]">
                {i === tIndex && <motion.span layoutId="setup-target" className="absolute inset-0 rounded-full bg-white/10" transition={{ duration: 0.45, ease }} />}
                <span className={`relative ${i === tIndex ? 'text-ink' : 'text-faint'}`}>{t.label}</span>
              </span>
            ))}
          </div>
        }
      >
        <div className="min-h-[340px] p-5 font-mono text-[12px] leading-relaxed" aria-label={`Démonstration : un script configure ${target.label} à partir d'un modèle d'entreprise.`} role="img">
          <AnimatePresence mode="wait">
            <motion.div key={target.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <p className="text-soft">
                <span className="text-sage">$</span> relais setup <span className="text-mute">--erp</span> {target.id}{' '}
                <span className="text-mute">--modele</span> commerce <span className="text-mute">--donnees</span> ./client
              </p>
              <p className="mt-1 text-faint">→ adaptateur {target.label} · {target.note}</p>

              <div className="mt-4 grid gap-1.5">
                {LINES.map((l, i) => {
                  const visible = local >= i + 1
                  const running = local === i + 1 && l.progress
                  return (
                    <motion.div
                      key={l.t}
                      initial={false}
                      animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : -6 }}
                      transition={{ duration: 0.35, ease }}
                      className="grid grid-cols-[16px_1fr_auto] items-center gap-2"
                    >
                      <span className={running ? 'text-mute' : 'text-sage'}>{running ? '·' : '✓'}</span>
                      <span className="text-ink/90">{l.t}</span>
                      <span className="text-mute">{l.d}</span>
                      {l.progress && visible && (
                        <span className="col-span-3 col-start-2 mt-1 block h-px overflow-hidden bg-white/10">
                          <motion.span
                            className="block h-full bg-sage"
                            initial={{ width: '0%' }}
                            animate={{ width: '100%' }}
                            transition={{ duration: running ? 1.5 : 0, ease: 'easeInOut' }}
                          />
                        </span>
                      )}
                    </motion.div>
                  )
                })}
              </div>

              <AnimatePresence>
                {local >= 6 && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease }}
                    className="mt-5 flex items-center gap-2 rounded-lg bg-sage/10 px-3 py-2 text-sage ring-1 ring-sage/20"
                  >
                    <span className="size-1.5 rounded-full bg-sage" />
                    {tIndex === 0 ? `${target.label} prêt · assistant branché` : 'Même modèle, autre ERP · adaptateur Odoo à l’étude'}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        </div>
      </AppWindow>
    </div>
  )
}
