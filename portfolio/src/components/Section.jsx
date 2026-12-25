export default function Section({ id, title, note, className, block = false, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`gutter py-section ${className}`}>
      <div className="page flex flex-col gap-[clamp(28px,4vw,52px)]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2
            id={`${id}-title`}
            className={`wide-xl text-[clamp(36px,5vw,64px)] font-bold leading-none tracking-[-0.02em] ${
              block ? 'rounded-lg bg-lime px-[0.24em] pb-[0.14em] pt-[0.1em] text-ink' : 'text-lime'
            }`}
          >
            {title}
          </h2>
          {note && <p className="max-w-[56ch] text-[17px] text-[#c4c6ca]">{note}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
