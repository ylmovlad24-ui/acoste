import Link from 'next/link';
import { toRoman } from '@/lib/romanNumerals';
import { expertiseTypes } from '@/data/expertiseTypes';

export default function ExpertiseDirections() {
  // Показываем первые 8 родов на главной
  const displayedTypes = expertiseTypes.slice(0, 8);

  return (
    <section className="bg-ink py-16 md:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-12">
          <span className="emboss text-2xl md:text-3xl text-gold">{toRoman(4)}</span>
          <h2 className="emboss text-2xl md:text-3xl text-gold">Направления экспертиз</h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {displayedTypes.map((type) => (
            <div key={type.number} className="dark-card relative">
              {/* Roman numeral in corner */}
              <div className="absolute top-4 right-4 text-gold/50 text-sm">
                {toRoman(type.number)}
              </div>
              
              {/* Card content */}
              <h3 className="font-heading text-gold text-lg mb-3 leading-tight">
                {type.fullName}
              </h3>
              <p className="font-body text-cream/70 text-sm leading-relaxed">
                {type.description}
              </p>
            </div>
          ))}
        </div>

        {/* Link to full catalog */}
        <div className="text-center">
          <Link 
            href="/catalog"
            className="gold-button inline-block"
          >
            Все роды экспертиз
          </Link>
        </div>
      </div>
    </section>
  );
}
