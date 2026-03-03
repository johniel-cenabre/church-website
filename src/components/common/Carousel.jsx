import { ChevronLeft, ChevronRight } from 'lucide-react';
import useCarousel from '../../hooks/carousel.hook.jsx';

/**
 * Flexible carousel. Uses useCarousel internally.
 * @param {Object} props
 * @param {Array} props.items - Data for each slide
 * @param {function(item, index): ReactNode} props.renderSlide - Renders each slide (full slide content)
 * @param {function(item, index): ReactNode} [props.renderDot] - Renders dot content (default: index + 1)
 * @param {string} [props.containerClassName] - Class for the track container (relative, overflow, aspect, etc.)
 * @param {string} [props.controlsClassName] - Class for controls wrapper (position, flex, gap)
 * @param {'sm'|'md'|'lg'} [props.buttonSize='md'] - Button size: sm (w-7 h-7), md (w-8 h-8), lg (w-10 h-10)
 * @param {string} [props.inactiveDotClassName='text-white'] - Class for inactive dot text/icon
 * @param {function(item, index): string} [props.getSlideKey] - Key for slide element
 * @param {function(item, index): string} [props.getDotAriaLabel] - aria-label for dot buttons
 */
export default function Carousel({
  items,
  renderSlide,
  renderDot,
  containerClassName = '',
  controlsClassName = 'absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3',
  dotSize = 'md',
  inactiveDotClassName = 'text-white',
  getSlideKey = (_, i) => String(i),
  getDotAriaLabel = (_, i) => `Go to slide ${i + 1}`,
}) {
  const { carouselIndex, goToPrevious, goToNext, goToIndex } = useCarousel(items.length);
  const buttonSize = {
    xs: 'w-6 h-6',
    sm: 'w-7 h-7',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
  }[dotSize];

  return (
    <div className={containerClassName}>
      {items.map((item, i) => (
        <div
          key={getSlideKey(item, i)}
          className="absolute inset-0 transition-opacity duration-500 ease-in-out"
          style={{ opacity: i === carouselIndex ? 1 : 0, zIndex: i === carouselIndex ? 1 : 0 }}
        >
          {renderSlide(item, i)}
        </div>
      ))}
      <div className={controlsClassName}>
        <button
          type="button"
          onClick={goToPrevious}
          className={`${buttonSize} rounded-full bg-church-primary/80 text-church-light flex items-center justify-center hover:bg-church-primary transition-colors flex-shrink-0`}
          aria-label="Previous"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
        </button>
        <div className="flex items-center gap-3">
          {items.map((item, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goToIndex(i)}
              className={`${buttonSize} rounded-full flex items-center justify-center transition-colors ${i === carouselIndex ? 'bg-church-accent text-church-light' : `bg-church-accent/40 ${inactiveDotClassName}`}`}
              aria-label={getDotAriaLabel(item, i)}
            >
              {renderDot ? renderDot(item, i) : i + 1}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={goToNext}
          className={`${buttonSize} rounded-full bg-church-primary/80 text-church-light flex items-center justify-center hover:bg-church-primary transition-colors flex-shrink-0`}
          aria-label="Next"
        >
          <ChevronRight className="w-5 h-5" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
}
