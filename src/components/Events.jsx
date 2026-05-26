import { CalendarDays } from 'lucide-react';

const events = [
  { title: 'Youth Discipleship', date: 'Sundays', time: '1:30 PM', tag: 'Fellowship' },
  { title: 'Church Anniversary', date: 'November 28', time: '3:00 PM', tag: 'Celebration' },
  { title: 'Youth Camp', date: 'December 20–23', time: '3:00 PM - 10:00 AM', tag: 'Youth' },
];

export default function Events() {
  return (
    <section id="events" className="section-curve-both section-padding bg-gradient-dark from-church-primary to-church-primaryDark text-church-light">
      <div className="container-wide">
        <div className="text-center section-head mx-auto mb-12">
          <p className="font-sans text-church-accentLight text-xs tracking-[0.2em] uppercase mb-4 font-medium">What’s on</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight tracking-tight">
            Upcoming events
          </h2>
          <p className="mt-5 text-church-light/80 text-lg">
            Mark your calendar and join us for these special gatherings.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {events.map((event) => (
            <article
              key={event.title}
              className="bg-gradient-dark from-church-primaryDark/60 to-church-primaryDark/40 rounded-2xl p-7 lg:p-8 border border-church-accent/20 hover:border-church-accentLight/40 hover:-translate-y-0.5 transition-all duration-300 backdrop-blur-sm"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-church-accentLight text-xs font-semibold tracking-wider uppercase bg-church-accent/25">
                <CalendarDays className="w-3.5 h-3.5" strokeWidth={2} />
                {event.tag}
              </span>
              <h3 className="font-serif text-xl md:text-2xl mt-4 font-semibold">{event.title}</h3>
              <p className="mt-2 text-church-light/95 font-medium flex items-center gap-2">
                <CalendarDays className="w-4 h-4 text-church-accentLight/80 flex-shrink-0" strokeWidth={2} />
                {event.date}
              </p>
              <p className="text-church-light/70 text-sm mt-0.5">{event.time}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
