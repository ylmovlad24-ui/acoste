import Monogram from './Monogram';
import { contacts } from '@/data/contacts';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gold/30 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Monogram */}
          <div className="flex-shrink-0">
            <Monogram size="sm" />
          </div>

          {/* Right: Organization details */}
          <div className="text-center md:text-right">
            <p className="font-heading text-cream/60 text-sm leading-relaxed">
              {contacts.fullName}
            </p>
            <div className="font-body text-cream/40 text-xs mt-3 space-y-1">
              <p>ИНН: {contacts.inn}</p>
              <p>КПП: {contacts.kpp}</p>
              <p>Дата образования: {contacts.foundedDate}</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-gold/10 text-center">
          <p className="font-body text-cream/30 text-xs">
            © 2002–2026 АКОСТЭ. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
}
