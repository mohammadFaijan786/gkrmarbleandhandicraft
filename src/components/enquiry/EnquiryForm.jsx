import { useEffect, useId, useRef, useState } from 'react'
import { enquiryContent } from '@/config/content'
import { markSubmitted, submitEnquiry, validateStep } from '@/lib/enquiry'
import { cn } from '@/lib/cn'
import Button from '@/components/ui/Button'
import FormField from '@/components/ui/FormField'

const initial = {
  name: '',
  email: '',
  phone: '',
  pincode: '',
  role: 'homeowner',
  interest: '',
  message: '',
  website: '',
}
const roles = [
  { value: 'homeowner', label: 'I am a homeowner' },
  { value: 'designer', label: 'I am an interior designer' },
]

/** Two-step enquiry form. Used by both the popup and the footer-top section (ids are unique per instance). */
export default function EnquiryForm({ onClose, prefill }) {
  const uid = useId()
  const id = (n) => `${uid}-${n}`
  const formRef = useRef(null)
  const [step, setStep] = useState(1)
  const [values, setValues] = useState(() => ({ ...initial, ...prefill }))
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((er) => (er[name] ? { ...er, [name]: undefined } : er))
  }

  // Move focus into step 2 (step 1 must not steal focus on page load).
  useEffect(() => {
    if (step === 2) formRef.current?.querySelector('[data-autofocus]')?.focus()
  }, [step])

  const next = () => {
    const found = validateStep(1, values)
    setErrors(found)
    if (!Object.keys(found).length) setStep(2)
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (step === 1) return next()
    const found = validateStep(2, values)
    setErrors(found)
    if (Object.keys(found).length) return

    setStatus('submitting')
    try {
      const result = await submitEnquiry(values)
      if (!result?.simulated) markSubmitted()
      setStatus(result?.simulated ? 'demo' : 'success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success' || status === 'demo') {
    return (
      <div role="status" className="py-6">
        <h3 className="text-display-sm">Thank you, {values.name.trim().split(' ')[0]}</h3>
        <p className="mt-4 text-espresso-600">
          {status === 'demo' ? 'This is a website preview. Your enquiry has not been sent because the enquiry service is not connected.' : `Your enquiry is with our team. A designer will call you on ${values.phone} soon.`}
        </p>
        {onClose && (
          <Button onClick={onClose} variant="outline-dark" className="mt-8">
            Close
          </Button>
        )}
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate>
      <p className="text-sm text-espresso-600">Step {step} of 2</p>

      {/* Honeypot: real users never see or fill this. The backend should reject any enquiry where it is not empty. */}
      <div aria-hidden="true" className="absolute -left-2499 h-0 w-0 overflow-hidden">
        <label>
          Website
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={onChange}
          />
        </label>
      </div>

      {step === 1 ? (
        <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <FormField
            id={id('name')}
            name="name"
            label="Full name"
            required
            autoComplete="name"
            value={values.name}
            onChange={onChange}
            error={errors.name}
            className="sm:col-span-2"
          />
          <FormField
            id={id('phone')}
            name="phone"
            label="Phone number"
            required
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            prefix="+91"
            value={values.phone}
            onChange={onChange}
            error={errors.phone}
          />
          <FormField
            id={id('pincode')}
            name="pincode"
            label="Pincode"
            required
            inputMode="numeric"
            maxLength={6}
            autoComplete="postal-code"
            value={values.pincode}
            onChange={onChange}
            error={errors.pincode}
          />
          <FormField
            id={id('email')}
            name="email"
            label="Email address (optional)"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={onChange}
            error={errors.email}
            className="sm:col-span-2"
          />

          <fieldset className="sm:col-span-2">
            <legend className="text-sm text-espresso-600">Tell us about yourself</legend>
            <div className="mt-3 flex flex-wrap gap-3">
              {roles.map((r) => (
                <label key={r.value} className="cursor-pointer">
                  <input
                    type="radio"
                    name="role"
                    value={r.value}
                    checked={values.role === r.value}
                    onChange={onChange}
                    className="peer sr-only"
                  />
                  <span
                    className={cn(
                      'block rounded-xs border border-gold/40 px-4 py-2.5 text-sm transition-colors duration-300',
                      'peer-checked:border-gold-600 peer-checked:bg-gold-600 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold',
                    )}
                  >
                    {r.label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      ) : (
        <div className="mt-6 grid gap-6">
          <FormField
            id={id('interest')}
            name="interest"
            as="select"
            label="What are you looking for?"
            required
            value={values.interest}
            onChange={onChange}
            error={errors.interest}
            data-autofocus
          >
            <option value="">Select one</option>
            {enquiryContent.interests.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </FormField>
          <FormField
            id={id('message')}
            name="message"
            as="textarea"
            rows={4}
            label="Space, size or anything else we should know (optional)"
            value={values.message}
            onChange={onChange}
          />
        </div>
      )}

      {status === 'error' && (
        <p role="alert" className="mt-6 text-sm text-error-700">
          Your enquiry could not be sent. Check your connection and try again.
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-4">
        {step === 2 && (
          <Button variant="outline-dark" onClick={() => setStep(1)} disabled={status === 'submitting'}>
            Back
          </Button>
        )}
        <Button type="submit" disabled={status === 'submitting'}>
          {step === 1 ? 'Next' : status === 'submitting' ? 'Sending…' : 'Send enquiry'}
        </Button>
      </div>
    </form>
  )
}
