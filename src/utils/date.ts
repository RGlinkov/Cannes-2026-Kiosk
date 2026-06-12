// Standalone equivalent of @/utils/date-utils -> formatDateOnly
export const formatDateOnly = (date: Date): string =>
  new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
