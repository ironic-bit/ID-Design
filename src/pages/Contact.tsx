import { useState } from 'react'
import ScrollReveal from '../components/ScrollReveal'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    budget: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate async request
    await new Promise(resolve => setTimeout(resolve, 1500))

    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', projectType: '', budget: '', message: '' })
    setIsSubmitting(false)
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-[var(--ivory)] pt-[72px]">
        <div className="text-center px-6">
          <div className="overflow-hidden">
            <h1 className="font-['Playfair_Display'] text-[clamp(4rem,15vw,10rem)] font-normal leading-[0.9] text-[var(--charcoal)]">
              CONTACT
            </h1>
          </div>
          <ScrollReveal delay={0.4}>
            <p className="mt-6 font-['Inter'] text-lg md:text-xl text-[var(--sage-muted)] max-w-[600px] mx-auto">
              Tell us about your space. We'll tell you what's possible.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="section-padding bg-[var(--ivory)]">
        <div className="container-narrow max-w-[1200px]">
          <div className="grid md:grid-cols-5 gap-12 md:gap-16">
            {/* Form */}
            <div className="md:col-span-3">
              <ScrollReveal>
                <span className="font-['Space_Mono'] text-[13px] uppercase tracking-wider text-[var(--sage-muted)] block mb-4">
                  Start a Project
                </span>
                <h2 className="font-['Playfair_Display'] text-[clamp(2rem,4vw,3rem)] leading-[1.15] text-[var(--charcoal)] mb-10">
                  Share your vision
                </h2>
              </ScrollReveal>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <ScrollReveal delay={0.1}>
                  <div>
                    <label htmlFor="name" className="sr-only">Name</label>
                    <input
                      id="name"
                      type="text"
                      placeholder="Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-transparent border-b border-[var(--mist)] py-3 font-['Inter'] text-base text-[var(--charcoal)] placeholder:text-[var(--sage-muted)] focus:outline-none focus:border-[var(--charcoal)] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </ScrollReveal>
                
                <ScrollReveal delay={0.15}>
                  <div>
                    <label htmlFor="email" className="sr-only">Email</label>
                    <input
                      id="email"
                      type="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-transparent border-b border-[var(--mist)] py-3 font-['Inter'] text-base text-[var(--charcoal)] placeholder:text-[var(--sage-muted)] focus:outline-none focus:border-[var(--charcoal)] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </ScrollReveal>
                
                <ScrollReveal delay={0.2}>
                  <div>
                    <label htmlFor="projectType" className="sr-only">Project Type</label>
                    <select
                      id="projectType"
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full bg-transparent border-b border-[var(--mist)] py-3 font-['Inter'] text-base text-[var(--charcoal)] focus:outline-none focus:border-[var(--charcoal)] transition-colors duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                      required
                      disabled={isSubmitting}
                    >
                      <option value="" disabled>Project Type</option>
                      <option value="interior">Interior Design</option>
                      <option value="exterior">Exterior Design</option>
                      <option value="planning">Planning Consultation</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </ScrollReveal>
                
                <ScrollReveal delay={0.25}>
                  <div>
                    <label htmlFor="budget" className="sr-only">Budget Range</label>
                    <select
                      id="budget"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full bg-transparent border-b border-[var(--mist)] py-3 font-['Inter'] text-base text-[var(--charcoal)] focus:outline-none focus:border-[var(--charcoal)] transition-colors duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                      required
                      disabled={isSubmitting}
                    >
                      <option value="" disabled>Budget Range</option>
                      <option value="<500jt">&lt; 500 Juta</option>
                      <option value="500jt-1m">500 Juta – 1 Miliar</option>
                      <option value="1m-3m">1 Miliar – 3 Miliar</option>
                      <option value="3m+">3 Miliar+</option>
                    </select>
                  </div>
                </ScrollReveal>
                
                <ScrollReveal delay={0.3}>
                  <div>
                    <label htmlFor="message" className="sr-only">Message</label>
                    <textarea
                      id="message"
                      placeholder="Message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-transparent border-b border-[var(--mist)] py-3 font-['Inter'] text-base text-[var(--charcoal)] placeholder:text-[var(--sage-muted)] focus:outline-none focus:border-[var(--charcoal)] transition-colors duration-300 resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </ScrollReveal>
                
                <ScrollReveal delay={0.35}>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex justify-center items-center gap-2 bg-[var(--charcoal)] text-[var(--ivory)] font-['Inter'] text-sm uppercase tracking-[0.1em] py-4 hover:bg-[var(--deep-plum)] transition-colors duration-300 disabled:opacity-80 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-[var(--ivory)]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </ScrollReveal>
              </form>
            </div>
            
            {/* Info */}
            <div className="md:col-span-2">
              <ScrollReveal delay={0.4}>
                <div className="space-y-8">
                  <div>
                    <h3 className="font-['Inter'] text-base font-semibold text-[var(--charcoal)] mb-3">
                      ID Design Studio
                    </h3>
                    <div className="space-y-1">
                      <p className="font-['Inter'] text-base text-[var(--sage-muted)]">
                        Jl. Kemang Raya No. 45
                      </p>
                      <p className="font-['Inter'] text-base text-[var(--sage-muted)]">
                        Jakarta Selatan, 12730
                      </p>
                      <p className="font-['Inter'] text-base text-[var(--sage-muted)]">
                        Indonesia
                      </p>
                    </div>
                  </div>
                  
                  <div>
                    <a 
                      href="mailto:hello@iddesignstudio.com"
                      className="font-['Inter'] text-base text-[var(--charcoal)] link-underline block mb-1"
                    >
                      hello@iddesignstudio.com
                    </a>
                    <a 
                      href="tel:+622171234567"
                      className="font-['Inter'] text-base text-[var(--charcoal)] link-underline"
                    >
                      +62 21 7123 4567
                    </a>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <a 
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="font-['Inter'] text-sm uppercase text-[var(--sage-muted)] hover:text-[var(--charcoal)] transition-colors duration-300"
                    >
                      Instagram
                    </a>
                    <a 
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="font-['Inter'] text-sm uppercase text-[var(--sage-muted)] hover:text-[var(--charcoal)] transition-colors duration-300"
                    >
                      Behance
                    </a>
                    <a 
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="font-['Inter'] text-sm uppercase text-[var(--sage-muted)] hover:text-[var(--charcoal)] transition-colors duration-300"
                    >
                      LinkedIn
                    </a>
                  </div>
                  
                  <div>
                    <p className="font-['Space_Mono'] text-[13px] text-[var(--sage-muted)]">
                      Mon – Fri, 09:00 – 18:00 WIB
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <img 
          src="/contact-map.jpg" 
          alt="Kemang neighborhood Jakarta"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[var(--charcoal)]/20" />
        
        <div className="absolute bottom-8 left-6 md:left-12">
          <ScrollReveal direction="up">
            <div className="bg-[var(--ivory)] p-6 max-w-[320px]">
              <span className="font-['Inter'] text-sm uppercase tracking-wider text-[var(--sage-muted)] block mb-2">
                Visit the Studio
              </span>
              <p className="font-['Inter'] text-base text-[var(--charcoal)] mb-4">
                By appointment only. We welcome conversations over coffee and blueprints.
              </p>
              <a 
                href="#"
                onClick={(e) => e.preventDefault()}
                className="inline-flex items-center gap-2 font-['Inter'] text-sm text-[var(--charcoal)] link-underline"
              >
                Schedule a visit
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
