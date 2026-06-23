import moment from "moment"

// Standalone equivalent of @/utils/date-utils -> formatDateOnly
const unifiedDateFormat = 'DD.MM.YYYY'
function formatDateOnly (
  date: Date | undefined
): String {
  const momentDate = moment.utc(date, "YYYY-MM-DD")
  return momentDate.format(unifiedDateFormat)
}
export { formatDateOnly }