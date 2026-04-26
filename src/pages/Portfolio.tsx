import { Link } from 'react-router-dom'
import ScrollReveal, { TextReveal } from '../components/ScrollReveal'

const projects = [
  { id: 1, name: 'The Vessel House', location: 'Bali', year: '2023', category: 'Residential', image: '/project-vessel.jpg' },
  { id: 2, name: 'Terra Gallery', location: 'Jakarta', year: '2022', category: 'Cultural', image: '/project-terra.jpg' },
  { id: 3, name: 'Nebula Office', location: 'Surabaya', year: '2024', category: 'Commercial', image: '/project-nebula.jpg' },
  { id: 4, name: 'Kintsugi Apartment', location: 'Bandung', year: '2021', category: 'Restoration', image: '/project-kintsugi.jpg' },
  { id: 5, name: 'Mist Villa', location: 'Lombok', year: '2023', category: 'Hospitality', image: '/project-mist.jpg' },
  { id: 6, name: 'Paper Street Studio', location: 'Yogyakarta', year: '2022', category: 'Workspace', image: '/project-paper.jpg' },
  { id: 7, name: 'Riverstone House', location: 'Solo', year: '2024', category: 'Residential', image: '/project-riverstone.jpg' },
  { id: 8, name: 'Civic Plaza', location: 'Makassar', year: '2021', category: 'Public', image: '/project-civic.jpg' },
  { id: 9, name: 'Atelier Residence', location: 'Jakarta', year: '2023', category: 'Residential', image: '/project-atelier.jpg' },
]

const categories = [
  { name: 'Residential', image: '/project-vessel.jpg' },
  { name: 'Commercial', image: '/project-nebula.jpg' },
  { name: 'Cultural', image: '/project-terra.jpg' },
]

export default function Portfolio() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center bg-[var(--ivory)] pt-[72px]">
        <div className="text-center px-6">
          <div className="overflow-hidden">
            <h1 className="font-['Playfair_Display'] text-[clamp(4rem,15vw,10rem)] font-normal leading-[0.9] text-[var(--charcoal)]">
              PORTFOLIO
            </h1>
          </div>
          <ScrollReveal delay={0.4}>
            <p className="mt-6 font-['Inter'] text-lg md:text-xl text-[var(--sage-muted)] max-w-[600px] mx-auto">
              A curated selection of spaces we've shaped.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Project Grid */}
      <section className="section-padding bg-[var(--ivory)]">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <ScrollReveal key={project.id} delay={i * 0.05}>
                <div className="group relative aspect-square overflow-hidden cursor-pointer">
                  <img 
                    src={project.image} 
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[var(--charcoal)]/0 group-hover:bg-[var(--charcoal)]/40 transition-colors duration-500" />
                  
                  {/* Overlay Content */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <h3 className="font-['Playfair_Display'] text-2xl text-[var(--bone)] mb-1">
                      {project.name}
                    </h3>
                    <p className="font-['Space_Mono'] text-xs uppercase tracking-wider text-[var(--mist)]">
                      {project.category} — {project.year}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Category Browser */}
      <section className="section-padding bg-[var(--deep-plum)]">
        <div className="container-narrow">
          <TextReveal>
            <h2 className="font-['Playfair_Display'] text-[clamp(2rem,4vw,3rem)] text-[var(--bone)] mb-16 text-center">
              Browse by Category
            </h2>
          </TextReveal>
          
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {categories.map((category, i) => (
              <ScrollReveal key={category.name} delay={i * 0.15}>
                <div className="group relative aspect-[4/3] overflow-hidden cursor-pointer">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[var(--charcoal)]/30 group-hover:bg-[var(--charcoal)]/50 transition-colors duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <h3 className="font-['Playfair_Display'] text-2xl md:text-3xl text-[var(--bone)]">
                      {category.name}
                    </h3>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-[var(--ivory)]">
        <div className="container-narrow text-center">
          <ScrollReveal>
            <h2 className="font-['Playfair_Display'] text-[clamp(2rem,4vw,3rem)] text-[var(--charcoal)] mb-6">
              Have a project in mind?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-['Inter'] text-lg text-[var(--sage-muted)] max-w-[560px] mx-auto mb-10">
              We'd love to hear about your vision. Let's create something remarkable together.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.4}>
            <Link 
              to="/contact"
              className="inline-block font-['Inter'] text-sm uppercase tracking-[0.1em] text-[var(--charcoal)] border border-[var(--charcoal)] px-12 py-4 hover:bg-[var(--charcoal)] hover:text-[var(--ivory)] transition-all duration-300"
            >
              Get in Touch
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
