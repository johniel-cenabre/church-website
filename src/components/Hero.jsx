import { ChevronDown } from 'lucide-react';
import church1 from '../assets/church1.jpg';

export default function Hero({ isShownMinistries }) {
  return (
    <section className="section-curve-bottom relative min-h-screen flex items-center justify-center bg-gradient-dark from-church-primary to-church-primaryDark overflow-hidden">
      <div
        className="absolute inset-0 bg-hero-pattern bg-cover bg-center"
        style={{
          backgroundImage: `url(${church1})`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-dark from-church-primaryDark/85 to-church-primaryDark/95" />
      <div className="relative z-10 text-center px-5 max-w-4xl mx-auto">
        <p className="font-sans text-church-accentLight text-sm md:text-base mb-5 tracking-[0.25em] uppercase font-medium animate-fade-in">
          Welcome home
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-church-light font-semibold leading-[1.1] tracking-tight animate-slide-up opacity-0 [animation-delay:0.2s] [animation-fill-mode:forwards]">
          A place of faith, hope & love
        </h1>
        <p className="mt-8 text-church-light/90 text-lg md:text-xl max-w-xl mx-auto leading-relaxed animate-slide-up opacity-0 [animation-delay:0.4s] [animation-fill-mode:forwards]">
          Join us for worship, fellowship, and service. Everyone is welcome.
        </p>
        <div className="mt-12 flex flex-col sm:flex-row gap-3 justify-center animate-slide-up opacity-0 [animation-delay:0.6s] [animation-fill-mode:forwards]">
          <a
            href="#services"
            className="inline-flex items-center justify-center px-7 py-3.5 bg-gradient-radial from-church-accentLight to-church-accent text-church-light text-sm font-semibold rounded-full hover:from-church-accent hover:to-church-primary transition-all hover:scale-[1.02]"
          >
            Service times
          </a>
          <a
            href="#about"
            className="inline-flex items-center justify-center px-7 py-3.5 border-2 border-church-light/70 text-church-light text-sm font-semibold rounded-full hover:bg-church-light/10 hover:border-church-light transition-all"
          >
            Our story
          </a>
          {isShownMinistries && <a
            href="#ministries"
            className="inline-flex items-center justify-center px-7 py-3.5 border-2 border-church-light/70 text-church-light text-sm font-semibold rounded-full hover:bg-church-light/10 hover:border-church-light transition-all"
          >
            Our passion
          </a>}
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-church-light/50">
        <a href="#about" className="block" aria-label="Scroll to content">
          <ChevronDown className="w-9 h-9 animate-bounce" strokeWidth={2} />
        </a>
      </div>
    </section>
  );
}
