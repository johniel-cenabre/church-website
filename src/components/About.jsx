import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Church, Users, BookOpen, Globe, X } from 'lucide-react';
import Carousel from './common/Carousel';
import church1 from '../assets/church1.jpg';
import church2 from '../assets/church2.jpg';
import church3 from '../assets/church3.jpg';

const aboutListItems = [
  { label: 'Sunday worship & teaching', icon: Church },
  { label: "Youth & children's ministries", icon: Users },
  { label: 'Small groups & discipleship', icon: BookOpen },
  { label: 'Local & global outreach', icon: Globe },
];

const aboutCarouselImages = [
  { src: church1, alt: 'Church community gathering' },
  { src: church2, alt: 'Worship' },
  { src: church3, alt: 'Community' },
];

function AcceptJesusModal({ isOpen, onClose }) {
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 bg-church-primary/65 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-church-bg border border-church-muted/20 shadow-xl p-6 sm:p-8"
        role="dialog"
        aria-modal="true"
        aria-labelledby="accept-jesus-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-sans text-church-accent text-xs tracking-[0.2em] uppercase mb-2 font-medium">Good news</p>
            <h3 id="accept-jesus-title" className="font-serif text-2xl sm:text-3xl text-church-primary font-semibold">
              How to accept Jesus
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-church-muted hover:text-church-primary hover:bg-church-muted/15 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-6 space-y-4 text-church-muted/90 leading-relaxed">
          <p>
            The Bible says all of us have sinned and fallen short of the glory of God (Romans 3:23). Sin separates us from God (Isaiah 59:2),
            but His love made a way through Jesus Christ (John 3:16).
          </p>
          <p>
            Jesus lived a sinless life, died on the cross for our sins, and rose again (Matthew 28:5-6). Salvation is a gift from God
            that we receive by grace through faith (Ephesians 2:8-9).
          </p>
        </div>

        <div className="mt-7 rounded-xl border border-church-accent/20 bg-church-accent/10 p-4 sm:p-5">
          <h4 className="text-church-primary font-semibold">A simple prayer of surrender</h4>
          <p className="mt-2 text-church-muted/90 leading-relaxed">
            &quot;Lord Jesus, I know that I am a sinner and I need You. I believe You died for my sins and rose again.
            I turn from my sin and invite You into my life as my Lord and Savior. Thank You for forgiving me and
            giving me new life. Amen.&quot;
          </p>
        </div>

        <div className="mt-7">
          <h4 className="text-church-primary font-semibold">Need help in your faith journey?</h4>
          <div className="mt-3 space-y-2 text-church-muted/90">
            <p>
              <span className="font-semibold text-church-primary">Phone:</span>{' '}
              <a href="tel:+639052964700" className="hover:text-church-accent transition-colors">
                +63 905 296 4700
              </a>
            </p>
            <p>
              <span className="font-semibold text-church-primary">Email:</span>{' '}
              <a href="mailto:jesusthewaytruthllife@gmail.com" className="hover:text-church-accent transition-colors">
                jesusthewaytruthllife@gmail.com
              </a>
            </p>
            <p>
              <span className="font-semibold text-church-primary">Facebook:</span>{' '}
              <a
                href="https://www.facebook.com/jesusthewaytruthlifeministries1122"
                className="hover:text-church-accent transition-colors"
              >
                Jesus The Way Truth Life Ministries
              </a>
            </p>
          </div>
        </div>

        <div className="mt-7">
          <label htmlFor="accept-jesus-message" className="block text-sm font-medium text-church-primary mb-2">
            Leave us a message
          </label>
          <textarea
            id="accept-jesus-message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows={4}
            className="w-full px-4 py-3 rounded-xl border border-church-muted/25 bg-church-bg/80 focus:ring-2 focus:ring-church-accent/50 focus:border-church-accent outline-none transition resize-none"
            placeholder="Share your prayer request or how we can help you..."
          />
        </div>
      </div>
    </div>,
    document.body
  );
}

function JesusButton() {
  const [hovered, setHovered] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="inline-flex items-center justify-center px-2 rounded-full font-semibold cursor-pointer bg-gradient-radial from-church-accentLight to-church-accent text-church-light hover:from-church-accent hover:to-church-primary transition-all hover:scale-[1.01]"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
        onClick={() => setIsModalOpen(true)}
      >
        Jesus
      </button>
      {hovered && (
        <span
          className="fixed z-50 pointer-events-none whitespace-nowrap rounded-md bg-church-primary/95 px-2.5 py-1 text-xs font-medium text-church-light shadow-md"
          style={{ left: cursor.x + 14, top: cursor.y + 14 }}
        >
          How to accept Jesus?
        </span>
      )}
      <AcceptJesusModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}

export default function About() {
  return (
    <section id="about" className="section-curve-both section-padding bg-church-bg">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="order-2 lg:order-1">
            <p className="font-sans text-church-accent text-xs tracking-[0.2em] uppercase mb-4 font-medium">Who we are</p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-church-primary font-semibold leading-tight tracking-tight">
              A community rooted in grace
            </h2>
            <p className="mt-7 text-church-muted/90 leading-relaxed">
              We are a new church that is growing and spreading the gospel of Jesus Christ.
              We believe in the transforming power of the gospel and the beauty of doing life together.
              We are a community of believers who are committed to sharing the love of{' '}
              <JesusButton /> with the world.
            </p>
            <p className="mt-5 text-church-muted/90 leading-relaxed">
              Whether you are exploring faith for the first time or looking for a church home, you are welcome here.
              We strive to be a family where every generation finds belonging and purpose.
            </p>
            <ul className="mt-7 space-y-4 text-church-muted">
              {aboutListItems.map(({ label, icon: Icon }) => (
                <li key={label} className="flex items-center gap-4 py-1.5">
                  <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-church-accent/15 text-church-accent flex items-center justify-center">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </div>
          <div className="order-1 lg:order-2">
            <Carousel
              items={aboutCarouselImages}
              containerClassName="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-[0_6px_24px_rgba(61,82,72,0.28)] bg-church-bg"
              controlsClassName="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3"
              dotSize="xs"
              inactiveDotClassName="text-gray-300"
              getSlideKey={(img) => img.src}
              getDotAriaLabel={(_, i) => `Go to image ${i + 1}`}
              renderSlide={(img) => (
                <img src={img.src} alt={img.alt} className="absolute inset-0 w-full h-full object-cover" />
              )}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
