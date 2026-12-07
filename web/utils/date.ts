type DateProps = {
  startDate: string
  endDate?: string
  isPreliminary?: boolean
}

// Ex: "kl. 14:30" -> "kl. 14:30 (foreløpig)"
const withPreliminary = (text: string, isPreliminary?: boolean) =>
  isPreliminary ? `${text.trimEnd()} (foreløpig)` : text

// Ex: 2023
export const fullYear = (date: string) => {
  // Get weekday
  const dateObject = new Date(date)
  return dateObject.toLocaleDateString("no", {
    year: "numeric",
    timeZone: "Europe/Oslo",
  })
}

// Ex: 28. mai 2023
export const fullDate = (date: string) => {
  // Get weekday
  const dateObject = new Date(date)
  return dateObject.toLocaleDateString("no", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Europe/Oslo",
  })
}

// Show local time
// Ex: Lørdag kl. 14:30 - 15:00
export const weekDayAndStartEndTime = ({
  startDate,
  endDate,
  isPreliminary,
}: DateProps) => {
  // Get weekday
  const startDateObject = new Date(startDate)
  const weekday = startDateObject.toLocaleDateString("no", {
    weekday: "long",
    timeZone: "Europe/Oslo",
  })

  // Get start time
  const startTime = startDateObject.toLocaleTimeString("no", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Oslo",
  })

  // Get end time
  if (endDate) {
    const endDateObject = new Date(endDate)
    const endTime = endDateObject.toLocaleTimeString("no", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Oslo",
    })
    return withPreliminary(
      `${weekday} kl. ${startTime} - ${endTime} `,
      isPreliminary,
    )
  }

  return withPreliminary(`${weekday} kl. ${startTime}`, isPreliminary)
}

// Ex: kl. 14:30 - 15:00
export const startAndEndTime = ({
  startDate,
  endDate,
  isPreliminary,
}: DateProps) => {
  // Get weekday
  const startDateObject = new Date(startDate)

  // Get start time
  const startTime = startDateObject.toLocaleTimeString("no", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Oslo",
  })

  // Get end time
  if (endDate) {
    const endDateObject = new Date(endDate)
    const endTime = endDateObject.toLocaleTimeString("no", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Oslo",
    })
    return withPreliminary(`kl. ${startTime} - ${endTime} `, isPreliminary)
  }

  return withPreliminary(`kl. ${startTime}`, isPreliminary)
}

// Ex: Lørdag 27. mai
export const weekDayAndDate = (date: string) => {
  if (!date) return ""

  // Get weekday
  const startDateObject = new Date(date)
  return startDateObject.toLocaleDateString("no", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "Europe/Oslo",
  })
}

// Ex: Lørdag
export const weekDay = (date: string) => {
  if (!date) return ""

  // Get weekday
  const startDateObject = new Date(date)
  const weekDay = startDateObject.toLocaleDateString("no", {
    weekday: "long",
    timeZone: "Europe/Oslo",
  })

  return weekDay.charAt(0).toUpperCase() + weekDay.slice(1)
}

export const isOldEvent = (date: string) => {
  const currentTimeStamp = Date.now()
  const inputTimeStamp = new Date(date).getTime()

  const daysInFuture = 90
  const msInFuture = daysInFuture * 24 * 60 * 60 * 1000

  const isOldEvent = currentTimeStamp > inputTimeStamp + msInFuture

  return isOldEvent
}
