import type { OpeningDay, Weekday } from 'src/data/bakery.ts'

/** Opening hours are in Tbilisi time, whatever the visitor's own time zone. */
const TIME_ZONE = 'Asia/Tbilisi'

export interface OpenStatus {
  isOpen: boolean
  /** When open: the closing time. When closed: the next opening time. */
  time: string
  /** The day of the next opening, or null when it is today or the shop is open. */
  day: Weekday | null
}

export interface HoursRow {
  from: Weekday
  to: Weekday
  opens: string | null
  closes: string | null
}

const toMinutes = (time: string): number => {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

/** The weekday (Monday is 0) and minutes since midnight in Tbilisi. */
export const getTbilisiNow = (date = new Date()): { day: Weekday, minutes: number } => {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: TIME_ZONE, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(date)
  const get = (type: string) => parts.find(part => part.type === type)?.value ?? ''
  const day = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(get('weekday')) as Weekday
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

export const getOpenStatus = (hours: Array<OpeningDay>, date = new Date()): OpenStatus | null => {
  const { day, minutes } = getTbilisiNow(date)
  const today = hours.find(entry => entry.day === day)

  if (today?.opens && today.closes) {
    if (minutes >= toMinutes(today.opens) && minutes < toMinutes(today.closes)) return { isOpen: true, time: today.closes, day: null }
    if (minutes < toMinutes(today.opens)) return { isOpen: false, time: today.opens, day: null }
  }

  for (let offset = 1; offset <= 7; offset++) {
    const next = hours.find(entry => entry.day === (day + offset) % 7)
    if (next?.opens) return { isOpen: false, time: next.opens, day: next.day }
  }
  return null
}

/** Joins days in a row with the same hours: Monday to Friday becomes one row. */
export const groupHours = (hours: Array<OpeningDay>): Array<HoursRow> => {
  const sorted = [...hours].sort((first, second) => first.day - second.day)
  return sorted.reduce<Array<HoursRow>>((rows, { day, opens, closes }) => {
    const last = rows[rows.length - 1]
    if (last && last.opens === opens && last.closes === closes && last.to === day - 1) last.to = day
    else rows.push({ from: day, to: day, opens, closes })
    return rows
  }, [])
}

