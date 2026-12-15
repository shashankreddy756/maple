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
    }, 'Enter a valid phone number (10-15 digits)'),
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
      <label htmlFor={id} className="text-xs font-bold uppercase tracking-[0.16em] text-green-200">{label}</label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} id={`${id}-err`} role="alert" className="mt-1.5 text-sm text-amber-600">
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

const inputCls = 'mt-3 w-full rounded-3xl border border-green-300/20 bg-white/[0.02] px-5 py-4 text-base text-white placeholder:text-green-300/55 outline-none transition duration-200 hover:border-green-300/40 focus:border-green-300 focus:bg-white/[0.05] focus:ring-2 focus:ring-green-300/20 aria-[invalid=true]:border-amber-600 sm:py-[18px]'

export default function Contact() {
  const [enquiry, setEnquiry] = useState(null)
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema), mode: 'onTouched' })

  const onSubmit = (data) => {
    setEnquiry(data)
    track('contact_submit', { service: data.service })
  }

  return (
    <section id="contact" className="section-pad bg-white text-green-950">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">Contact</p>
          <h2 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-semibold">Let’s plan your green space.</h2>
          <p className="mt-4 text-lg sm:text-xl text-stone-600">Tell us about your space and we’ll reply within one working day with next steps.</p>

          <ul className="mt-8 space-y-4">
            <li><a href={SITE.phoneHref} className="flex items-center gap-4 link-sweep w-fit"><span className="grid h-11 w-11 place-items-center rounded-full bg-green-900/10"><Icon name="Phone" size={18} /></span>{SITE.phone}</a></li>
            <li><a href={`mailto:${SITE.email}`} className="flex items-center gap-4 link-sweep w-fit"><span className="grid h-11 w-11 place-items-center rounded-full bg-green-900/10"><Icon name="Mail" size={18} /></span>{SITE.email}</a></li>
            <li className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-full bg-green-900/10"><Icon name="MapPin" size={18} /></span>{SITE.address}</li>
          </ul>

          <MagneticButton href={waLink()} target="_blank" rel="noopener noreferrer" className="mt-8 !bg-green-900" onClick={() => track('whatsapp_click', { from: 'contact' })}>
            <Icon name="MessageCircle" size={18} /> Chat on WhatsApp
          </MagneticButton>

          <div className="mt-8 overflow-hidden rounded-3xl shadow-md">
            <iframe title="Maple Landscapes service area map" src={SITE.mapEmbed} width="600" height="260" loading="lazy" className="h-64 w-full border-0" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative space-y-5 overflow-hidden rounded-3xl border border-green-300/10 bg-green-950 p-6 text-white shadow-xl sm:space-y-7 sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -right-24 -top-28 h-64 w-64 rounded-full bg-green-300/10 blur-3xl" aria-hidden="true" />
            <div className="relative mb-7 border-b border-green-300/15 pb-6 sm:mb-9">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-300">A few details</p>
              <h3 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">Tell us what you’re growing.</h3>
              <p className="mt-2 text-sm leading-relaxed text-green-200/75">Share your plans and we’ll get back to you within one working day.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Name *" error={errors.name?.message}>
                <input id="name" autoComplete="name" placeholder="Your full name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} className={inputCls} {...register('name', { onChange: () => setEnquiry(null) })} />
              </Field>
              <Field id="phone" label="Phone *" error={errors.phone?.message}>
                <input id="phone" type="tel" autoComplete="tel" placeholder="+91 00000 00000" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-err' : undefined} className={inputCls} {...register('phone', { onChange: () => setEnquiry(null) })} />
              </Field>
            </div>
            <Field id="service" label="Service *" error={errors.service?.message}>
              <select id="service" defaultValue="" aria-invalid={!!errors.service} aria-describedby={errors.service ? 'service-err' : undefined} className={inputCls} {...register('service', { onChange: () => setEnquiry(null) })}>
                <option value="" disabled className="bg-green-950">Select a service</option>
                {SERVICES.map((s) => <option key={s} value={s} className="bg-green-950 text-white">{s}</option>)}
              </select>
            </Field>
            <Field id="message" label="Message *" error={errors.message?.message}>
              <textarea id="message" rows={5} placeholder="Tell us about your space, ideas, or what you need help with…" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} className={`${inputCls} min-h-36 resize-y`} {...register('message', { onChange: () => setEnquiry(null) })} />
            </Field>

            <MagneticButton as="button" type="submit" className="w-full !rounded-2xl !bg-green-900 !py-4 !text-white hover:!bg-green-950">
              Prepare enquiry
            </MagneticButton>

            <AnimatePresence>
              {enquiry && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="status" className="space-y-4 rounded-2xl bg-green-900/10 p-4">
                  <p className="font-medium">Your enquiry is ready. Choose how you’d like to send it:</p>
                  <p className="text-sm text-stone-600">Email opens your email app with the enquiry filled in. WhatsApp opens a chat with the same details.</p>
                  <div className="flex flex-wrap gap-3">
                    <MagneticButton href={emailLink(enquiry)} onClick={() => track('contact_email_click', { service: enquiry.service })}>
                      <Icon name="Mail" size={18} /> Send by Email
                    </MagneticButton>
                    <MagneticButton href={waLink(enquiryMessage(enquiry))} target="_blank" rel="noopener noreferrer" className="!bg-green-900" onClick={() => track('contact_whatsapp_click', { service: enquiry.service })}>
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
