import { toRoman } from '@/lib/romanNumerals';

export default function SectionNumber({ number, className = '' }: { number: number; className?: string }) {
  return (
    <span className={`emboss text-2xl md:text-3xl ${className}`}>
      {toRoman(number)}
    </span>
  );
}
