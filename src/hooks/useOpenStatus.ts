import { useEffect, useState } from 'react'
import { format } from 'src/core/i18n'
import { getOpenStatus, type OpenStatus } from 'src/core/helpers/hours.ts'
import { bakery } from 'src/data/bakery.ts'
import useLocale from 'src/hooks/useLocale.ts'

const MINUTE = 60_000

interface UseOpenStatus {
  status: OpenStatus | null
  /** "Open now · until 22:00", or when it opens next. Empty when no hours are known. */
  label: string
}

/** Whether the bakery is open right now, in Tbilisi time. Checked again every minute. */
const useOpenStatus = (): UseOpenStatus => {
  const { t } = useLocale()
  const [status, setStatus] = useState(() => getOpenStatus(bakery.openingHours))

  useEffect(() => {
    const timer = window.setInterval(() => setStatus(getOpenStatus(bakery.openingHours)), MINUTE)
    return () => window.clearInterval(timer)
  }, [])

  if (!status) return { status, label: '' }

  const label = status.isOpen
    ? format(t.status.openUntil, { time: status.time })
    : status.day === null
      ? format(t.status.opensToday, { time: status.time })
      : format(t.status.opensOn, { day: t.days.on[status.day], time: status.time })

  return { status, label }
}

export default useOpenStatus
