/** How long the curtain stays closed on the first visit, in seconds. */
export const INTRO_DURATION = 1.5

/** The curtain starts slowly. Only after this many seconds does it uncover the page. */
const OPENING_LEAD = 0.4

let visibleAt = performance.now() + (INTRO_DURATION + OPENING_LEAD) * 1000

/** Call with the number of seconds left until the curtain starts to open. */
export const scheduleEnter = (seconds: number): void => {
  visibleAt = performance.now() + (seconds + OPENING_LEAD) * 1000
}

/** Delay for animations that are on screen when the page opens, so they do not play behind the curtain. */
export const getEnterDelay = (): number => Math.max(0, (visibleAt - performance.now()) / 1000)
