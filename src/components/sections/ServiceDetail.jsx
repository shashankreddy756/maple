import { SERVICES } from '../../data/content'
import { waLink } from '../../data/site'
import Icon from '../ui/Icon'
import VerticalGardenPage from './VerticalGardenPage'
import LandscapingPage from './LandscapingPage'

export default function ServiceDetail({ id }) {
  if (id === 'vertical') return <VerticalGardenPage />
  if (id === 'landscaping') return <LandscapingPage />

  const service = SERVICES.find((item) => item.id === id)

  if (!service) {
    return (
      <section className="container-x section-pad">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold">Service not found</h1>
        <a href="/#services" className="mt-6 inline-flex items-center gap-2 text-amber-600">Back to services <Icon name="ArrowRight" size={18} /></a>
      </section>
    )
  }

  const enquiry = waLink(`Hi Maple Landscapes, I would like to know more about ${service.title}.`)

  return (
    <section className="min-h-[75vh] bg-white px-5 pb-20 pt-28 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <a href="/#services" className="inline-flex items-center gap-2 text-sm font-semibold text-green-900 transition-colors hover:text-amber-600">
          <Icon name="ArrowRight" size={16} className="rotate-180" /> Back to services
        </a>
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow"><Icon name={service.icon} size={15} /> Maple Landscapes service</p>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-semibold">{service.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-stone-600">{service.blurb}</p>
            <p className="mt-4 leading-relaxed text-stone-600">{service.detail}</p>
            <a href={enquiry} target="_blank" rel="noreferrer" className="btn btn-primary mt-8">
              Enquire about this service <Icon name="ArrowUpRight" size={18} />
            </a>
          </div>
          <img src={service.img} alt={`${service.title} by Maple Landscapes`} className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl" />
        </div>
      </div>
    </section>
  )
}
