import { useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import MagneticButton from '../ui/MagneticButton'
import { GIFTS } from '../../data/content'
import { waLink } from '../../data/site'
import { track } from '../../lib/utils'

export default function Gifting() {
  const [emblaRef] = useEmblaCarousel({ align: 'start', dragFree: true })
  const [qty, setQty] = useState(25)
  const [company, setCompany] = useState('Your Company')
  const [note, setNote] = useState('Thank you for growing with us.')

  const msg = `Hi Maple Landscapes! I'd like a bulk corporate gifting quote for ${qty} plants. Company: ${company}. Card message: "${note}"`

  return (
    <section id="gifting" className="relative overflow-hidden bg-green-900 py-20 text-white sm:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow !text-green-300">Corporate plant gifting</p>
            <h2 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-semibold">Gifts that keep growing on their desks.</h2>
            <p className="mt-4 text-lg sm:text-xl text-white/75">
              Festivals, onboarding, client thank-yous. Branded cards, premium planters and doorstep delivery across Hyderabad.
            </p>

            <div className="mt-8 space-y-5 rounded-3xl bg-white/5 p-6">
              <div>
                <label htmlFor="qty" className="flex justify-between text-sm font-bold uppercase tracking-widest text-green-300">
                  Quantity <span className="text-white">{qty}</span>
                </label>
                <input id="qty" type="range" min="10" max="500" step="5" value={qty} onChange={(e) => setQty(+e.target.value)} className="mt-3 w-full accent-amber-600" />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="co" className="text-xs font-bold uppercase tracking-widest text-green-300">Company name</label>
                  <input id="co" value={company} onChange={(e) => setCompany(e.target.value)} maxLength={28} className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm outline-none focus:border-green-300" />
                </div>
                <div>
                  <label htmlFor="nt" className="text-xs font-bold uppercase tracking-widest text-green-300">Card message</label>
                  <input id="nt" value={note} onChange={(e) => setNote(e.target.value)} maxLength={60} className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm outline-none focus:border-green-300" />
                </div>
              </div>
            </div>
          </Reveal>

          <div className="space-y-8 lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex gap-5">
                  {GIFTS.map((g) => (
                    <figure key={g.name} className="min-w-0 shrink-0 basis-[70%] sm:basis-[44%]" data-cursor="Drag">
                      <img src={g.img} alt={g.name} width="800" height="800" loading="lazy" className="aspect-square w-full rounded-3xl object-cover" draggable="false" />
                      <figcaption className="mt-3">
                        <p className="font-serif text-xl">{g.name}</p>
                        <p className="text-sm text-green-300">{g.price}</p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="flex flex-col items-center gap-6 rounded-3xl bg-stone-50 p-6 text-green-900 sm:flex-row">
                <div className="w-full max-w-[220px] shrink-0 rotate-[-2deg] rounded-2xl bg-white p-4 shadow-md">
                  <p className="font-serif text-lg font-semibold">{company || 'Your Company'}</p>
                  <div className="my-2 h-px bg-green-900/15" />
                  <p className="text-sm italic text-green-900/70">“{note || 'Your message'}”</p>
                  <Icon name="Leaf" size={18} className="mt-3 text-amber-600" />
                </div>
                <div>
                  <p className="font-serif text-2xl font-semibold">Your custom card preview</p>
                  <p className="mt-1 text-green-900/70">Bulk of {qty}? We’ll quote with delivery and packaging.</p>
                  <MagneticButton href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="mt-4" onClick={() => track('gifting_quote', { qty })}>
                    Request bulk quote
                  </MagneticButton>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
