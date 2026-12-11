import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Button, Caption, ease } from './primitives'
import { HeroDemo } from './demos/HeroDemo'

const word = {
  hidden: { opacity: 0, y: 18, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

export function Hero() {
  const demoRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({ target: demoRef, offset: ['start end', 'start 30%'] })
  const rotateX = useTransform(scrollYProgress, [0, 1], [14, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1])

  const line1 = ['Votre', 'ERP,']
  const line2 = ['enfin', 'simple', 'à', 'utiliser.']

  return (
    <section id="top" className="relative overflow-hidden px-[max(5vw,20px)] pb-24 pt-36 md:pt-44">
      <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(239,237,232,.08),transparent_60%)]" />

      <div className="relative mx-auto max-w-[1180px]">
        <div className="mx-auto max-w-3xl text-center">
          <motion.a
            href="#fonctionnement"
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}
            className="inline-flex items-center gap-2 rounded-full py-1 pl-1 pr-3 text-[13px] text-soft ring-1 ring-edge transition-colors hover:ring-edge-strong"
          >
            <span className="rounded-full bg-white/[.06] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink">En conception</span>
            Pour les PME camerounaises
          </motion.a>

          <motion.h1
            initial="hidden" animate="show"
            transition={{ staggerChildren: 0.07, delayChildren: 0.15 }}
            className="mt-7 text-[clamp(44px,7vw,88px)] font-medium leading-[.98] tracking-[-.045em]"
          >
            <span className="block">
              {line1.map((w) => <motion.span key={w} variants={word} transition={{ duration: 0.9, ease }} className="mr-[.22em] inline-block">{w}</motion.span>)}
            </span>
            <span className="block">
              {line2.map((w, i) => (
                <motion.span key={w} variants={word} transition={{ duration: 0.9, ease }} className={`mr-[.22em] inline-block last:mr-0 ${i < 2 ? 'serif-accent text-soft' : ''}`}>{w}</motion.span>
              ))}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.55, ease }}
            className="mx-auto mt-7 max-w-xl text-[clamp(16px,1.5vw,18px)] leading-relaxed text-soft text-pretty"
          >
            Nous mettons en service un ERP libre à partir de vos cahiers et fichiers Excel, nous l’hébergeons et l’entretenons.
            Votre équipe s’en sert en posant ses questions à un assistant, et chacun ne voit que ce qu’il a le droit de voir.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.7, ease }}
            className="mt-9 flex flex-wrap justify-center gap-3"
          >
            <Button href="#contact">Parler de votre entreprise</Button>
            <Button href="#fonctionnement" variant="ghost">Voir comment ça marche</Button>
          </motion.div>
        </div>

        <motion.div
          ref={demoRef}
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.85, ease }}
          className="relative mt-20 [perspective:1600px]"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -inset-x-20 -top-10 bottom-0 -z-10 bg-[radial-gradient(ellipse_at_50%_30%,rgba(143,191,159,.10),transparent_60%)]" />
          <motion.div style={{ rotateX, scale, transformOrigin: '50% 0%' }}>
            <HeroDemo />
          </motion.div>
          <Caption>Démonstration fictive : un vendeur interroge le stock, puis l’assistant remplit la vente dans l’ERP et la fait confirmer.</Caption>
        </motion.div>
      </div>
    </section>
  )
}
