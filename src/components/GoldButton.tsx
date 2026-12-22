export default function GoldButton({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <button className="gold-button" onClick={onClick}>
      {children}
    </button>
  );
}
