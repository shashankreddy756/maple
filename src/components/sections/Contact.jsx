import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import MagneticButton from '../ui/MagneticButton'
import { SITE, waLink } from '../../data/site'
import { track, cn } from '../../lib/utils'

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  phone: z.string()
    .min(1, 'Please enter your phone number')
    .regex(/^[+]?[0-9\s()-]+$/, 'Use digits, spaces, +, hyphens or parentheses')
    .refine((value) => {
      const digits = value.replace(/\D/g, '')
      return digits.length >= 10 && digits.length <= 15
    }, 'Enter a valid phone number (10–15 digits)'),
  service: z.string().min(1, 'Please choose a service'),
  message: z.string().min(10, 'Tell us a little more (10+ characters)'),
})

const SERVICES = ['Vertical Gardening', 'Landscaping', 'Balcony Makeover', 'Indoor Plants', 'Corporate Plant Gifting']

const enquiryMessage = ({ name, phone, service, message }) =>
  `Hi Maple Landscapes, I'd like to enquire about ${service}.\n\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`

const emailLink = (data) => {
  const subject = `Enquiry about ${data.service}`
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(enquiryMessage(data))}`
}

function Field({ id, label, error, children }) {
  return (
    <div className={cn(error && 'animate-shake')}>
      <label htmlFor={id} className="text-xs font-bold uppercase tracking-widest text-muted">{label}</label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} id={`${id}-err`} role="alert" className="mt-1.5 text-sm text-accent">
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

const inputCls = 'mt-2 w-full rounded-2xl border border-line/20 bg-transparent px-4 py-3.5 outline-none transition-colors focus:border-accent'

export default function Contact() {
  const [enquiry, setEnquiry] = useState(null)
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema), mode: 'onTouched' })

  const onSubmit = (data) => {
    setEnquiry(data)
    track('contact_submit', { service: data.service })
  }

  return (
    <section id="contact" className="section-pad mesh">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">Contact</p>
          <h2 className="mt-3 text-fluid-h2 font-semibold">Let’s plan your green space.</h2>
          <p className="mt-4 text-fluid-lead text-muted">Tell us about your space and we’ll reply within one working day with next steps.</p>

          <ul className="mt-8 space-y-4">
            <li><a href={SITE.phoneHref} className="flex items-center gap-4 link-sweep w-fit"><span className="grid h-11 w-11 place-items-center rounded-full bg-brand/10"><Icon name="Phone" size={18} /></span>{SITE.phone}</a></li>
            <li><a href={`mailto:${SITE.email}`} className="flex items-center gap-4 link-sweep w-fit"><span className="grid h-11 w-11 place-items-center rounded-full bg-brand/10"><Icon name="Mail" size={18} /></span>{SITE.email}</a></li>
            <li className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-full bg-brand/10"><Icon name="MapPin" size={18} /></span>{SITE.address}</li>
          </ul>

          <MagneticButton href={waLink()} target="_blank" rel="noopener noreferrer" className="mt-8 !bg-[#25D366]" onClick={() => track('whatsapp_click', { from: 'contact' })}>
            <Icon name="MessageCircle" size={18} /> Chat on WhatsApp
          </MagneticButton>

          <div className="mt-8 overflow-hidden rounded-3xl shadow-soft">
            <iframe title="Maple Landscapes service area map" src={SITE.mapEmbed} width="600" height="260" loading="lazy" className="h-64 w-full border-0" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="glass-solid space-y-5 rounded-4xl p-6 shadow-soft sm:p-10">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Name" error={errors.name?.message}>
                <input id="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} className={inputCls} {...register('name', { onChange: () => setEnquiry(null) })} />
              </Field>
              <Field id="phone" label="Phone" error={errors.phone?.message}>
                <input id="phone" type="tel" autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-err' : undefined} className={inputCls} {...register('phone', { onChange: () => setEnquiry(null) })} />
              </Field>
            </div>
            <Field id="service" label="Service" error={errors.service?.message}>
              <select id="service" defaultValue="" aria-invalid={!!errors.service} aria-describedby={errors.service ? 'service-err' : undefined} className={inputCls} {...register('service', { onChange: () => setEnquiry(null) })}>
                <option value="" disabled>Select a service</option>
                {SERVICES.map((s) => <option key={s} value={s} className="text-ink">{s}</option>)}
              </select>
            </Field>
            <Field id="message" label="Message" error={errors.message?.message}>
              <textarea id="message" rows={5} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} className={inputCls} {...register('message', { onChange: () => setEnquiry(null) })} />
            </Field>

            <MagneticButton as="button" type="submit" className="w-full">
              Prepare Enquiry
            </MagneticButton>

            <AnimatePresence>
              {enquiry && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="status" className="space-y-4 rounded-2xl bg-brand/10 p-4">
                  <p className="font-medium">Your enquiry is ready. Choose how you’d like to send it:</p>
                  <p className="text-sm text-muted">Email opens your email app with the enquiry filled in. WhatsApp opens a chat with the same details.</p>
                  <div className="flex flex-wrap gap-3">
                    <MagneticButton href={emailLink(enquiry)} onClick={() => track('contact_email_click', { service: enquiry.service })}>
                      <Icon name="Mail" size={18} /> Send by Email
                    </MagneticButton>
                    <MagneticButton href={waLink(enquiryMessage(enquiry))} target="_blank" rel="noopener noreferrer" className="!bg-[#25D366]" onClick={() => track('contact_whatsapp_click', { service: enquiry.service })}>
                      <Icon name="MessageCircle" size={18} /> Send on WhatsApp
                    </MagneticButton>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
