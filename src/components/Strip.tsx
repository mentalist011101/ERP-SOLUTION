import { FadeIn } from './primitives'

const ERPS = [
  { name: 'Axelor', status: 'pris en charge en premier', on: true },
  { name: 'Odoo Community', status: 'à l’étude' },
  { name: 'Autres ERP avec API', status: 'plus tard' },
]

const SECTEURS = [
  'Quincailleries', 'Électronique', 'Téléphonie et accessoires', 'Grossistes alimentaires',
  'Librairies et papeteries', 'Pièces auto', 'Cosmétiques', 'Matériaux de construction',
]

export function Strip() {
  return (
    <section aria-label="ERP visés et secteurs" className="px-[max(5vw,20px)] pb-8">
      <FadeIn className="mx-auto max-w-[1180px]">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          <span className="font-mono text-[11px] uppercase tracking-[.18em] text-faint">Conçu pour plusieurs ERP libres</span>
          {ERPS.map((e) => (
            <span key={e.name} className="flex items-baseline gap-2">
              <span className={`text-[17px] font-medium tracking-[-.02em] ${e.on ? 'text-ink' : 'text-mute'}`}>{e.name}</span>
              <span className={`font-mono text-[10px] ${e.on ? 'text-sage' : 'text-faint'}`}>{e.status}</span>
            </span>
          ))}
        </div>
        <p className="sr-only">Exemples de commerces visés : {SECTEURS.join(', ')}.</p>
        <div className="fade-x mt-12 overflow-hidden">
          <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]" aria-hidden="true">
            {[...SECTEURS, ...SECTEURS].map((s, i) => (
              <span key={i} className="flex items-center gap-10 whitespace-nowrap text-[15px] text-faint">
                {s}<span className="size-1 rounded-full bg-white/15" />
              </span>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  )
}
