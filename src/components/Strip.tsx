const erps = [
  { name: 'Axelor', status: 'pris en charge en premier', ok: true },
  { name: 'Odoo Community', status: 'à l’étude' },
  { name: 'Autres ERP avec API', status: 'plus tard' },
]

const metiers = [
  'Quincailleries', 'Boutiques d’électronique', 'Téléphonie et accessoires', 'Grossistes alimentaires',
  'Librairies et papeteries', 'Pièces auto', 'Cosmétiques', 'Matériaux de construction',
]

export function Strip() {
  return (
    <section aria-label="ERP et secteurs visés" className="border-y border-line bg-s1/40 px-[max(5vw,16px)] py-10">
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[15px] text-mute">
          <span>Conçu pour plusieurs ERP libres :</span>
          {erps.map((e) => (
            <span key={e.name} className="flex items-center gap-2">
              <b className="font-semibold text-ink">{e.name}</b>
              <span className={`rounded-full border px-2.5 py-0.5 text-xs ${e.ok ? 'border-acc text-acc' : 'border-line'}`}>{e.status}</span>
            </span>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-mute">Pensé pour les commerces qui gèrent du stock, par exemple :</p>
        <div className="fade-x mt-4 overflow-hidden">
          <div className="flex w-max animate-marquee gap-3 motion-safe-only hover:[animation-play-state:paused]">
            {[...metiers, ...metiers].map((m, i) => (
              <span
                key={i}
                aria-hidden={i >= metiers.length}
                className="whitespace-nowrap rounded-full border border-line bg-s1 px-4 py-2 text-sm text-ink"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
