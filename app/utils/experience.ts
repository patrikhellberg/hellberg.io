import type { Experience } from '~/types'
import { periodString } from './date'

/**
 * Returns the total period of an employment, from the start of its oldest role
 * to the end of its newest.
 */
export const employmentPeriod = ({ roles }: Experience): string => {
  const [newest] = roles
  const oldest = roles.at(-1) ?? newest
  return periodString(oldest.start, newest.end)
}
