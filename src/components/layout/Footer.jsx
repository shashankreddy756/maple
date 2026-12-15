import Icon from '../ui/Icon'
import { NAV, SITE } from '../../data/site'
import { SERVICES } from '../../data/content'
import { scrollToId, track } from '../../lib/utils'

export default function Footer({ staticMode = false }) {
  return (
    <footer className="relative overflow-hidden bg-white text-[#16163a]">
      {!staticMode && <div className="border-b border-sky-200 bg-sky-100">
        <div className="container-x flex min-h-[170px] flex-col justify-center gap-7 py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <div className="max-w-xl">
            <h2 className="text-[30px] font-black leading-tight tracking-tight sm:text-[38px]">
              Sign up to our news &amp; offers
            </h2>
            <p className="mt-2 text-sm text-[#302b67] sm:text-base">
              Be the first to know about fresh projects, seasonal care tips and exclusive offers!
            </p>
          </div>
          <form
            className="flex w-full max-w-[520px] rounded-full border border-[#dadde3] bg-[#f6f6f6] p-1.5"
            onSubmit={(e) => {
              e.preventDefault()
              const email = new FormData(e.currentTarget).get('newsletter-email')
              const subject = encodeURIComponent('Maple Landscapes updates')
              const body = encodeURIComponent(`Please send news and offers to ${email}.`)
              track('newsletter_request')
              window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`
            }}
          >
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              name="newsletter-email"
              type="email"
              required
              placeholder="email@address.com"
              className="min-w-0 flex-1 rounded-full bg-transparent px-5 text-sm text-[#16163a] outline-none placeholder:text-[#8b8b98]"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-[#00c853] px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-[#00ad47]"
            >
              Sign up
            </button>
          </form>
        </div>
      </div>}

      <div className="container-x">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:gap-x-10 sm:gap-y-12 sm:py-14 lg:grid-cols-[1.55fr_0.65fr_1fr_1fr_1fr] lg:gap-8 lg:py-16">
          <div className="col-span-2 lg:col-span-1">
            <button onClick={() => scrollToId('home')} className="inline-flex items-end gap-2 text-left" aria-label="Maple Landscapes home">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-green-900 text-white">
                <Icon name="Sprout" size={28} />
              </span>
              <span>
                <span className="block text-[25px] font-black leading-none tracking-tight text-green-900">MAPLE</span>
                <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.28em] text-[#697b66]">LANDSCAPES</span>
              </span>
            </button>
            <p className="mt-7 max-w-xs text-sm leading-6 text-[#505d58]">
              Thoughtful green spaces, premium plants and trusted landscape expertise for homes and workplaces.
            </p>
            <h3 className="mt-7 text-xs font-black uppercase tracking-[0.12em] text-[#505d58]">Follow us</h3>
            <div className="mt-3 flex items-center gap-3">
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-[#e2e4e7] bg-white text-[#555d65] shadow-sm transition-transform hover:-translate-y-0.5">
                <Icon name="Instagram" size={16} />
              </a>
              <a href={`mailto:${SITE.email}`} aria-label="Email" className="grid h-10 w-10 place-items-center rounded-full border border-[#e2e4e7] bg-white text-[#555d65] shadow-sm transition-transform hover:-translate-y-0.5">
                <Icon name="Mail" size={16} />
              </a>
              <a href={SITE.phoneHref} aria-label="Call us" className="grid h-10 w-10 place-items-center rounded-full border border-[#e2e4e7] bg-white text-[#555d65] shadow-sm transition-transform hover:-translate-y-0.5">
                <Icon name="Phone" size={16} />
              </a>
            </div>

          </div>

          <nav aria-label="Explore">
            <h3 className="text-xs font-black uppercase tracking-[0.14em] text-[#16163a]">Explore</h3>
            <ul className="mt-7 space-y-4 text-sm text-[#505d58]">
              {NAV.map((n) => (
                <li key={n.id}>
                  <button onClick={() => scrollToId(n.id)} className={staticMode ? '' : 'link-sweep'}>{n.label}</button>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h3 className="text-xs font-black uppercase tracking-[0.14em] text-[#16163a]">Our services</h3>
            <ul className="mt-7 space-y-4 text-sm text-[#505d58]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button onClick={() => scrollToId('services')} className={staticMode ? '' : 'link-sweep'}>{service.title}</button>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="About Maple">
            <h3 className="text-xs font-black uppercase tracking-[0.14em] text-[#16163a]">About Maple</h3>
            <ul className="mt-7 space-y-4 text-sm text-[#505d58]">
              <li><button onClick={() => scrollToId('about')} className={staticMode ? '' : 'link-sweep'}>Our Story</button></li>
              <li><button onClick={() => scrollToId('process')} className={staticMode ? '' : 'link-sweep'}>Our Process</button></li>
              <li><button onClick={() => scrollToId('projects')} className={staticMode ? '' : 'link-sweep'}>Projects</button></li>
              <li><button onClick={() => scrollToId('testimonials')} className={staticMode ? '' : 'link-sweep'}>Testimonials</button></li>
              <li><button onClick={() => scrollToId('contact')} className={staticMode ? '' : 'link-sweep'}>Careers</button></li>
            </ul>
          </nav>

          <nav aria-label="Help and support">
            <h3 className="text-xs font-black uppercase tracking-[0.14em] text-[#16163a]">Help &amp; support</h3>
            <ul className="mt-7 space-y-4 text-sm text-[#505d58]">
              <li><a href={`mailto:${SITE.email}`} className="link-sweep">Help Center</a></li>
              <li><button onClick={() => scrollToId('contact')} className={staticMode ? '' : 'link-sweep'}>Site Visits</button></li>
              <li><a href={SITE.phoneHref} className="link-sweep">Track a Project</a></li>
              <li><button onClick={() => scrollToId('contact')} className={staticMode ? '' : 'link-sweep'}>Contact Support</button></li>
              <li><button onClick={() => scrollToId('faq')} className={staticMode ? '' : 'link-sweep'}>FAQs</button></li>
            </ul>
          </nav>
        </div>

      </div>

      <div className="border-t border-[#dfe1e4] bg-white">
        <div className="container-x flex min-h-[68px] flex-col items-center justify-between gap-4 py-5 text-center text-xs text-[#505d58] sm:flex-row sm:flex-wrap sm:gap-3 sm:text-left lg:flex-nowrap">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Designed for greener living</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:justify-end">
            <button onClick={() => scrollToId('contact')} className="link-sweep">Terms of Service</button>
            <button onClick={() => scrollToId('contact')} className="link-sweep">Privacy Policy</button>
          </div>
        </div>
      </div>

    </footer>
  )
}
