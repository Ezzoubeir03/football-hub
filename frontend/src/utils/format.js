const dateTimeFormat = new Intl.DateTimeFormat(undefined, {
  weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
})
const dateFormat = new Intl.DateTimeFormat(undefined, {
  day: 'numeric', month: 'short', year: 'numeric',
})

export const formatDateTime = (iso) => dateTimeFormat.format(new Date(iso))
export const formatDate = (iso) => dateFormat.format(new Date(iso))