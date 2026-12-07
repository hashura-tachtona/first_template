import type { Hours } from '../types'
import { HEBREW_DAYS } from '../types'

/** היום והשעה הנוכחיים לפי שעון ישראל (לא לפי שעון המכשיר) */
export function nowInIsrael(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jerusalem',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  const dayIndex = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  const minutes = Number(get('hour')) * 60 + Number(get('minute'))
  return { day: HEBREW_DAYS[dayIndex], minutes }
}

const toMin = (t: string) => {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + (m || 0)
}

export function isOpenNow(hours: Hours[], now = nowInIsrael()) {
  const today = hours.find((h) => h.day === now.day)
  if (!today || today.closed) return false
  const open = toMin(today.open)
  let close = toMin(today.close)
  if (close <= open) close += 24 * 60 // סגירה אחרי חצות
  return now.minutes >= open && now.minutes < close
}
