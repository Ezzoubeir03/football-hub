const dateTimeFormat = new Intl.DateTimeFormat(undefined, {
  weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
})
const dateFormat = new Intl.DateTimeFormat(undefined, {
  day: 'numeric', month: 'short', year: 'numeric',
})
const shortDateFormat = new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'short' })
const timeFormat = new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit' })
const dayHeadingFormat = new Intl.DateTimeFormat(undefined, {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
})

export const formatDateTime = (iso) => dateTimeFormat.format(new Date(iso))
export const formatDate = (iso) => dateFormat.format(new Date(iso))
export const formatShortDate = (iso) => shortDateFormat.format(new Date(iso))
export const formatTime = (iso) => timeFormat.format(new Date(iso))
export const formatDayHeading = (iso) => dayHeadingFormat.format(new Date(iso))

// A calendar day in the viewer's time zone, used to group matches.
export const dayKey = (iso) => {
  const d = new Date(iso)
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
}

// For date-only values such as "1996-03-14" (avoids time-zone shifts).
const parseDateOnly = (value) => {
  const [y, m, d] = value.split('-').map(Number)
  return new Date(y, m - 1, d)
}
export const formatDateOnly = (value) => dateFormat.format(parseDateOnly(value))

export function ageFrom(value) {
  const dob = parseDateOnly(value)
  const now = new Date()
  let age = now.getFullYear() - dob.getFullYear()
  const monthDiff = now.getMonth() - dob.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < dob.getDate())) age -= 1
  return age
}
