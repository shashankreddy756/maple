import { MARQUEE } from '../../data/content'
import Icon from '../ui/Icon'

export default function Marquee() {
  const row = [...MARQUEE, ...MARQUEE]
  return (
    <div className="group overflow-hidden bg-green-900 py-5 text-green-200" aria-label="Plants we work with">
      <div className="flex w-max animate-marquee gap-10 group-hover:[animation-play-state:paused]">
        {row.concat(row).map((m, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-serif text-2xl italic sm:text-3xl" aria-hidden={i >= MARQUEE.length}>
            {m} <Icon name="Leaf" size={20} className="text-amber-600" />
          </span>
        ))}
      </div>
    </div>
  )
}
