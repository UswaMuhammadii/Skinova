import { Link } from 'react-router-dom'
import { Logo } from '../brand/Logo.tsx'
import { Container } from './Container.tsx'

const columns = [
  {
    title: 'Explore',
    links: [
      { to: '/explore', label: 'Skincare library' },
      { to: '/ingredients', label: 'Ingredients' },
      { to: '/concerns', label: 'Skin concerns' },
      { to: '/compatibility', label: 'Compatibility' },
    ],
  },
  {
    title: 'Studio',
    links: [
      { to: '/assistant', label: 'AI assistant' },
      { to: '/profile', label: 'Skin profile' },
      { to: '/routine', label: 'Routine builder' },
      { to: '/products', label: 'Sample products' },
    ],
  },
  {
    title: 'Company',
    links: [{ to: '/about', label: 'About Skinova' }],
  },
]

export function Footer() {
  return (
    <footer className="mt-8 border-t border-sage-deep/10 bg-paper/70">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            A skincare companion for learning ingredients, concerns, and routines. Developed by Tech 7 AI Solutions.
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <p className="text-xs font-semibold tracking-[0.18em] text-sage uppercase">{column.title}</p>
            <ul className="mt-4 space-y-2">
              {column.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-ink-soft hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <Container className="flex flex-col gap-2 border-t border-sage-deep/10 py-5 text-xs leading-relaxed text-muted sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Skinova · Tech 7 AI Solutions</p>
        <p>Educational prototype. Not medical advice. No live AI model is connected.</p>
      </Container>
    </footer>
  )
}
