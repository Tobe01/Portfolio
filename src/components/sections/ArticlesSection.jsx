import { useRef } from 'react'
import articles from '../../data/articles'
import profile from '../../data/profile'
import useScrollEdges from '../../hooks/useScrollEdges'
import Container from '../layout/Container'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'

const formatPublishedDate = (dateValue) =>
  new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(dateValue))

function ArticlesSection({
  description = profile.pageHeaders.articles.description,
  id = 'article',
  title = profile.pageHeaders.articles.title,
}) {
  const sliderViewportRef = useRef(null)
  const { canScrollBack, canScrollForward } = useScrollEdges(sliderViewportRef)

  const moveSlider = (direction) => {
    if (!sliderViewportRef.current) {
      return
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const nextOffset = Math.max(sliderViewportRef.current.clientWidth * 0.66, 280)
    sliderViewportRef.current.scrollBy({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      left: nextOffset * direction,
    })
  }

  return (
    <section className="section" id={id}>
      <Container>
        <div className="articles-header">
          <Reveal as="div" className="section-heading">
            <h2>{title}</h2>
            <p className="section-description">{description}</p>
          </Reveal>

          <Reveal as="div" className="articles-header__action" delay={40}>
            <a
              className="button button--secondary"
              href={profile.pageHeaders.articles.viewAllUrl}
            >
              View all <Icon name="arrow-right" size={14} />
            </a>
          </Reveal>
        </div>

        {articles.length ? (
          <Reveal as="div" className="row-slider row-slider--articles" delay={40}>
            <button
              aria-label="Previous articles"
              className={`slider-arrow slider-arrow--prev${canScrollBack ? '' : ' is-hidden'}`}
              onClick={() => moveSlider(-1)}
              type="button"
            >
              <Icon name="arrow-left" size={16} />
            </button>

            <div
              className="row-slider__viewport"
              data-can-scroll-back={canScrollBack}
              data-can-scroll-forward={canScrollForward}
              ref={sliderViewportRef}
            >
              <div className="row-slider__track">
                {articles.map((article) => (
                  <a className="article-card" href={article.url} key={article.id}>
                    <h3>{article.title}</h3>
                    <p className="section-muted">{article.summary}</p>
                    <p>{formatPublishedDate(article.publishedDate)}</p>
                    <span className="speaking-card__action">
                      <span>Read article</span>
                      <Icon name="arrow-right" size={14} />
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <button
              aria-label="Next articles"
              className={`slider-arrow slider-arrow--next${canScrollForward ? '' : ' is-hidden'}`}
              onClick={() => moveSlider(1)}
              type="button"
            >
              <Icon name="arrow-right" size={16} />
            </button>
          </Reveal>
        ) : (
          <Reveal as="p" className="section-placeholder">
            Articles will be added soon.
          </Reveal>
        )}
      </Container>
    </section>
  )
}

export default ArticlesSection
