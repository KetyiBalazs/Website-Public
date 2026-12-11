import { Link } from 'react-router-dom'

export default function SpecialRed({ children, to, href, ...props }) {
  if (to) {
    return (
      <Link
        to={to}
        className="inline-flex w-fit items-center rounded-full border-transparent bg-[var(--button-red)] px-4 py-2 text-[length:var(--font-14)] leading-[var(--font-22)] text-[var(--button-ref-text)]! transition-colors hover:bg-[var(--button-red-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text)]"
        {...props}
      >
        {children}
      </Link>
    )
  }

  return (
    <a
      href={href}
      className="inline-flex w-fit items-center rounded-full border-transparent bg-[var(--button-red)] px-4 py-2 text-[length:var(--font-14)] leading-[var(--font-22)] text-[var(--button-ref-text)]! transition-colors hover:bg-[var(--button-red-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text)]"
      {...props}
    >
      {children}
    </a>
  )
}
