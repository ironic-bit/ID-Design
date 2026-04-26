import { Link } from 'react-router-dom'
import ScrollReveal, { TextReveal } from '../components/ScrollReveal'

const services = [
  {
    number: '01',
    label: 'SPATIAL COMPOSITION',
    title: 'Interior Design',
    desc: 'We compose interiors as chapters of a larger story. From the first sketch to the final fixture, every decision serves the people who will inhabit the space. Our interiors balance sensory richness with calm — spaces that feel lived-in from the moment you enter.',
    items: [
      'Residential interiors',
      'Commercial & hospitality',
      'Furniture & material curation',
      'Lighting design',
      'Renovation & restoration',
    ],
    image: '/service-interior.jpg',
    imagePosition: 'left',
  },
  {
    number: '02',
    label: 'ENVIRONMENTAL HARMONY',
    title: 'Exterior Design',
    desc: 'The exterior is where architecture meets the world. We design facades that respond to climate, context, and culture — surfaces that age beautifully and landscapes that invite presence. Our exterior work extends architecture into gardens, terraces, and the spaces between buildings.',
    items: [
      'Facade treatment & cladding',
      'Landscape integration',
      'Outdoor living spaces',
      'Environmental sustainability',
      'Site-specific architecture',
    ],
    image: '/service-exterior.jpg',
    imagePosition: 'right',
  },
  {
    number: '03',
    label: 'STRATEGIC FOUNDATIONS',
    title: 'Planning Consultation',
    desc: 'Before walls rise, a vision must be grounded in possibility. Our planning practice bridges imagination and regulation — analyzing sites, mapping strategies, and building the spatial logic that makes ambitious projects feasible. We turn constraints into creative catalysts.',
    items: [
      'Site analysis & feasibility',
      'Zoning & regulatory strategy',
      'Spatial programming',
      'Master planning',
      'Project coordination',
    ],
    image: '/service-planning.jpg',
    imagePosition: 'left',
  },
]

const processSteps = [
  {
    number: '01',
    title: 'Discover',
    desc: 'We listen. We observe. We understand the site, the brief, and the unspoken needs that will shape the project.',
  },
  {
    number: '02',
    title: 'Conceptualize',
    desc: 'Ideas take form through sketches, models, and spatial narratives. We explore wildly before we refine precisely.',
  },
  {
    number: '03',
    title: 'Develop',
    desc: 'Technical drawings, material specifications, and construction coordination transform vision into buildable reality.',
  },
  {
    number: '04',
    title: 'Realize',
    desc: 'We oversee execution with obsessive attention to detail, ensuring that what was imagined becomes what is experienced.',
  },
]

export default function Services() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center bg-[var(--deep-plum)] pt-[72px]">
        <div className="text-center px-6">
          <div className="overflow-hidden">
            <h1 className="font-['Playfair_Display'] text-[clamp(4rem,15vw,10rem)] font-normal leading-[0.9] text-[var(--bone)]">
              SERVICES
            </h1>
          </div>
          <div className="mt-6 flex items-center justify-center gap-4">
            <div className="w-12 h-px bg-[var(--sage-muted)]" />
            <span className="font-['Space_Mono'] text-[13px] uppercase tracking-wider text-[var(--sage-muted)]">
              Interior — Exterior — Planning
            </span>
            <div className="w-12 h-px bg-[var(--sage-muted)]" />
          </div>
        </div>
      </section>

      {/* Service Details */}
      {services.map((service, index) => (
        <section 
          key={service.number}
          className={`section-padding ${index % 2 === 0 ? 'bg-[var(--ivory)]' : 'bg-[var(--warm-cream)]'}`}
        >
          <div className="container-narrow">
            <div className={`grid md:grid-cols-2 gap-12 md:gap-16 items-center ${service.imagePosition === 'right' ? 'md:[direction:rtl]' : ''}`}>
              <ScrollReveal direction={service.imagePosition === 'left' ? 'right' : 'left'}>
                <div className={`${service.imagePosition === 'right' ? 'md:[direction:ltr]' : ''}`}>
                  <div className="relative overflow-hidden group">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-auto object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
                    />
                  </div>
                </div>
              </ScrollReveal>
              
              <div className={`${service.imagePosition === 'right' ? 'md:[direction:ltr]' : ''}`}>
                <ScrollReveal delay={0.2}>
                  <span className="font-['Space_Mono'] text-[13px] uppercase tracking-wider text-[var(--sage-muted)] block mb-4">
                    {service.number} — {service.label}
                  </span>
                  <h2 className="font-['Playfair_Display'] text-[clamp(2rem,4vw,3rem)] leading-[1.15] text-[var(--charcoal)] mb-6">
                    {service.title}
                  </h2>
                  <p className="font-['Inter'] text-base leading-[1.7] text-[var(--charcoal)] mb-8">
                    {service.desc}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.items.map((item) => (
                      <li key={item} className="font-['Inter'] text-base text-[var(--sage-muted)] flex items-center gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--platinum)]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link 
                    to="/portfolio"
                    className="inline-flex items-center gap-2 font-['Inter'] text-sm uppercase tracking-wider text-[var(--charcoal)] link-underline"
                  >
                    View {service.title} Portfolio
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                  </Link>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Service Process */}
      <section className="section-padding bg-[var(--charcoal)]">
        <div className="container-narrow">
          <TextReveal>
            <h2 className="font-['Playfair_Display'] text-[clamp(2rem,4vw,3rem)] text-[var(--bone)] mb-16 text-center">
              Our Process
            </h2>
          </TextReveal>
          
          <div className="grid md:grid-cols-4 gap-8 md:gap-6">
            {processSteps.map((step, i) => (
              <ScrollReveal key={step.number} delay={i * 0.12}>
                <div className="relative">
                  <div className="hidden md:block absolute -top-8 left-0 right-0 h-8">
                    <div 
                      className="w-px h-full bg-[var(--sage-muted)] mx-auto origin-top"
                      style={{
                        transform: 'scaleY(0)',
                        animation: `growLine 0.8s ease-out ${0.3 + i * 0.15}s forwards`,
                      }}
                    />
                  </div>
                  <div className="text-center">
                    <span className="font-['Space_Mono'] text-3xl text-[var(--platinum)] block mb-4">
                      {step.number}
                    </span>
                    <h3 className="font-['Playfair_Display'] text-xl text-[var(--bone)] mb-3">
                      {step.title}
                    </h3>
                    <p className="font-['Inter'] text-sm leading-relaxed text-[var(--mist)]">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes growLine {
          to { transform: scaleY(1); }
        }
      `}</style>
    </div>
  )
}
