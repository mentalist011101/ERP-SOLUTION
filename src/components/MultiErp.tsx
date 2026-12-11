import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { FadeIn, SectionTitle, ease } from './primitives'

const INPUTS = [
  { label: 'Conversation', y: 90 },
  { label: 'Cartes et boutons', y: 210 },
  { label: 'WhatsApp', note: 'envisagé', y: 330 },
]
const OUTPUTS = [
  { label: 'Axelor', note: 'pris en charge en premier', y: 90, on: true },
  { label: 'Odoo Community', note: 'à l’étude', y: 210 },
  { label: 'Autres ERP avec API', note: 'plus tard', y: 330 },
]
const TOOLS = ['Rechercher un article', 'Enregistrer une vente', 'Créer un devis', 'Suivre le stock', 'Mettre en service une société']

const curve = (x1: number, y1: number, x2: number, y2: number) => {
  const mx = (x1 + x2) / 2
  return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`
}

export function MultiErp() {
  const reduce = useReducedMotion()
  const [tool, setTool] = useState(1)
  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => setTool((t) => (t + 1) % TOOLS.length), 2200)
    return () => window.clearInterval(id)
  }, [reduce])

  return (
    <section id="erp" className="relative border-y border-edge bg-raise/40 px-[max(5vw,20px)] py-28 md:py-36">
      <div className="mx-auto max-w-[1180px]">
        <SectionTitle
          eyebrow="Architecture"
          title={<>Un seul assistant, <span className="serif-accent text-soft">plusieurs ERP</span></>}
          text="L’assistant parle à une couche d’outils commune. Chaque ERP a son adaptateur. Ajouter un ERP ne change rien pour vos équipes."
        />

        <FadeIn className="mt-16">
          {/* Version large : schéma animé */}
          <div className="relative hidden aspect-[1000/420] lg:block">
            <svg viewBox="0 0 1000 420" className="absolute inset-0 h-full w-full" role="img" aria-label="Schéma : les équipes passent par une couche d'outils communs, reliée à un adaptateur par ERP : Axelor en premier, Odoo Community à l'étude, d'autres ERP plus tard.">
              <defs>
                <linearGradient id="wire" x1="0" x2="1">
                  <stop offset="0" stopColor="rgba(255,255,255,.04)" />
                  <stop offset=".5" stopColor="rgba(255,255,255,.16)" />
                  <stop offset="1" stopColor="rgba(255,255,255,.04)" />
                </linearGradient>
              </defs>

              {INPUTS.map((n, i) => {
                const d = curve(230, n.y, 380, 210)
                return (
                  <g key={n.label}>
                    <path d={d} fill="none" stroke="url(#wire)" strokeWidth="1" />
                    {!reduce && (
                      <circle r="2.5" fill="#efede8">
                        <animateMotion dur="2.6s" repeatCount="indefinite" begin={`${i * 0.7}s`} path={d} />
                        <animate attributeName="opacity" values="0;1;1;0" dur="2.6s" repeatCount="indefinite" begin={`${i * 0.7}s`} />
                      </circle>
                    )}
                  </g>
                )
              })}
              {OUTPUTS.map((n, i) => {
                const d = curve(620, 210, 770, n.y)
                return (
                  <g key={n.label}>
                    <path d={d} fill="none" stroke={n.on ? 'rgba(143,191,159,.45)' : 'url(#wire)'} strokeWidth="1" strokeDasharray={n.on ? undefined : '3 5'} />
                    {!reduce && n.on && (
                      <circle r="2.5" fill="#8fbf9f">
                        <animateMotion dur="2.2s" repeatCount="indefinite" begin={`${i * 0.5 + 1}s`} path={d} />
                        <animate attributeName="opacity" values="0;1;1;0" dur="2.2s" repeatCount="indefinite" begin={`${i * 0.5 + 1}s`} />
                      </circle>
                    )}
                  </g>
                )
              })}

            </svg>
            {INPUTS.map((n) => (
              <div key={n.label} className="absolute -translate-y-1/2" style={{ left: '2%', width: '21%', top: `${(n.y / 420) * 100}%` }}>
                <div className="flex h-12 items-center justify-between rounded-xl bg-card px-4 text-[14px] ring-1 ring-edge">
                  <span>{n.label}</span>
                  {n.note && <span className="font-mono text-[10px] text-faint">{n.note}</span>}
                </div>
              </div>
            ))}
            <div className="absolute -translate-y-1/2" style={{ left: '38%', width: '24%', top: '50%' }}>
              <div className="rounded-2xl bg-card p-4 ring-1 ring-edge-strong">
                <span className="font-mono text-[10px] uppercase tracking-[.16em] text-mute">Outils communs</span>
                <div className="mt-3 grid gap-1">
                  {TOOLS.map((t, i) => (
                    <div key={t} className="relative rounded-lg px-3 py-2 text-[13px]">
                      {i === tool && <motion.span layoutId="tool" className="absolute inset-0 rounded-lg bg-white/[.06] ring-1 ring-edge" transition={{ duration: 0.5, ease }} />}
                      <span className={`relative transition-colors duration-500 ${i === tool ? 'text-ink' : 'text-mute'}`}>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {OUTPUTS.map((n) => (
              <div key={n.label} className="absolute -translate-y-1/2" style={{ left: '77%', width: '21%', top: `${(n.y / 420) * 100}%` }}>
                <div className={`flex h-14 flex-col justify-center rounded-xl px-4 ring-1 ${n.on ? 'bg-sage/[.07] ring-sage/30' : 'bg-card ring-edge'}`}>
                  <span className="text-[14px]">{n.label}</span>
                  <span className={`font-mono text-[10px] ${n.on ? 'text-sage' : 'text-faint'}`}>{n.note}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Version mobile : liste */}
          <div className="grid gap-3 lg:hidden">
            {[
              ['Vos équipes', INPUTS.map((n) => n.label + (n.note ? ` (${n.note})` : ''))],
              ['Outils communs', TOOLS],
              ['Adaptateurs ERP', OUTPUTS.map((n) => `${n.label} (${n.note})`)],
            ].map(([k, list], i) => (
              <div key={k as string}>
                {i > 0 && <span aria-hidden="true" className="mx-auto mb-3 block h-5 w-px bg-white/15" />}
                <div className="rounded-2xl bg-card p-4 ring-1 ring-edge">
                  <p className="font-mono text-[10px] uppercase tracking-[.16em] text-mute">{k as string}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {(list as string[]).map((x) => <span key={x} className="rounded-lg bg-white/[.04] px-2.5 py-1.5 text-[13px] ring-1 ring-edge">{x}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
