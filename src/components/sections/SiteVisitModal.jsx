import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Icon from '../ui/Icon'
import MagneticButton from '../ui/MagneticButton'
import { waLink } from '../../data/site'
import { track, cn } from '../../lib/utils'

const SERVICE_OPTIONS = [
  'Premium Terrace Garden (Starts Rs.24,999)',
  'Balcony Makeover',
  'Vertical Garden',
  'Landscape Design',
  'Restaurant & Cafe Landscaping',
  'Indoor Plant Styling',
  'Other / Not sure yet',
]

const schema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name'),
  phone: z.string()
    .min(1, 'Please enter your phone number')
    .regex(/^[+]?[0-9\s()-]+$/, 'Use digits, spaces, +, hyphens or parentheses')
    .refine((value) => {
      const digits = value.replace(/\D/g, '')
      return digits.length >= 10 && digits.length <= 15
    }, 'Enter a valid phone number (10-15 digits)'),
  location: z.string().trim().min(2, 'Please enter your locality'),
  service: z.string().min(1, 'Please select an area of interest'),
  notes: z.string().max(500, 'Keep your notes under 500 characters'),
})

const inputClass = 'mt-1.5 w-full border border-green-900/15 bg-white px-4 py-2.5 text-[15px] text-stone-800 placeholder:text-stone-800/45 outline-none transition focus:border-green-900 focus:ring-2 focus:ring-green-300/30'

function Field({ id, label, error, className, children }) {
  return (
    <div className={cn(className, error && 'animate-shake')}>
      <label htmlFor={id} className="text-[11px] font-bold uppercase tracking-[0.12em] text-green-900 sm:text-xs">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-amber-600">
          {error}
        </p>
      )}
    </div>
  )
}

function requestMessage({ name, phone, location, service, notes }) {
  return [
    'Hi Maple Landscapes, I would like to schedule a free site visit.',
    '',
    `Name: ${name}`,
    `WhatsApp phone: ${phone}`,
    `Location: ${location}`,
    `Interested area: ${service}`,
    notes ? `Additional notes: ${notes}` : null,
  ].filter(Boolean).join('\n')
}

export default function SiteVisitModal({ isOpen, onClose }) {
  const firstInput = useRef(null)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: {
      name: '',
      phone: '',
      location: '',
      service: SERVICE_OPTIONS[0],
      notes: '',
    },
  })
  const nameRegistration = register('name')

  useEffect(() => {
    if (!isOpen) return undefined

    reset()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.__lenis?.stop()

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', closeOnEscape)
    const focusTimer = window.setTimeout(() => firstInput.current?.focus(), 100)

    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', closeOnEscape)
      document.body.style.overflow = previousOverflow
      window.__lenis?.start()
    }
  }, [isOpen, onClose, reset])

  const onSubmit = (data) => {
    track('site_visit_request', { service: data.service })
    const url = waLink(requestMessage(data))
    const whatsappWindow = window.open(url, '_blank')

    if (whatsappWindow) {
      whatsappWindow.opener = null
      onClose()
      return
    }

    window.location.assign(url)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-green-950/55 p-3 backdrop-blur-sm sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.aside
            className="relative my-auto max-h-[calc(100vh-1.5rem)] w-full max-w-[760px] overflow-y-auto rounded-3xl bg-white px-4 pb-3 pt-10 text-green-900 shadow-xl sm:max-h-[calc(100vh-2rem)] sm:rounded-3xl sm:px-8 sm:pb-6 sm:pt-7"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 280, damping: 32 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="site-visit-title"
            aria-describedby="site-visit-description"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full text-green-900/55 transition-colors hover:bg-green-900/5 hover:text-green-900 focus-visible:bg-green-900/5 sm:right-4 sm:top-4"
              aria-label="Close site visit form"
            >
              <Icon name="X" size={23} />
            </button>

            <h2 id="site-visit-title" className="font-serif text-3xl font-medium leading-tight text-green-900 sm:text-4xl">
              Get a Free Quote
            </h2>
            <p id="site-visit-description" className="mt-2 hidden max-w-xl text-sm leading-5 text-stone-600 sm:block sm:text-[15px] sm:leading-6">
              Our expert landscaping architects will visit your location in Hyderabad, analyze soil and space conditions, and draft a 3D design blueprint at no cost.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-4 grid gap-x-4 gap-y-2 sm:mt-5 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-3">
                <Field id="visit-name" label="Your full name *" error={errors.name?.message}>
                  <input
                    id="visit-name"
                    autoComplete="name"
                    placeholder="e.g. Rajesh Kumar"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'visit-name-error' : undefined}
                    className={inputClass}
                    {...nameRegistration}
                    ref={(element) => {
                      nameRegistration.ref(element)
                      firstInput.current = element
                    }}
                  />
                </Field>

                <Field id="visit-phone" label="Phone number (WhatsApp preferred) *" error={errors.phone?.message}>
                  <div className="relative">
                    <Icon name="Phone" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-green-300" />
                    <input
                      id="visit-phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      placeholder="e.g. 9876543210"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'visit-phone-error' : undefined}
                      className={`${inputClass} pl-12`}
                      {...register('phone')}
                    />
                  </div>
                </Field>

                <Field id="visit-location" label="Location / locality in Hyderabad *" error={errors.location?.message}>
                  <div className="relative">
                    <Icon name="MapPin" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-green-300" />
                    <input
                      id="visit-location"
                      autoComplete="address-level2"
                      placeholder="e.g. Jubilee Hills / Gachibowli"
                      aria-invalid={!!errors.location}
                      aria-describedby={errors.location ? 'visit-location-error' : undefined}
                      className={`${inputClass} pl-12`}
                      {...register('location')}
                    />
                  </div>
                </Field>

                <Field id="visit-service" label="Interested makeover area *" error={errors.service?.message}>
                  <select
                    id="visit-service"
                    aria-invalid={!!errors.service}
                    aria-describedby={errors.service ? 'visit-service-error' : undefined}
                    className={`${inputClass} appearance-auto`}
                    {...register('service')}
                  >
                    {SERVICE_OPTIONS.map((service) => (
                      <option key={service} value={service} className="text-stone-800">
                        {service}
                      </option>
                    ))}
                  </select>
                </Field>

                <details className="sm:col-span-2">
                  <summary className="flex cursor-pointer gap-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-green-900 sm:text-xs">
                    Additional notes (optional)
                  </summary>
                  <label htmlFor="visit-notes" className="sr-only">Additional notes (optional)</label>
                  <textarea
                    id="visit-notes"
                    rows={1}
                    maxLength={500}
                    placeholder="Specify any plant types or time preferences..."
                    aria-invalid={!!errors.notes}
                    aria-describedby={errors.notes ? 'visit-notes-error' : undefined}
                    className={`${inputClass} min-h-12 resize-y`}
                    {...register('notes')}
                  />
                  {errors.notes?.message && (
                    <p id="visit-notes-error" role="alert" className="mt-1.5 text-sm text-amber-600">
                      {errors.notes.message}
                    </p>
                  )}
                </details>

                <MagneticButton as="button" type="submit" className="mt-1 min-h-11 w-full !justify-center !bg-green-900 !text-white shadow-md hover:!bg-green-950 sm:col-span-2">
                  <Icon name="CalendarCheck" size={18} />
                  Submit Request
                </MagneticButton>
            </form>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
