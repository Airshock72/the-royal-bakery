export const motion = {
  fast: 0.2,
  normal: 0.45,
  smooth: 0.7,
  slow: 1.0,

  stagger: 0.1,

  ease: {
    standard: 'power2.out',
    smooth: 'power3.out',
    premium: 'expo.out',
    reveal: 'power4.out'
  }
} as const
