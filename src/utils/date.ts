const DATE_FORMATTER = new Intl.DateTimeFormat('en-US', { weekday: 'short' })

export function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

export function isDateInLastSevenDays(dateValue: string) {
  const now = new Date()
  const date = new Date(dateValue)
  const diff = now.getTime() - date.getTime()
  return diff >= 0 && diff <= 7 * 24 * 60 * 60 * 1000
}

export function getLastSevenDayKeys() {
  const keys: string[] = []

  for (let offset = 6; offset >= 0; offset -= 1) {
    const date = new Date()
    date.setDate(date.getDate() - offset)
    keys.push(date.toISOString().slice(0, 10))
  }

  return keys
}

export function dayLabel(dateKey: string) {
  return DATE_FORMATTER.format(new Date(dateKey))
}
