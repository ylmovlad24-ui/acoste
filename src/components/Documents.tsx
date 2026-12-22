import { toRoman } from '@/lib/romanNumerals';

const documents = [
  {
    title: 'Свидетельство о регистрации',
    description: 'Документ, подтверждающий государственную регистрацию организации'
  },
  {
    title: 'Положение об организации',
    description: 'Уставной документ, определяющий цели и порядок деятельности'
  },
  {
    title: 'Квалификационные аттестаты',
    description: 'Аттестаты экспертов, подтверждающие их квалификацию'
  }
];

export default function Documents() {
  return (
    <section className="bg-ink py-16 md:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-12">
          <span className="emboss text-2xl md:text-3xl text-gold">{toRoman(6)}</span>
          <h2 className="emboss text-2xl md:text-3xl text-gold">Документы и статус</h2>
        </div>

        {/* Document cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {documents.map((doc, index) => (
            <div 
              key={index} 
              className="double-border p-6 bg-ink-light/50"
              style={{
                transform: index === 1 ? 'rotate(-1deg)' : index === 2 ? 'rotate(1deg)' : 'none'
              }}
              tabIndex={0}
              role="article"
              aria-label={doc.title}
            >
              <h3 className="font-heading text-gold text-lg mb-3">
                {doc.title}
              </h3>
              <p className="font-body text-cream/70 text-sm leading-relaxed">
                {doc.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
