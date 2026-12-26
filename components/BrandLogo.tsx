export function BrandLogo({ className = '' }: { className?: string }) {
  return (
    <span aria-hidden className={`inline-flex shrink-0 items-center gap-2.5 ${className}`}>
      <img src="/zaibi-mark.svg" alt="" width={40} height={40} className="h-10 w-10 shrink-0" />
      <span className="font-display text-[1.45rem] font-black leading-none tracking-[-0.065em] text-ink">
        zaibi<span className="text-doc">tools</span><span className="text-brand-mint">.</span>
      </span>
    </span>
  );
}
