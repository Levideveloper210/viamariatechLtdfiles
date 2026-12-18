export default function SectionHeading({ eyebrow, title, text, dark = false, align = 'center' }) {
  const alignment = align === 'left' ? 'text-left' : 'mx-auto text-center'
  return (
    <div className={`max-w-3xl ${alignment}`}>
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-solar-600">{eyebrow}</p>
      <h2
        className={`mt-3 font-display text-3xl font-extrabold leading-tight sm:text-4xl ${
          dark ? 'text-white' : 'text-navy-900'
        }`}
      >
        {title}
      </h2>
      {text ? (
        <p className={`mt-4 text-base leading-7 ${dark ? 'text-blue-100' : 'text-slate-600'}`}>{text}</p>
      ) : null}
    </div>
  )
}
