import { ArrowRight, Blend, Compass, Droplets, Leaf, MessageCircle, SunMedium } from 'lucide-react'
import { Link } from 'react-router-dom'
import { categoryLabels } from '../../data/ingredients.ts'
import { features, steps } from '../../data/home.ts'
import type { Ingredient } from '../../types/domain.ts'
import { Container } from '../layout/Container.tsx'
import { Button } from '../ui/Button.tsx'
import { Reveal } from '../ui/Reveal.tsx'
import { SectionHeading } from '../ui/SectionHeading.tsx'
import { HeroScene } from './HeroScene.tsx'

const icons = {
  assistant: MessageCircle,
  routine: SunMedium,
  ingredients: Leaf,
  compatibility: Blend,
  concerns: Droplets,
  products: Compass,
} as const

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Container className="grid items-center gap-8 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
        <div>
          <p className="text-[0.72rem] font-semibold tracking-[0.24em] text-sage uppercase">Skincare intelligence</p>
          <h1 className="mt-4 font-serif text-[3.1rem] leading-[0.98] text-ink sm:text-7xl">
            Your Skin.
            <span className="block">Your Science.</span>
            <span className="mt-1 block text-sage-deep italic">Your AI Companion.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            Discover a smarter approach to skincare. Understand your skin, explore ingredients, and build routines with an intelligent skincare companion.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to="/assistant">
              Meet Your AI Assistant
              <ArrowRight size={16} />
            </Button>
            <Button to="/explore" variant="secondary">
              Explore Skincare
            </Button>
          </div>
          <p className="mt-5 text-sm text-muted">Educational prototype · No live model connected</p>
        </div>
        <HeroScene />
      </Container>
    </section>
  )
}

export function FeatureGrid() {
  return (
    <section className="py-8 sm:py-16">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="The studio"
            title="Care, studied with a quieter kind of intelligence."
            text="Six places to learn, compare, and compose a routine. Every note in this version is sample education you can read before any live assistant is connected."
          />
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = icons[feature.icon]
            return (
              <Reveal key={feature.title} delay={index * 0.05}>
                <Link
                  to={feature.to}
                  className="group flex h-full flex-col rounded-[28px] border border-sage-deep/10 bg-paper/80 p-6 shadow-[0_24px_50px_-36px_rgb(49_66_56/0.8)] transition duration-300 hover:-translate-y-1 hover:border-sage/30 hover:bg-white"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-sage-100 to-lilac text-sage-deep transition duration-300 group-hover:scale-105">
                      <Icon size={20} />
                    </span>
                    <span className="font-serif text-2xl text-sand">{feature.index}</span>
                  </div>
                  <h3 className="mt-8 font-serif text-2xl text-ink">{feature.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{feature.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sage-deep">
                    Open
                    <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export function HowItWorks() {
  return (
    <section className="py-8 sm:py-16">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="How it works" title="Three quiet steps." />
        </Reveal>
        <ol className="relative mt-12 grid gap-5 lg:grid-cols-3">
          <div className="pointer-events-none absolute top-8 right-8 left-8 hidden h-px bg-gradient-to-r from-transparent via-sage/40 to-transparent lg:block" />
          {steps.map((step, index) => (
            <Reveal key={step.index} delay={index * 0.08}>
              <li className="relative h-full rounded-[28px] border border-white/80 bg-white/55 p-6 backdrop-blur-sm">
                <span className="relative z-10 grid h-14 w-14 place-items-center rounded-full border border-sage/20 bg-ivory font-serif text-xl text-sage-deep">
                  {step.index}
                </span>
                <h3 className="mt-6 font-serif text-[1.7rem] leading-tight text-ink">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  )
}

export function IngredientSpotlight({ items }: { items: Ingredient[] }) {
  return (
    <section className="py-8 sm:py-16">
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Ingredient spotlight"
              title="A few names worth knowing."
              text="Short educational portraits. Open any card for cautions, routine notes, and ingredients people often pair alongside them."
            />
            <Button to="/ingredients" variant="secondary">
              View the library
            </Button>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <Reveal key={item.slug} delay={index * 0.04}>
              <article
                className="flex h-full flex-col rounded-[28px] border border-white/70 p-6 shadow-[0_20px_40px_-32px_rgb(49_66_56/0.7)] transition duration-300 hover:-translate-y-1"
                style={{ background: item.wash }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl text-sage-deep">{item.monogram}</span>
                  <span className="rounded-full bg-white/70 px-3 py-1 text-[0.68rem] font-semibold tracking-wide text-ink-soft uppercase">
                    {categoryLabels[item.category]}
                  </span>
                </div>
                <h3 className="mt-8 font-serif text-3xl text-ink">{item.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{item.summary}</p>
                <Link to={`/ingredients/${item.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sage-deep">
                  View Details
                  <ArrowRight size={15} />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

export function FinalCta() {
  return (
    <section className="py-12 sm:py-20">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px] bg-sage-deep px-6 py-14 text-ivory sm:px-14 sm:py-16">
            <div className="pointer-events-none absolute -top-16 -right-10 h-56 w-56 rounded-full bg-lavender/30 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 left-0 h-40 w-40 rounded-full bg-sage/40 blur-3xl" />
            <p className="text-[0.72rem] font-semibold tracking-[0.22em] text-sage-200 uppercase">Begin</p>
            <h2 className="relative mt-4 max-w-3xl font-serif text-4xl leading-[1.05] sm:text-6xl">
              Your Journey to Smarter Skincare Starts Here.
            </h2>
            <div className="relative mt-8">
              <Button to="/explore" variant="light">
                Start Exploring
                <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
