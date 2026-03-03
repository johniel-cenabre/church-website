import { useState, useEffect } from 'react';

const useCarousel = (length) => {
  const [carouselIndex, setCarouselIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex((i) => (i + 1) % length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToNext = () => {
    setCarouselIndex((i) => (i + 1) % length);
  };

  const goToPrevious = () => {
    setCarouselIndex((i) => (i - 1 + length) % length);
  };

  const goToIndex = (index) => {
    setCarouselIndex(index);
  };

  return { carouselIndex, goToPrevious, goToNext, goToIndex };
};

export default useCarousel;