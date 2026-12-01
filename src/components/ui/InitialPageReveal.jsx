import { useEffect } from 'react'

function InitialPageReveal() {
  useEffect(() => {
    const loader = document.getElementById('app-loader')
    const root = document.getElementById('root')
    const progress = loader?.querySelector('#app-loader__progress')

    if (!loader || !root) {
      document.documentElement.classList.remove('boot-pending')
      return undefined
    }

    let removalTimer
    let progressAnimation
    const finishReveal = () => loader.remove()
    const handleTransitionEnd = (event) => {
      if (event.target === loader && event.propertyName === 'transform') {
        finishReveal()
      }
    }

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const revealPage = () => {
      loader.addEventListener('transitionend', handleTransitionEnd)
      root.removeAttribute('inert')
      loader.setAttribute('aria-hidden', 'true')
      document.documentElement.classList.add('boot-ready')
      document.documentElement.classList.remove('boot-pending')
      removalTimer = window.setTimeout(finishReveal, reduceMotion ? 50 : 900)
    }

    if (reduceMotion) {
      revealPage()
    } else {
      progressAnimation = progress
        ?.getAnimations()
        .find((animation) => animation.animationName === 'loader-progress')

      if (progressAnimation && progressAnimation.playState !== 'finished') {
        progressAnimation.addEventListener('finish', revealPage, { once: true })
      } else {
        revealPage()
      }
    }

    return () => {
      loader.removeEventListener('transitionend', handleTransitionEnd)
      progressAnimation?.removeEventListener('finish', revealPage)
      window.clearTimeout(removalTimer)
    }
  }, [])

  return null
}

export default InitialPageReveal
