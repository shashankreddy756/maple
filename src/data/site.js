import hero from '../assets/hero.jpg'
import about from '../assets/about.jpg'
import vertical from '../assets/vertical.png'
import balcony from '../assets/balcony.png'
import indoor from '../assets/indoor.png'
import landscape from '../assets/landscape.png'
import gifting from '../assets/gifting.png'
import before from '../assets/before.png'
import after from '../assets/after.png'
import g1 from '../assets/g1.jpg'
import g2 from '../assets/g2.jpg'
import g3 from '../assets/g3.jpg'
import g4 from '../assets/g4.jpg'
import g5 from '../assets/g5.jpg'
import g6 from '../assets/g6.jpg'
import restaurant from '../assets/restaurant.png'
// Central place for contact details and site-wide constants.
// TODO: replace placeholders with real details.
export const SITE = {
  name: 'Maple Landscapes',
  founder: 'Vaishnavi Patwari',
  phone: '+91 79934 64462',
  phoneHref: 'tel:+917993464462',
  whatsapp: '917993464462', // country code + number, no "+"
  email: 'vaishpatwari7@gmail.com',
  address: 'Hyderabad, Telangana, India',
  instagram: 'https://instagram.com/',
  mapEmbed:
    'https://www.google.com/maps?q=Hyderabad%2C+Telangana&output=embed',
}

export const waLink = (text = 'Hi Maple Landscapes, I would like a free quote.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
]

export const IMG = {
  hero,
  about,
  vertical,
  balcony,
  indoor,
  landscape,
  gifting,
  before,
  after,
  g1,
  g2,
  g3,
  g4,
  g5,
  g6,
  restaurant,
}
