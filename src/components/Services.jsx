import { Church, GraduationCap, Users, CalendarClock } from 'lucide-react';
import Carousel from './common/Carousel';
import serviceImg from '../assets/service.jpg';
import schoolImg from '../assets/school.jpg';
import prayerImg from '../assets/prayer.jpg';

const services = [
  {
    title: 'Sunday worship',
    time: '10:00 AM',
    description: 'Traditional and contemporary worship with teaching for all ages',
    icon: Church,
    image: serviceImg,
  },
  {
    title: 'Sunday school',
    time: '9:00 AM',
    description: 'Classes for children, youth, and adults before the main service',
    icon: GraduationCap,
    image: schoolImg,
  },
  {
    title: 'Prayer meeting',
    time: 'Wed 7:00 PM',
    description: 'Word of God, prayer requests and prayers in a relaxed setting.',
    icon: Users,
    image: prayerImg,
  },
];

export default function Services() {
  return (
    <section id="services" className="section-curve-both section-padding bg-church-bg">
      <div className="container-wide">
        <div className="text-center section-head mx-auto mb-10">
          <p className="font-sans text-church-accent text-xs tracking-[0.2em] uppercase mb-4 font-medium">Join us</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-church-primary font-semibold leading-tight tracking-tight flex items-center justify-center gap-3 flex-wrap">
            <span className="inline-flex w-12 h-12 rounded-xl bg-church-accent/15 text-church-accent items-center justify-center flex-shrink-0">
              <CalendarClock className="w-6 h-6" strokeWidth={1.75} />
            </span>
            Service times & gatherings
          </h2>
          <p className="mt-5 text-church-muted/90 text-lg">
            We meet regularly for worship, teaching, and community. Come as you are.
          </p>
        </div>

        <div className="relative w-full max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-lg border border-church-muted/10 aspect-[2/1] min-h-[400px] bg-church-bg">
          <Carousel
            items={services}
            getSlideKey={(s) => s.title}
            getDotAriaLabel={(s, i) => `Go to ${services[i].title}`}
            renderSlide={(service) => {
              const Icon = service.icon;
              return (
                <div className="flex flex-col sm:flex-row absolute inset-0">
                  <div className="relative w-full sm:w-[58%] h-48 sm:h-full sm:min-h-0 flex-shrink-0">
                    <img src={service.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
                  </div>
                  <div className="w-full sm:w-[42%] sm:min-h-full flex-shrink-0 flex items-center bg-church-bg pt-3 pb-16 px-6 md:pt-4 md:pb-16 md:px-8">
                    <div className="w-full">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="inline-flex w-10 h-10 rounded-xl bg-church-accent/15 text-church-accent items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5" strokeWidth={1.75} />
                        </span>
                        <h3 className="font-serif text-xl md:text-2xl text-church-primary font-semibold">{service.title}</h3>
                      </div>
                      <p className="text-church-accent font-semibold text-sm">{service.time}</p>
                      <p className="mt-3 text-church-muted/90 text-sm leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                </div>
              );
            }}
            renderDot={(service) => {
              const Icon = service.icon;
              return <Icon className="w-5 h-5" strokeWidth={1.75} />;
            }}
          />
        </div>
      </div>
    </section>
  );
}
