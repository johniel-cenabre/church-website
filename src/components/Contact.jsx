import { MapPin, Mail, Phone, Facebook } from 'lucide-react';

const SMS_NUMBER = '09380782632';

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const body = `Name: ${name}\nEmail: ${email}\nMessage: ${message}`;
    const smsUrl = `sms:${SMS_NUMBER}?body=${encodeURIComponent(body)}`;
    window.location.href = smsUrl;
  };
  return (
    <section id="contact" className="section-curve-top section-padding bg-church-bg">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-24 items-start">
          <div>
            <p className="font-sans text-church-accent text-xs tracking-[0.2em] uppercase mb-4 font-medium">Get in touch</p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-church-primary font-semibold leading-tight tracking-tight">
              We’d love to hear from you
            </h2>
            <p className="mt-6 text-church-muted/90 leading-relaxed text-lg">
              Have a question, need prayer, or want to learn more? Reach out and we’ll get back to you soon.
            </p>
            <div className="mt-10 space-y-8">
              <div className="flex items-start gap-5">
                <span className="flex-shrink-0 w-11 h-11 rounded-xl bg-church-accent/15 flex items-center justify-center text-church-accent" aria-hidden>
                  <MapPin className="w-5 h-5" strokeWidth={2} />
                </span>
                <div>
                  <p className="font-semibold text-church-primary">Address</p>
                  <p className="text-church-muted/90 mt-0.5">Marbeach, Marigondon, Lapulapu</p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <span className="flex-shrink-0 w-11 h-11 rounded-xl bg-church-accent/15 flex items-center justify-center text-church-accent" aria-hidden>
                  <Facebook className="w-5 h-5" strokeWidth={2} />
                </span>
                <div>
                  <p className="font-semibold text-church-primary">Facebook</p>
                  <a href="https://www.facebook.com/jesusthewaytruthlifeministries1122" className="text-green-600 hover:text-green-500 transition-colors mt-0.5 inline-block">
                    Jesus The Way Truth Life Ministries
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <span className="flex-shrink-0 w-11 h-11 rounded-xl bg-church-accent/15 flex items-center justify-center text-church-accent" aria-hidden>
                  <Mail className="w-5 h-5" strokeWidth={2} />
                </span>
                <div>
                  <p className="font-semibold text-church-primary">Email</p>
                  <a href="mailto:jesusthewaytruthllife@gmail.com" className="text-green-600 hover:text-green-500 transition-colors mt-0.5 inline-block">
                    jesusthewaytruthllife@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <span className="flex-shrink-0 w-11 h-11 rounded-xl bg-church-accent/15 flex items-center justify-center text-church-accent" aria-hidden>
                  <Phone className="w-5 h-5" strokeWidth={2} />
                </span>
                <div>
                  <p className="font-semibold text-church-primary">Phone</p>
                  <a href="tel:+639052964700" className="text-church-muted/90 hover:text-church-accent transition-colors mt-0.5 inline-block">
                    +63 905 296 4700
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-church-surfaceDark rounded-2xl p-8 lg:p-10 shadow-lg border border-church-muted/10">
            <h3 className="font-serif text-xl md:text-2xl text-church-primary font-semibold mb-7">Send a message</h3>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-church-primary mb-2">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-church-muted/25 bg-church-bg/80 focus:ring-2 focus:ring-church-accent/50 focus:border-church-accent outline-none transition"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-church-primary mb-2">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-church-muted/25 bg-church-bg/80 focus:ring-2 focus:ring-church-accent/50 focus:border-church-accent outline-none transition"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-church-primary mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-church-muted/25 bg-church-bg/80 focus:ring-2 focus:ring-church-accent/50 focus:border-church-accent outline-none transition resize-none"
                  placeholder="How can we help?"
                />
              </div>
              <button
                type="submit"
                className="w-full md:w-auto px-8 py-3.5 bg-gradient-radial from-church-accent to-church-primary text-church-light text-sm font-semibold rounded-full hover:from-church-primary hover:to-church-primaryDark transition-all hover:scale-[1.02]"
              >
                Send message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
