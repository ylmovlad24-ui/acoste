import Link from 'next/link';
import { toRoman } from '@/lib/romanNumerals';
import { expertiseTypes } from '@/data/expertiseTypes';
import { expertiseCategories } from '@/data/expertiseCategories';
import Monogram from '@/components/Monogram';
import DottedDivider from '@/components/DottedDivider';

function getSlug(type: typeof expertiseTypes[0]): string {
  return type.slug || type.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-zа-яё0-9-]/gi, '');
}

export default function Catalog() {
  return (
    <main className="flex-1">
      {/* Header */}
      <header className="bg-ink border-b border-gold/30 py-4 px-4 md:px-8" role="banner">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <Link href="/" className="text-cream hover:text-gold transition-colors font-body text-sm">
            ← На главную
          </Link>
          <Monogram size="sm" />
          <h1 className="emboss text-lg text-gold">Каталог экспертиз</h1>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-b from-burgundy to-burgundy-light py-12 md:py-16 px-4 text-center">
        <h2 className="emboss text-2xl md:text-4xl mb-4">Роды судебных экспертиз</h2>
        <p className="font-body text-cream/70 max-w-2xl mx-auto text-sm md:text-base">
          Полный перечень родов судебных экспертиз в соответствии с приказом Минюста России от 20.04.2023 № 72
          (в ред. от 14.10.2026 № 288)
        </p>
      </section>

      <DottedDivider />

      {/* Disclaimer */}
      <section className="bg-ink-light py-6 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="font-body text-cream/60 text-xs md:text-sm leading-relaxed">
            Примечание: группировка приведена для удобства навигации. Классификация родов судебных экспертиз — 
            по перечню, утверждённому приказом Минюста России от 20.04.2023 № 72. 
            <Link href="https://minjust.gov.ru" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-light underline ml-1">
              Перейти на сайт Минюста России
            </Link>
          </p>
        </div>
      </section>

      {/* Categorized catalog */}
      <section className="bg-ink py-16 md:py-24 px-4" aria-label="Каталог родов экспертиз по категориям">
        <div className="max-w-7xl mx-auto">
          {expertiseCategories.map((category, catIndex) => (
            <div key={catIndex} className="mb-16 last:mb-0">
              {/* Category header */}
              <div className="mb-8 pb-4 border-b border-gold/20">
                <h3 className="emboss text-xl md:text-2xl text-gold mb-2">
                  {category.name}
                </h3>
                <p className="font-body text-cream/60 text-sm">
                  {category.description}
                </p>
              </div>

              {/* Cards grid for category */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.typeNumbers.map((num) => {
                  const type = expertiseTypes.find(t => t.number === num);
                  if (!type) return null;
                  return (
                    <div key={type.number} className="dark-card relative group" tabIndex={0} role="article" aria-label={`${type.fullName}`}>
                      {/* Roman numeral */}
                      <div className="absolute top-3 right-3 text-gold/50 text-xs group-hover:text-gold/70 transition-colors">
                        №{toRoman(type.number)}
                      </div>

                      {/* Number badge */}
                      <div className="inline-block text-gold/60 text-xs mb-3 px-2 py-1 border border-gold/30">
                        {type.number}
                      </div>

                      {/* Title */}
                      <h4 className="font-heading text-gold text-base md:text-lg mb-3 leading-tight">
                        {type.fullName}
                      </h4>

                      {/* Description */}
                      <p className="font-body text-cream/70 text-sm leading-relaxed mb-4">
                        {type.description}
                      </p>

                      {/* Sub-types */}
                      {type.subTypes && type.subTypes.length > 0 && (
                        <div className="border-t border-gold/20 pt-3 mt-3">
                          <p className="font-body text-gold/60 text-xs uppercase tracking-wider mb-2">Виды экспертизы:</p>
                          <ul className="space-y-1">
                            {type.subTypes.map((subType, idx) => (
                              <li key={idx} className="font-body text-cream/60 text-xs leading-relaxed">
                                • {subType}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Link to detail page */}
                      <div className="mt-4">
                        <Link
                          href={`/expertise/${getSlug(type)}`}
                          className="text-gold hover:text-gold-light text-sm font-body transition-colors block"
                          aria-label={`Подробнее о ${type.fullName}`}
                        >
                          Подробнее →
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}

import Footer from '@/components/Footer';
