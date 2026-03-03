import { lazy, Suspense, useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';

const Ministries = lazy(() => import('./components/Ministries'));
const Services = lazy(() => import('./components/Services'));
const Events = lazy(() => import('./components/Events'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

export default function App() {
  const [showRest, setShowRest] = useState(false);
  const [isShownMinistries, setIsShownMinistries] = useState(false);

  useEffect(() => {
    const useIdle = typeof window.requestIdleCallback === 'function';
    const id = useIdle
      ? requestIdleCallback(() => setShowRest(true), { timeout: 300 })
      : setTimeout(() => setShowRest(true), 100);
    return () => (useIdle ? cancelIdleCallback(id) : clearTimeout(id));
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero isShownMinistries={isShownMinistries} />
        <About />
        {showRest && (
          <Suspense fallback={null}>
            <Ministries setIsShownMinistries={setIsShownMinistries} />
            <Services />
            <Events />
            <Contact />
          </Suspense>
        )}
      </main>
      {showRest && (
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      )}
    </>
  );
}
