import {
  differenceInMinutes,
  differenceInHours,
  differenceInDays,
  differenceInMonths,
} from 'date-fns';

/**
 * Calculates the time difference between a given timestamp and the current date,
 * and returns a human-readable string representing the time ago.
 * @param  timestamp - The timestamp to calculate the time ago from.
 * @returns  A human-readable string representing the time ago.
 */
export function getTimeAgo(timestamp: string): string {
  const currentDate: Date = new Date();
  const previousDate: Date = new Date(timestamp);

  const minutesAgo = differenceInMinutes(currentDate, previousDate);
  const hoursAgo = differenceInHours(currentDate, previousDate);
  const daysAgo = differenceInDays(currentDate, previousDate);
  const monthsAgo = differenceInMonths(currentDate, previousDate);

  if (monthsAgo > 0) {
    return `${monthsAgo} month${monthsAgo === 1 ? '' : 's'} ago`;
  } else if (daysAgo > 0) {
    return `${daysAgo} day${daysAgo === 1 ? '' : 's'} ago`;
  } else if (hoursAgo > 0) {
    return `${hoursAgo} hour${hoursAgo === 1 ? '' : 's'} ago`;
  }

  return `${minutesAgo} minute${minutesAgo === 1 ? '' : 's'} ago`;
}

export function daysBetween(
  dateA: string | Date,
  dateB: string | Date,
): number {
  const timeA = new Date(dateA).getTime();
  const timeB = new Date(dateB).getTime();
  const difference = Math.abs(timeA - timeB);
  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  return days;
}
