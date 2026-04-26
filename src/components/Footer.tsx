
export default function Footer() {
  return (
    <footer>
      {/* Top Tier */}
      <div className="bg-[var(--charcoal)] py-12 md:py-16">
        <div className="container-narrow flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="font-['Space_Mono'] text-[13px] text-[var(--ivory)] uppercase tracking-wide">
            DESIGNING SPACES. DEFINING POSSIBILITIES.
          </p>
          
          <p className="font-['Inter'] text-sm text-[var(--mist)] max-w-[400px] text-center">
            Kami merancang ruang, menciptakan nilai, dan membuka kemungkinan tanpa batas.
          </p>
          
          <div className="flex items-center gap-6">
            <a 
              href="#" 
              className="font-['Inter'] text-sm uppercase text-[var(--bone)] link-underline"
              onClick={(e) => e.preventDefault()}
            >
              Instagram
            </a>
            <a 
              href="#" 
              className="font-['Inter'] text-sm uppercase text-[var(--bone)] link-underline"
              onClick={(e) => e.preventDefault()}
            >
              Behance
            </a>
            <a 
              href="#" 
              className="font-['Inter'] text-sm uppercase text-[var(--bone)] link-underline"
              onClick={(e) => e.preventDefault()}
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
      
      {/* Bottom Tier */}
      <div className="bg-[var(--void-black)] py-4">
        <div className="container-narrow flex items-center justify-between">
          <span className="font-['Inter'] text-xs text-[var(--sage-muted)]">
            ID Design Studio
          </span>
          <span className="font-['Space_Mono'] text-xs text-[var(--sage-muted)]">
            &copy; 2025
          </span>
        </div>
      </div>
    </footer>
  )
}
