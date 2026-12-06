// Testo che "scorre" verso l'alto all'hover/focus del genitore con classe "group".
// La copia sotto è nascosta agli screen reader; con "riduci movimento" resta ferma.
export default function RollText({ children, className = '' }) {
  const move = 'transition-transform duration-[320ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none';
  return (
    <span className={`relative inline-flex overflow-hidden align-bottom ${className}`}>
      <span className={`roll-text-primary block group-hover:-translate-y-full group-focus-visible:-translate-y-full ${move}`}>{children}</span>
      <span
        aria-hidden="true"
        className={`roll-text-copy absolute inset-0 block translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0 ${move}`}
      >
        {children}
      </span>
    </span>
  );
}
