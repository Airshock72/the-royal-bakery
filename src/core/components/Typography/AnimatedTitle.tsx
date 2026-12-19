import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import useGsap, { type GsapScope } from 'src/hooks/useGsap.ts'
import { getEnterDelay } from 'src/core/motion/pageEnter.ts'

interface AnimatedTitleProps {
  text: string
  as?: 'h1' | 'h2'
  id?: string
  className?: string
}

/** Words turn into place in 3D, one after another. */
const animateTitle = ({ scope }: GsapScope) => {
  const split = SplitText.create(scope, { type: 'words', wordsClass: 'split-part' })

  gsap.set(split.words, { opacity: 0, y: 50, z: -60, rotationY: 45, rotationX: -40, transformPerspective: 700, transformOrigin: '50% 50% -100px' })
  ScrollTrigger.create({
    trigger: scope,
    start: 'top 88%',
    once: true,
    onEnter: () => gsap.to(split.words, {
      opacity: 1, y: 0, z: 0, rotationY: 0, rotationX: 0,
      duration: 1,
      delay: getEnterDelay(),
      stagger: 0.07,
      ease: 'power3.out',
      clearProps: 'transform,transformOrigin,opacity'
    })
  })
}

/** SplitText replaces the text node, so the text must not change while mounted. Pages restart per language. */
const AnimatedTitle = ({ text, as: Tag = 'h2', id, className = 'text-section text-gradient' }: AnimatedTitleProps) => {
  const ref = useGsap<HTMLHeadingElement>(animateTitle)

  return <Tag ref={ref} id={id} className={className}>{text}</Tag>
}

export default AnimatedTitle
