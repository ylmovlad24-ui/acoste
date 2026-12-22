import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { expertiseTypes } from "@/data/expertiseTypes";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

interface ExpertisePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return expertiseTypes.map((type) => ({
    slug: type.slug || type.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-zа-яё0-9-]/gi, ""),
  }));
}

export async function generateMetadata({ params }: ExpertisePageProps): Promise<Metadata> {
  const { slug } = await params;
  const expertise = expertiseTypes.find(
    (type) => (type.slug || type.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-zа-яё0-9-]/gi, "")) === slug
  );

  if (!expertise) {
    return {
      title: "Экспертиза не найдена",
    };
  }

  return {
    title: `${expertise.fullName} — АКООСПСТЭ`,
    description: expertise.description,
  };
}

export default async function ExpertisePage({ params }: ExpertisePageProps) {
  const { slug } = await params;
  const expertise = expertiseTypes.find(
    (type) => (type.slug || type.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-zа-яё0-9-]/gi, "")) === slug
  );

  if (!expertise) {
    notFound();
  }

  return (
    <main className="flex-1">
      <Header />

      {/* Header */}
      <header className="bg-gradient-to-b from-burgundy to-burgundy-light py-12 md:py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/catalog" className="text-cream/70 hover:text-gold transition-colors font-body text-sm mb-4 inline-block">
            ← Все роды экспертиз
          </Link>
          <h1 className="emboss text-2xl md:text-4xl text-gold mb-4">
            {expertise.fullName}
          </h1>
          <p className="font-body text-cream/80 text-base md:text-lg">
            №{expertise.number} в перечне приказa Минюста России от 20.04.2023 № 72
          </p>
        </div>
      </header>

      <hr className="dotted-divider max-w-7xl mx-auto" />

      {/* Description */}
      <section className="bg-ink py-12 md:py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="emboss text-xl md:text-2xl text-gold mb-6">Описание</h2>
          <p className="font-body text-cream/80 text-base md:text-lg leading-relaxed">
            {expertise.description}
          </p>
        </div>
      </section>

      {/* Objects of Research */}
      {expertise.objects && expertise.objects.length > 0 && (
        <section className="bg-ink-light py-12 md:py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="emboss text-xl md:text-2xl text-gold mb-6">Объекты исследования</h2>
            <ul className="space-y-3">
              {expertise.objects.map((obj, index) => (
                <li key={index} className="font-body text-cream/80 text-base leading-relaxed flex items-start gap-3">
                  <span className="text-gold mt-1 flex-shrink-0">•</span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Tasks */}
      {expertise.tasks && expertise.tasks.length > 0 && (
        <section className="bg-ink py-12 md:py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="emboss text-xl md:text-2xl text-gold mb-6">Задачи экспертизы</h2>
            <ul className="space-y-4">
              {expertise.tasks.map((task, index) => (
                <li key={index} className="font-body text-cream/80 text-base leading-relaxed flex items-start gap-3">
                  <span className="emboss text-gold/40 text-sm mt-1 flex-shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Questions */}
      {expertise.questions && expertise.questions.length > 0 && (
        <section className="bg-ink-light py-12 md:py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="emboss text-xl md:text-2xl text-gold mb-6">Типовые вопросы, выносимые на экспертизу</h2>
            <ol className="space-y-4">
              {expertise.questions.map((question, index) => (
                <li key={index} className="font-body text-cream/80 text-base leading-relaxed flex items-start gap-3">
                  <span className="emboss text-gold/40 text-sm mt-1 flex-shrink-0">
                    {index + 1}.
                  </span>
                  <span className="italic">"{question}"</span>
                </li>
              ))}
            </ol>
            <p className="font-body text-cream/50 text-xs mt-6">
              Примечание: постановка экспертных задач и формулировка конкретных вопросов должны осуществляться в ходе консультации.
            </p>
          </div>
        </section>
      )}

      {/* Sub-types */}
      {expertise.subTypes && expertise.subTypes.length > 0 && (
        <section className="bg-ink py-12 md:py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="emboss text-xl md:text-2xl text-gold mb-6">Виды экспертизы</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {expertise.subTypes.map((subType, index) => (
                <div key={index} className="dark-card">
                  <p className="font-body text-cream/80 text-sm">{subType}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-gradient-to-b from-burgundy to-burgundy-dark py-12 md:py-16 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h3 className="emboss text-xl md:text-2xl text-gold mb-4">
            Заказать {expertise.name.toLowerCase()} экспертизу
          </h3>
          <p className="font-body text-cream/70 text-sm md:text-base mb-6">
            Свяжитесь с нами для консультации и оформления заявки
          </p>
          <Link href="/" className="gold-button inline-block">
            Задать вопрос эксперту
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
