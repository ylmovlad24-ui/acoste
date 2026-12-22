import DottedDivider from './DottedDivider';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-burgundy to-burgundy-light min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background texture overlay */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A24B' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <h2 className="emboss text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          Независимая судебная экспертиза<br />в Алтайском крае
        </h2>
        <p className="font-body text-cream/80 text-base md:text-lg max-w-2xl mx-auto">
          Профессиональные экспертные исследования. Соответствие приказу Минюста России № 72.
        </p>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <DottedDivider />
        </div>
      </div>
    </section>
  );
}
