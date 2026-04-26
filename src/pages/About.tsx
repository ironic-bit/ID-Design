import { useEffect, useRef } from 'react'
import ScrollReveal from '../components/ScrollReveal'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const values = [
  {
    letter: 'I',
    title: 'Identity',
    desc: 'Melambangkan identitas, integritas, dan profesionalisme dalam setiap karya dan layanan.',
  },
  {
    letter: null,
    title: 'Structure',
    desc: 'Menggambarkan elemen arsitektur dan bangunan yang melambangkan ruang, perencanaan, dan konstruksi yang matang.',
    icon: true,
  },
  {
    letter: 'D',
    title: 'Design',
    desc: 'Melambangkan Design, Development, dan Dedication untuk menghadirkan solusi desain yang inovatif dan bernilai.',
  },
  {
    letter: null,
    title: 'Integration',
    desc: 'Garis dan Titik melambangkan keseimbangan, kesinambungan, dan cakupan layanan yang terintegrasi.',
    icon: true,
  },
]

const processSteps = [
  { number: '01', label: 'Discover' },
  { number: '02', label: 'Conceptualize' },
  { number: '03', label: 'Develop' },
  { number: '04', label: 'Realize' },
]

export default function About() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-hero-text',
        { opacity: 0, y: 100 },
        { opacity: 1, y: 0, duration: 1.4, ease: 'expo.out', delay: 0.3 }
      )

      gsap.fromTo(
        '.about-hero-tagline',
        { opacity: 0 },
        { opacity: 1, duration: 0.8, delay: 0.8, ease: 'power2.out' }
      )
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <div>
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative min-h-[70vh] flex items-center justify-center bg-[var(--ivory)] pt-[72px]"
      >
        <div className="text-center px-6">
          <div className="overflow-hidden">
            <h1 className="about-hero-text font-['Playfair_Display'] text-[clamp(4rem,15vw,10rem)] font-normal leading-[0.9] text-[var(--charcoal)]">
              ABOUT
            </h1>
          </div>
          <div className="about-hero-tagline mt-6 flex items-center justify-center gap-4">
            <div className="w-12 h-px bg-[var(--mist)]" />
            <span className="font-['Space_Mono'] text-[13px] uppercase tracking-wider text-[var(--sage-muted)]">
              Crafting Spatial Possibilities
            </span>
            <div className="w-12 h-px bg-[var(--mist)]" />
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding bg-[var(--ivory)]">
        <div className="container-narrow">
          <div className="grid md:grid-cols-5 gap-12 md:gap-16 items-start">
            <div className="md:col-span-2">
              <ScrollReveal>
                <span className="font-['Space_Mono'] text-[13px] uppercase tracking-wider text-[var(--sage-muted)] block mb-4">
                  Philosophy
                </span>
                <h2 className="font-['Playfair_Display'] text-[clamp(2rem,4vw,3rem)] leading-[1.15] text-[var(--charcoal)]">
                  The meaning behind the studio
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-3">
              <ScrollReveal delay={0.2}>
                <div className="space-y-6">
                  <p className="font-['Inter'] text-base leading-[1.7] text-[var(--charcoal)]">
                    Logo ID Design Studio merupakan representasi dari identitas, visi, dan nilai perusahaan yang bergerak di bidang desain interior, eksterior, dan konsultan perencanaan.
                  </p>
                  <p className="font-['Inter'] text-base leading-[1.7] text-[var(--charcoal)]">
                    Bentuk yang minimalis dan modern mencerminkan pendekatan kami yang profesional, fungsional, dan berorientasi pada solusi desain yang elegan serta berkelanjutan.
                  </p>
                  <p className="font-['Inter'] text-base leading-[1.7] text-[var(--sage-muted)]">
                    We believe that the best designs emerge from deep listening — to the site, to the client, and to the quiet possibilities that exist between walls.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-[var(--ivory)]">
        <div className="container-narrow">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {values.map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 0.15}>
                <div className="text-center md:text-left">
                  {value.letter && (
                    <span 
                      className="font-['Playfair_Display'] text-[clamp(4rem,10vw,7rem)] leading-none text-[var(--charcoal)] block mb-4"
                      style={{
                        letterSpacing: '0.2em',
                        transition: 'letter-spacing 1.2s cubic-bezier(0.19, 1, 0.22, 1)',
                      }}
                      onMouseEnter={(e) => {
                        (e.target as HTMLElement).style.letterSpacing = '-0.02em'
                      }}
                      onMouseLeave={(e) => {
                        (e.target as HTMLElement).style.letterSpacing = '0.2em'
                      }}
                    >
                      {value.letter}
                    </span>
                  )}
                  {value.icon && (
                    <div className="w-16 h-16 md:w-20 md:h-20 mx-auto md:mx-0 mb-4 flex items-center justify-center">
                      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full text-[var(--charcoal)]">
                        {value.title === 'Structure' ? (
                          <>
                            <path d="M10 70L40 20L70 70" stroke="currentColor" strokeWidth="2"/>
                            <path d="M25 50L55 50" stroke="currentColor" strokeWidth="2"/>
                          </>
                        ) : (
                          <>
                            <circle cx="20" cy="40" r="4" fill="currentColor"/>
                            <circle cx="40" cy="40" r="4" fill="currentColor"/>
                            <circle cx="60" cy="40" r="4" fill="currentColor"/>
                            <path d="M24 40H36M44 40H56" stroke="currentColor" strokeWidth="1.5"/>
                          </>
                        )}
                      </svg>
                    </div>
                  )}
                  <h3 className="font-['Playfair_Display'] text-xl text-[var(--charcoal)] mb-3">
                    {value.title}
                  </h3>
                  <p className="font-['Inter'] text-sm leading-relaxed text-[var(--sage-muted)]">
                    {value.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team / Process Section */}
      <section className="section-padding bg-[var(--warm-cream)]">
        <div className="container-narrow">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div>
              <ScrollReveal>
                <span className="font-['Space_Mono'] text-[13px] uppercase tracking-wider text-[var(--sage-muted)] block mb-4">
                  Our Approach
                </span>
                <h2 className="font-['Playfair_Display'] text-[clamp(2rem,4vw,3rem)] leading-[1.15] text-[var(--charcoal)] mb-6">
                  From vision to reality
                </h2>
                <p className="font-['Inter'] text-base leading-[1.7] text-[var(--sage-muted)] mb-10">
                  Our process is rooted in collaboration. We begin with deep discovery — understanding how you live, work, and dream. From there, we draft spatial narratives that balance aesthetic ambition with practical grace. Every material is chosen with intention. Every line is drawn with purpose.
                </p>
              </ScrollReveal>
              
              <div className="space-y-4">
                {processSteps.map((step, i) => (
                  <ScrollReveal key={step.number} delay={0.1 + i * 0.08}>
                    <div className="flex items-center gap-4 group">
                      <span className="font-['Space_Mono'] text-2xl text-[var(--platinum)] group-hover:text-[var(--soft-gold)] transition-colors duration-300">
                        {step.number}
                      </span>
                      <span className="font-['Inter'] text-sm uppercase tracking-wider text-[var(--charcoal)]">
                        {step.label}
                      </span>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
            
            <ScrollReveal direction="left" delay={0.3}>
              <div className="relative overflow-hidden">
                <img 
                  src="/about-studio.jpg" 
                  alt="ID Design Studio workspace"
                  className="w-full h-auto object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  )
}
