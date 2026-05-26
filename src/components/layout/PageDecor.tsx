/** Grid fixo em toda a página — sem shapes flutuantes. */
export function PageDecor() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      <div className="page-grid absolute inset-0 opacity-[0.45]" />
    </div>
  );
}
