import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import ScrollReveal, { TextReveal } from '../components/ScrollReveal'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const featuredProjects = [
  { id: 1, name: 'The Vessel House', category: 'Architecture', location: 'Bali', image: '/project-vessel.jpg' },
  { id: 2, name: 'Terra Gallery', category: 'Interior', location: 'Jakarta', image: '/project-terra.jpg' },
  { id: 3, name: 'Nebula Office', category: 'Planning', location: 'Surabaya', image: '/project-nebula.jpg' },
  { id: 4, name: 'Kintsugi Apartment', category: 'Restoration', location: 'Bandung', image: '/project-kintsugi.jpg' },
]

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const heroTextRef = useRef<HTMLDivElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)
  const marqueeInnerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Hero entrance animation
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-line',
        { opacity: 0, y: 80 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1.4, 
          ease: 'expo.out',
          stagger: 0.15,
          delay: 0.3
        }
      )

      gsap.fromTo(
        '.hero-meta',
        { opacity: 0 },
        { opacity: 1, duration: 0.8, delay: 1.2, ease: 'power2.out' }
      )

      // Parallax on hero images
      gsap.to('.hero-bg-image', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Marquee scroll-driven horizontal movement
      if (marqueeInnerRef.current && marqueeRef.current) {
        const marqueeWidth = marqueeInnerRef.current.scrollWidth / 2
        
        gsap.to(marqueeInnerRef.current, {
          x: -marqueeWidth,
          ease: 'none',
          scrollTrigger: {
            trigger: marqueeRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        })
      }
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <div>
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--ivory)]"
      >
        {/* Background Images */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 flex">
            <div className="w-1/3 h-full overflow-hidden">
              <img 
                src="/hero-interior.jpg" 
                alt="Interior design" 
                className="hero-bg-image w-full h-full object-cover opacity-30"
              />
            </div>
            <div className="w-1/3 h-full overflow-hidden">
              <img 
                src="/hero-exterior.jpg" 
                alt="Exterior design" 
                className="hero-bg-image w-full h-full object-cover opacity-30"
              />
            </div>
            <div className="w-1/3 h-full overflow-hidden">
              <img 
                src="/hero-planning.jpg" 
                alt="Planning" 
                className="hero-bg-image w-full h-full object-cover opacity-30"
              />
            </div>
          </div>
          <div className="absolute inset-0 bg-[var(--ivory)]/70" />
        </div>

        {/* Hero Content */}
        <div ref={heroTextRef} className="relative z-10 text-center px-6">
          <div className="overflow-hidden mb-2">
            <h1 className="hero-line font-['Playfair_Display'] text-[clamp(3rem,10vw,8rem)] font-normal leading-[0.95] text-[var(--charcoal)] tracking-tight">
              INTERIOR
            </h1>
          </div>
          <div className="overflow-hidden mb-2">
            <h1 className="hero-line font-['Playfair_Display'] text-[clamp(3rem,10vw,8rem)] font-normal leading-[0.95] text-[var(--charcoal)] tracking-tight">
              EXTERIOR
            </h1>
          </div>
          <div className="overflow-hidden mb-8">
            <h1 className="hero-line font-['Playfair_Display'] text-[clamp(3rem,10vw,8rem)] font-normal leading-[0.95] text-[var(--charcoal)] tracking-tight">
              PLANNING
            </h1>
          </div>
          
          <div className="hero-meta flex items-center justify-center gap-4">
            <div className="w-20 h-px bg-[var(--mist)]" />
            <span className="font-['Space_Mono'] text-[13px] text-[var(--sage-muted)] uppercase tracking-wide">
              ID Design Studio — Est. 2015
            </span>
            <div className="w-20 h-px bg-[var(--mist)]" />
          </div>
        </div>
      </section>

      {/* Manifesto Section */}
      <section className="section-padding bg-[var(--ivory)]">
        <div className="container-narrow max-w-[720px] text-center">
          <TextReveal>
            <h2 className="font-['Playfair_Display'] text-[clamp(2rem,5vw,3.5rem)] leading-[1.15] text-[var(--charcoal)] mb-8">
              We believe every space holds a story waiting to be told.
            </h2>
          </TextReveal>
          <ScrollReveal delay={0.4}>
            <p className="font-['Inter'] text-lg md:text-xl leading-relaxed text-[var(--sage-muted)]">
              Founded in 2015, ID Design Studio merges architectural precision with human warmth. 
              We don't just design rooms — we compose environments where life unfolds with intention and beauty.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Featured Work — Horizontal Marquee */}
      <section ref={marqueeRef} className="py-16 md:py-24 bg-[var(--warm-cream)] overflow-hidden">
        <div className="text-center mb-12">
          <span className="font-['Inter'] text-sm uppercase tracking-[0.1em] text-[var(--sage-muted)]">
            Featured Projects
          </span>
        </div>
        
        <div 
          ref={marqueeInnerRef}
          className="flex gap-6 md:gap-8 px-6"
          style={{ width: 'max-content' }}
        >
          {[...featuredProjects, ...featuredProjects].map((project, index) => (
            <div 
              key={`${project.id}-${index}`}
              className="group relative w-[70vw] md:w-[28vw] flex-shrink-0"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem]">
                <img 
                  src={project.image} 
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[var(--charcoal)]/0 group-hover:bg-[var(--charcoal)]/20 transition-colors duration-500" />
              </div>
              <div className="mt-4">
                <h3 className="font-['Playfair_Display'] text-xl text-[var(--charcoal)]">
                  {project.name}
                </h3>
                <p className="font-['Space_Mono'] text-xs uppercase tracking-wider text-[var(--sage-muted)] mt-1">
                  {project.category} — {project.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding bg-[var(--charcoal)]">
        <div className="container-narrow grid md:grid-cols-3 gap-8 md:gap-12">
          {[
            {
              title: 'Interior Design',
              desc: 'Spatial composition, material selection, lighting design, and furniture curation that transforms how you inhabit your world.',
              link: '/services',
            },
            {
              title: 'Exterior Design',
              desc: 'Facade treatment, landscape integration, outdoor living spaces, and environmental harmony that extends your architecture into nature.',
              link: '/services',
            },
            {
              title: 'Planning Consultation',
              desc: 'Site analysis, zoning strategy, spatial programming, and feasibility studies that lay the foundation for visionary projects.',
              link: '/services',
            },
          ].map((service, i) => (
            <ScrollReveal key={service.title} delay={i * 0.12}>
              <div className="group">
                <h3 className="font-['Playfair_Display'] text-2xl md:text-[2rem] text-[var(--bone)] mb-4">
                  {service.title}
                </h3>
                <p className="font-['Inter'] text-base text-[var(--mist)] leading-relaxed mb-6">
                  {service.desc}
                </p>
                <Link 
                  to={service.link}
                  className="inline-flex items-center gap-2 font-['Inter'] text-sm uppercase tracking-wider text-[var(--platinum)] link-underline"
                >
                  Explore
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5"/>
                  </svg>
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-[var(--deep-plum)]">
        <div className="container-narrow text-center">
          <TextReveal>
            <h2 className="font-['Playfair_Display'] text-[clamp(2rem,5vw,3.5rem)] text-[var(--bone)] mb-6">
              Let's build something extraordinary.
            </h2>
          </TextReveal>
          <ScrollReveal delay={0.3}>
            <p className="font-['Inter'] text-lg md:text-xl text-[var(--platinum)] max-w-[560px] mx-auto mb-10 leading-relaxed">
              Every project begins with a conversation. Share your vision, and we'll shape it into space.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.5}>
            <Link 
              to="/contact"
              className="inline-block font-['Inter'] text-sm uppercase tracking-[0.1em] text-[var(--bone)] border border-[var(--platinum)] px-12 py-4 hover:bg-[var(--platinum)] hover:text-[var(--deep-plum)] transition-all duration-300"
            >
              Start a Project
            </Link>
          </ScrollReveal>
          <ScrollReveal delay={0.7}>
            <p className="font-['Space_Mono'] text-[13px] text-[var(--sage-muted)] mt-8">
              or email us at hello@iddesignstudio.com
            </p>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
