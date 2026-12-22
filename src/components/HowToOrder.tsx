import { toRoman } from '@/lib/romanNumerals';

const steps = [
  {
    number: 1,
    title: 'Заявка',
    description: 'Подача заявки на проведение экспертизы'
  },
  {
    number: 2,
    title: 'Определение задания и объекта',
    description: 'Определение задания и объекта экспертизы'
  },
  {
    number: 3,
    title: 'Производство',
    description: 'Производство экспертизы'
  },
  {
    number: 4,
    title: 'Заключение',
    description: 'Выдача заключения'
  }
];

export default function HowToOrder() {
  return (
    <section className="bg-ink-light py-16 md:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-12">
          <span className="emboss text-2xl md:text-3xl text-gold">{toRoman(5)}</span>
          <h2 className="emboss text-2xl md:text-3xl text-gold">Как заказать экспертизу</h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Step number */}
              <div className="emboss text-4xl md:text-5xl text-gold/30 mb-4">
                {toRoman(step.number)}
              </div>
              
              {/* Title */}
              <h3 className="font-heading text-gold text-xl mb-3">
                {step.title}
              </h3>
              
              {/* Description */}
              <p className="font-body text-cream/70 text-sm leading-relaxed">
                {step.description}
              </p>

              {/* Vertical divider (except last) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute right-0 top-0 bottom-0 w-px bg-gold/40 transform translate-x-1/2" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
