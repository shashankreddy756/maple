import Reveal, { Stagger, staggerItem } from '../ui/Reveal'
import Icon from '../ui/Icon'
import { motion } from 'framer-motion'
import { PROJECTS } from '../../data/content'
import { SITE } from '../../data/site'

// Static data now. Swap PROJECTS for an Instagram API/feed fetch when ready.
export default function SocialFeed() {
  const posts = PROJECTS.slice(0, 6)
  return (
    <section className="section-pad">
      <div className="container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">On Instagram</p>
            <h2 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-semibold">Daily green inspiration.</h2>
          </div>
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-bold text-amber-600 link-sweep">
            <Icon name="Instagram" size={18} /> Follow us
          </a>
        </Reveal>

        <Stagger className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" gap={0.07}>
          {posts.map((p) => (
            <motion.a
              key={p.id}
              variants={staggerItem}
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-square overflow-hidden rounded-2xl"
              aria-label={`View ${p.title} on Instagram`}
            >
              <img src={p.img} alt={p.title} width="400" height="400" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <span className="absolute inset-0 grid place-items-center bg-green-900/60 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Icon name="Instagram" size={26} />
              </span>
            </motion.a>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
