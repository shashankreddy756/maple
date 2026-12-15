import { IMG, waLink } from '../../data/site'
import Icon from '../ui/Icon'

const systems = [
  {
    title: 'Living walls',
    text: 'A layered planting feature that brings greenery to a blank wall. We plan the plant mix around the available light and the character of your space.',
    img: IMG.verticalOne,
    alt: 'Lush vertical garden installation',
  },
  {
    title: 'Green feature walls',
    text: 'Make an entrance, patio or shared space feel more alive with a custom planted focal point designed to suit its setting.',
    img: IMG.verticalTwo,
    alt: 'Custom green feature wall installation',
  },
  {
    title: 'Compact vertical gardens',
    text: 'Bring plants into smaller homes and balconies by using wall space thoughtfully, with a layout that is easy to enjoy and care for.',
    img: IMG.vertical,
    alt: 'Compact vertical garden project',
  },
]

export default function VerticalGardenPage() {
  const enquiry = waLink('Hi Maple Landscapes, I would like to plan a vertical garden for my space.')

  return (
    <div className="bg-white text-green-900">
      <section className="grid min-h-[62svh] overflow-hidden bg-white lg:h-[560px] lg:min-h-0 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="flex items-center px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
          <div className="mx-auto w-full max-w-xl">
          <a href="/#services" className="inline-flex items-center gap-2 text-sm font-semibold text-green-900">
            <Icon name="ArrowRight" size={16} className="rotate-180" /> All services
          </a>
          <div className="mt-10">
            <p className="eyebrow"><Icon name="Leaf" size={15} /> Vertical green</p>
            <h1 className="mt-4 font-serif text-[clamp(2.8rem,5.5vw,5.25rem)] font-semibold leading-[0.96] tracking-[-0.045em]">
              Living walls.<br /><span className="italic text-amber-600">Made to thrive.</span>
            </h1>
            <img
            src={IMG.verticalTwo}
            alt="A lush vertical garden installation with built-in planters"
            className="mt-7 block aspect-[16/9] w-full rounded-2xl object-cover shadow-md lg:hidden"
            fetchpriority="high"
            />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600 sm:text-xl">
              Turn an empty wall into a vibrant garden with a considered plant palette, a smart layout and care planned for your space.
            </p>
            <a href={enquiry} target="_blank" rel="noreferrer" className="btn btn-primary mt-8 hover:!bg-green-950">
              Plan your vertical garden <Icon name="ArrowUpRight" size={18} />
            </a>
          </div>
          </div>
        </div>
        <img src={IMG.verticalTwo} alt="A lush vertical garden installation with built-in planters" className="hidden min-h-[320px] w-full object-cover lg:relative lg:left-[-12px] lg:block lg:min-h-full lg:w-[calc(100%+12px)]" fetchpriority="high" />
      </section>

      <section className="section-pad">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <figure className="relative max-w-[460px]">
            <img src={IMG.verticalOne} alt="Maple Landscapes outdoor vertical garden project" className="aspect-[5/4] w-full rounded-3xl object-cover" loading="lazy" />
            <figcaption className="absolute bottom-4 left-4 rounded-full bg-stone-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-green-900 sm:bottom-6 sm:left-6">
              Designed for your space
            </figcaption>
          </figure>
          <div>
            <p className="eyebrow">A little more green</p>
            <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-semibold">The art of growing upwards.</h2>
            <p className="mt-6 text-lg leading-relaxed text-stone-600">
              In a city, every square metre matters. Vertical gardens make use of walls and other upright surfaces to bring plants into balconies, homes and workplaces without filling the floor with pots.
            </p>
            <p className="mt-4 leading-relaxed text-stone-600">
              Maple Landscapes plans each installation around the wall, available light and the way you want to use the space. We can help with plant selection, layout, irrigation and ongoing care.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">Find the right approach</p>
            <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-semibold">A vertical garden for your kind of space.</h2>
            <p className="mt-4 leading-relaxed text-stone-600">From a compact balcony to a statement wall, we shape the design around your plants, light and everyday routine.</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {systems.map((system, index) => (
              <article key={system.title} className="overflow-hidden rounded-3xl border border-green-900/10 bg-stone-50 text-green-900">
                <img src={system.img} alt={system.alt} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                <div className="p-6 sm:p-7">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-600">0{index + 1}</p>
                  <h3 className="mt-3 font-serif text-2xl font-semibold">{system.title}</h3>
                  <p className="mt-3 leading-relaxed text-stone-600">{system.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-green-900 px-5 py-6 text-white sm:px-8 sm:py-8 lg:px-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div className="max-w-2xl">
            <p className="eyebrow !text-green-200">Let’s grow upwards</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">Have a wall in mind?</h2>
            <p className="mt-3 leading-relaxed text-white/75">Tell us about your space and we’ll help you explore a vertical garden that fits.</p>
          </div>
          <a href={enquiry} target="_blank" rel="noreferrer" className="btn !shrink-0 !px-5 !py-3 !text-sm !bg-stone-50 !text-green-900 !transition-none">
            Talk to our team <Icon name="ArrowUpRight" size={16} />
          </a>
        </div>
      </section>
    </div>
  )
}
