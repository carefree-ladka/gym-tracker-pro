export const capitalize = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export const formatMealKey = (key: string): string => {
  return key.replace(/([A-Z])/g, ' $1').trim()
}

export const getDayShortName = (day: string): string => {
  return day.charAt(0).toUpperCase() + day.slice(1, 3)
}
