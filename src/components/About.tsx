export default function About({ id }: { id?: string }) {
  return (
    <section id={id} className="bg-cream text-text-dark py-16 md:py-24 px-4" aria-labelledby="about-heading">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left: Manifesto */}
        <div>
          <h2 id="about-heading" className="emboss text-2xl md:text-3xl mb-8 text-burgundy">
            О организации
          </h2>
          <div className="font-body space-y-4 text-lg leading-relaxed">
            <p>
              Алтайская краевая общественная организация специалистов судебно-технической экспертизы — 
              профессиональное объединение экспертов, осуществляющих независимые судебные экспертизы 
              в Алтайском крае.
            </p>
            <p>
              Наша организация обеспечивает высокое качество экспертных исследований, проводя их 
              в строгом соответствии с требованиями законодательства Российской Федерации и 
              методическими рекомендациями Минюста России.
            </p>
            <p>
              Мы специализируемся на проведении товароведческих, автотехнических, строительно-технических 
              и других родов судебных экспертиз, привлекая для сложных исследований ведущих 
              специалистов отрасли.
            </p>
          </div>
        </div>

        {/* Right: Numbers */}
        <div className="space-y-8">
          <div className="border-l-2 border-gold pl-6">
            <div className="emboss text-5xl md:text-6xl text-burgundy mb-2">2002</div>
            <div className="font-body text-text-dark/70 text-sm uppercase tracking-wider">Год основания</div>
          </div>
          <div className="border-l-2 border-gold pl-6">
            <div className="emboss text-5xl md:text-6xl text-burgundy mb-2">5000+</div>
            <div className="font-body text-text-dark/70 text-sm uppercase tracking-wider">Выполненных экспертиз</div>
          </div>
          <div className="border-l-2 border-gold pl-6">
            <div className="emboss text-5xl md:text-6xl text-burgundy mb-2">50+</div>
            <div className="font-body text-text-dark/70 text-sm uppercase tracking-wider">Аттестованных экспертов</div>
          </div>
        </div>
      </div>
    </section>
  );
}
