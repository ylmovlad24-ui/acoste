import { contacts } from '@/data/contacts';

export default function Contacts() {
  return (
    <section id="contacts" className="bg-ink py-16 md:py-24 px-4" aria-labelledby="contacts-heading">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Contact info */}
        <div>
          <h2 id="contacts-heading" className="emboss text-2xl md:text-3xl text-gold mb-8">
            Контакты
          </h2>
          
          <div className="space-y-6 font-body">
            <div>
              <h3 className="text-gold/60 text-xs uppercase tracking-wider mb-2">Адрес</h3>
              <p className="text-cream text-lg">{contacts.address}</p>
            </div>
            
            <div>
              <h3 className="text-gold/60 text-xs uppercase tracking-wider mb-2">Телефон</h3>
              <p className="text-cream text-lg">
                <a href={`tel:${contacts.phone}`} className="hover:text-gold transition-colors">{contacts.phone}</a>
              </p>
              <p className="text-cream/70">
                <a href={`tel:${contacts.mobile}`} className="hover:text-gold transition-colors">{contacts.mobile}</a>
              </p>
            </div>
            
            <div>
              <h3 className="text-gold/60 text-xs uppercase tracking-wider mb-2">График приёма</h3>
              <p className="text-cream text-lg">{contacts.schedule}</p>
            </div>
          </div>
        </div>

        {/* Right: Map placeholder */}
        <div className="bg-ink-light border border-gold/20 min-h-[300px] flex items-center justify-center" role="img" aria-label="Карта расположения: г. Барнаул, ул. Максима Горького, 20">
          <div className="text-center">
            {/* Simple map placeholder with gold marker */}
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto mb-4">
              <circle cx="40" cy="40" r="35" stroke="#C9A24B" strokeWidth="1" fill="none" />
              <circle cx="40" cy="40" r="25" stroke="#C9A24B" strokeWidth="0.5" fill="none" />
              <path d="M40 15 C30 15 25 25 25 35 C25 50 40 65 40 65 C40 65 55 50 55 35 C55 25 50 15 40 15Z" stroke="#C9A24B" strokeWidth="1.5" fill="none" />
              <circle cx="40" cy="35" r="8" fill="#C9A24B" />
            </svg>
            <p className="text-cream/50 text-sm">Карта расположения</p>
            <p className="text-cream/40 text-xs mt-1">г. Барнаул, ул. Максима Горького, 20</p>
          </div>
        </div>
      </div>
    </section>
  );
}
