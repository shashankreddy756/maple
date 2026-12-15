import { IMG, waLink } from '../../data/site'
import Icon from '../ui/Icon'

const designElements = [
  {
    number: '01',
    title: 'Space planning',
    text: 'A practical layout shaped around how you move, relax and spend time outdoors.',
  },
  {
    number: '02',
    title: 'Hardscape',
    text: 'Paths, edges and built features that give the garden structure and purpose.',
  },
  {
    number: '03',
    title: 'Planting',
    text: 'A considered mix of plants selected to suit the setting and Hyderabad climate.',
  },
  {
    number: '04',
    title: 'Lighting & irrigation',
    text: 'Useful finishing details that help the garden work beautifully day and night.',
  },
]

export default function LandscapingPage() {
  const enquiry = waLink('Hi Maple Landscapes, I would like to know more about Landscaping.')

  return (
    <div className="bg-white text-green-950">
      <section className="grid min-h-[62svh] overflow-hidden lg:min-h-[560px] lg:grid-cols-[1fr_1fr]">
        <div className="flex items-center px-5 py-16 sm:px-8 lg:px-12">
          <div className="mx-auto w-full max-w-xl">
            <a href="/#services" className="inline-flex items-center gap-2 text-sm font-semibold text-green-900">
              <Icon name="ArrowRight" size={16} className="rotate-180" /> All services
            </a>
            <div className="mt-10">
              <p className="eyebrow"><Icon name="Trees" size={15} /> Maple Landscapes service</p>
              <h1 className="mt-4 font-serif text-[clamp(2.8rem,5.5vw,5.25rem)] font-semibold leading-[0.96] tracking-[-0.045em]">Landscaping, <span className="italic text-amber-600">made for living.</span></h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600 sm:text-xl">
                Gardens designed around how you actually live, from terraces to lawns.
              </p>
              <p className="mt-4 max-w-xl leading-relaxed text-stone-600">
                Concept-to-completion landscape design: layout, hardscape, planting, lighting and irrigation, built for Hyderabad’s climate.
              </p>
              <a href={enquiry} target="_blank" rel="noreferrer" className="btn btn-primary mt-8">
                Enquire about this service <Icon name="ArrowUpRight" size={18} />
              </a>
            </div>
          </div>
        </div>
        <img src={IMG.landscape} alt="A landscaped outdoor garden by Maple Landscapes" className="min-h-[320px] w-full object-cover lg:min-h-full" fetchPriority="high" />
      </section>

      <section className="section-pad bg-[#f8f8f4]">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">From first sketch to final planting</p>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight sm:text-5xl">A garden that feels like yours.</h2>
            <p className="mt-5 leading-relaxed text-stone-600">
              Every landscape brings together the shape of the space, the way it will be used and the details that help it thrive. We plan these elements as one considered design.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {designElements.map((element) => (
              <article key={element.number} className="rounded-3xl border border-green-900/10 bg-white p-6 sm:p-7">
                <p className="text-xs font-bold tracking-[0.18em] text-amber-600">{element.number}</p>
                <h3 className="mt-5 font-serif text-2xl font-semibold">{element.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">{element.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-green-900 px-5 py-10 text-white sm:px-8 sm:py-12 lg:px-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow !text-green-200">Let’s plan your garden</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">Ready to shape your outdoor space?</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/75 sm:text-base">Tell us what you have in mind and we’ll help you plan the next step.</p>
          </div>
          <a href={enquiry} target="_blank" rel="noreferrer" className="btn !shrink-0 !bg-stone-50 !text-green-900 !transition-none">
            Enquire about landscaping <Icon name="ArrowUpRight" size={18} />
          </a>
        </div>
      </section>
    </div>
  )
}
