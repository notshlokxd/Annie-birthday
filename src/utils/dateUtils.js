import { ANNIE_DOB, BIRTHDAY_TARGET } from '../data/annieContent.js'

/**
 * Computes Annie's exact completed age in years on the given reference date
 * using local calendar year, month, and day.
 */
export function calculateAge(referenceDate = new Date(), dob = ANNIE_DOB) {
  let age = referenceDate.getFullYear() - dob.year
  const monthDiff = referenceDate.getMonth() - dob.month
  if (monthDiff < 0 || (monthDiff === 0 && referenceDate.getDate() < dob.day)) {
    age -= 1
  }
  return Math.max(0, age)
}

/**
 * Returns whether the reference local date matches Annie's 17th birthday
 * (16 January 2027).
 */
export function isTargetBirthdayDay(
  referenceDate = new Date(),
  target = BIRTHDAY_TARGET
) {
  return (
    referenceDate.getFullYear() === target.year &&
    referenceDate.getMonth() === target.month &&
    referenceDate.getDate() === target.day
  )
}

/**
 * Computes the countdown state to 16 January 2027 (00:00:00 visitor local time).
 * Returns status: 'upcoming' | 'birthday' | 'completed' plus non-negative time parts.
 */
export function getBirthdayCountdownState(
  now = new Date(),
  target = BIRTHDAY_TARGET
) {
  const targetStart = new Date(target.year, target.month, target.day, 0, 0, 0, 0)
  const targetEnd = new Date(target.year, target.month, target.day + 1, 0, 0, 0, 0)
  const currentAge = calculateAge(now)

  if (now >= targetStart && now < targetEnd) {
    return {
      status: 'birthday',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      currentAge,
      turningAge: 17,
    }
  }

  if (now >= targetEnd) {
    return {
      status: 'completed',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      currentAge,
      turningAge: 17,
    }
  }

  const diffMs = Math.max(0, targetStart.getTime() - now.getTime())
  const totalSeconds = Math.floor(diffMs / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return {
    status: 'upcoming',
    days,
    hours,
    minutes,
    seconds,
    currentAge,
    turningAge: 17,
  }
}

export function padTwo(value) {
  return String(value).padStart(2, '0')
}
