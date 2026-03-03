import { Church, Users, BookOpen, Globe } from 'lucide-react';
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
              We are a community of believers who are committed to sharing the love of Jesus with the world.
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
