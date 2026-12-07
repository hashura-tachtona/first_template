/** "054-555-1234" -> "+972545551234" */
export function toE164(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, '')
  if (digits.startsWith('+')) return digits
  if (digits.startsWith('972')) return `+${digits}`
  if (digits.startsWith('0')) return `+972${digits.slice(1)}`
  return digits
}

export const telHref = (phone: string) => `tel:${toE164(phone)}`

export function whatsappHref(number: string, message?: string): string {
  const n = toE164(number).replace('+', '')
  return `https://wa.me/${n}${message ? `?text=${encodeURIComponent(message)}` : ''}`
}
