export default function SectionLabel({ children, className = '' }) {
  return (
    <span className={`inline-block border border-white/10 rounded-full px-4 py-2 text-sm text-gray-300 ${className}`}>
      {children}
    </span>
  );
}
