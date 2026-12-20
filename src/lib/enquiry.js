/** Enquiry validation, submission and "already shown / already sent" memory. */

const POPUP_KEY = 'gkr:enquiry-popup-shown'
const SUBMITTED_KEY = 'gkr:enquiry-submitted'

// Storage can throw (private mode, blocked cookies). Never let that break the page.
const read = (store, key) => {
  try {
    return window[store].getItem(key) === '1'
  } catch {
    return false
  }
}
const write = (store, key) => {
  try {
    window[store].setItem(key, '1')
  } catch {
    /* ignore */
  }
}

export const shouldAutoOpenPopup = () => !read('sessionStorage', POPUP_KEY) && !read('localStorage', SUBMITTED_KEY)
export const markPopupShown = () => write('sessionStorage', POPUP_KEY)
export const markSubmitted = () => write('localStorage', SUBMITTED_KEY)

const EMAIL = /^\S+@\S+\.\S+$/
const IN_MOBILE = /^[6-9]\d{9}$/
const PINCODE = /^\d{6}$/

/** Returns an object containing ONLY the fields that have an error. Empty object = valid. */
export function validateStep(step, v) {
  const e = {}
  if (step === 1) {
    if (v.name.trim().length < 2) e.name = 'Enter your full name.'
    if (v.email.trim() && !EMAIL.test(v.email.trim())) e.email = 'Enter a valid email address.'
    if (!IN_MOBILE.test(v.phone.replace(/\s/g, ''))) e.phone = 'Enter a 10 digit mobile number.'
    if (!PINCODE.test(v.pincode.trim())) e.pincode = 'Enter a 6 digit pincode.'
  }
  if (step === 2 && !v.interest) e.interest = 'Choose what you are looking for.'
  return e
}

/**
 * Sends the enquiry to the backend.
 * NO BACKEND EXISTS YET. Until VITE_API_URL is set, this only logs the payload and fakes success,
 * so nothing is saved anywhere. Wire it to the Node/MySQL API in the backend phase (POST /api/enquiries).
 */
export async function submitEnquiry(values) {
  const payload = { ...values, phone: values.phone.replace(/\s/g, ''), source: window.location.pathname }
  const base = import.meta.env.VITE_API_URL

  if (!base) {
    console.info('[enquiry] VITE_API_URL not set. Enquiry not sent.')
    await new Promise((r) => setTimeout(r, 700))
    return { ok: true, simulated: true }
  }

  const res = await fetch(`${base}/api/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error(`Enquiry failed with status ${res.status}`)
  return res.json()
}
