import Monogram from './Monogram';
import GoldButton from './GoldButton';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-ink border-b border-gold/30 py-4 px-4 md:px-8" role="banner">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left: Organization name + Nav */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <h1 className="font-heading text-cream text-sm md:text-base leading-relaxed tracking-wide">
            Алтайская краевая общественная организация<br />
            специалистов судебно-технической экспертизы
          </h1>
          {/* Navigation */}
          <nav aria-label="Основная навигация">
            <ul className="flex flex-wrap items-center gap-4 text-xs text-cream/70 font-body">
              <li>
                <Link href="/" className="hover:text-gold transition-colors" aria-current="page">Главная</Link>
              </li>
              <li className="text-gold/30">|</li>
              <li>
                <Link href="/catalog" className="hover:text-gold transition-colors">Каталог экспертиз</Link>
              </li>
              <li className="text-gold/30">|</li>
              <li>
                <Link href="#about" className="hover:text-gold transition-colors">О нас</Link>
              </li>
              <li className="text-gold/30">|</li>
              <li>
                <Link href="#contacts" className="hover:text-gold transition-colors">Контакты</Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Center: Monogram */}
        <div className="flex-shrink-0">
          <Monogram size="md" />
        </div>

        {/* Right: Contacts + CTA */}
        <div className="text-center md:text-right flex flex-col items-center md:items-end gap-2">
          <div className="text-cream-dark text-sm">
            <p>+7 (3852) 226-552</p>
            <p>+7-923-714-10-00</p>
          </div>
          <GoldButton>Задать вопрос эксперту</GoldButton>
        </div>
      </div>
    </header>
  );
}
