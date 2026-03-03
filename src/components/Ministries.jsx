import { BookOpen, Megaphone, Smile, Lock, GraduationCap, X, HeartHandshake } from 'lucide-react';
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Carousel from './common/Carousel';
import onlineImg from '../assets/online.jpg';
import streetImg from '../assets/street.jpg';
import childrenImg from '../assets/children.jpg';
import prisonImg from '../assets/prison.jpg';
import paypalQr from '../assets/paypal-qr.jpg';
import gcashQr from '../assets/gcash-qr.jpg';

const ministries = [
  {
    id: 'online-bible-study',
    title: 'Online Bible Study',
    description: 'Join our virtual gatherings for Scripture study, discussion, and growth from anywhere',
    icon: BookOpen,
    image: onlineImg,
  },
  {
    id: 'street-preaching',
    title: 'Street Preaching',
    description: 'Taking the gospel to the streets through faithful proclamation and one-on-one conversations',
    icon: Megaphone,
    image: streetImg,
  },
  {
    id: 'children',
    title: 'Children Ministry',
    description: 'Age-appropriate teaching, activities, and discipleship for the next generation',
    icon: Smile,
    image: childrenImg,
  },
  {
    id: 'prison',
    title: 'Prison Ministry',
    description: 'Serving incarcerated men and women with the hope of the gospel and practical support',
    icon: Lock,
    image: prisonImg,
  },
  // {
  //   id: 'campus',
  //   title: 'Campus Ministry',
  //   description: 'Reaching students on college and university campuses with faith and fellowship',
  //   icon: GraduationCap,
  //   image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
  // },
];

export default function Ministries({ setIsShownMinistries }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [donateModalOpen, setDonateModalOpen] = useState(false);
  const [streetModalOpen, setBibleModalOpen] = useState(false);

  useEffect(() => {
      setIsShownMinistries(true);
  }, []);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setModalOpen(false);
        setDonateModalOpen(false);
        setBibleModalOpen(false);
      }
    };
    if (modalOpen || donateModalOpen || streetModalOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [modalOpen, donateModalOpen, streetModalOpen]);

  return (
    <section id="ministries" className="section-curve-both section-padding bg-church-surface">
      <div className="container-wide">
        <div className="text-center section-head mx-auto mb-10">
          <p className="font-sans text-church-accent text-xs tracking-[0.2em] uppercase mb-4 font-medium">What we do</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-church-primary font-semibold leading-tight tracking-tight flex items-center justify-center gap-3 flex-wrap">
            <span className="inline-flex w-12 h-12 rounded-xl bg-church-accent/15 text-church-accent items-center justify-center flex-shrink-0">
              <HeartHandshake className="w-6 h-6" strokeWidth={1.75} />
            </span>
            Our ministries
          </h2>
          <p className="mt-5 text-church-muted/90 text-lg">
            From online study to street outreach, we serve our community and beyond.
          </p>
        </div>

        <div className="relative w-full max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-lg border border-church-muted/10 aspect-[2/1] min-h-[440px] bg-church-bg">
          <Carousel
            items={ministries}
            getSlideKey={(m) => m.title}
            getDotAriaLabel={(_, i) => `Go to ${ministries[i].title}`}
            renderSlide={(ministry) => {
              const Icon = ministry.icon;
              return (
                <div className="flex flex-col sm:flex-row absolute inset-0">
                  <div className="relative w-full sm:w-[58%] h-48 sm:h-full sm:min-h-0 flex-shrink-0">
                    <img src={ministry.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
                  </div>
                  <div className="w-full sm:w-[42%] sm:min-h-full flex-shrink-0 flex items-center bg-church-bg pt-3 pb-16 px-6 md:pt-4 md:pb-16 md:px-8">
                    <div className="w-full">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="inline-flex w-10 h-10 rounded-xl bg-church-accent/15 text-church-accent items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5" strokeWidth={1.75} />
                        </span>
                        <h3 className="font-serif text-xl md:text-2xl text-church-primary font-semibold">{ministry.title}</h3>
                      </div>
                      <p className="text-church-muted/90 text-sm leading-relaxed">{ministry.description}</p>
                      {ministry.id === 'online-bible-study' && (
                        <button
                          type="button"
                          onClick={() => setModalOpen(true)}
                          className="mt-4 px-5 py-2.5 bg-gradient-radial from-church-accent to-church-primary text-church-light text-sm font-semibold rounded-full hover:from-church-primary hover:to-church-primaryDark transition-all"
                        >
                          Join here
                        </button>
                      )}
                      {(ministry.id === 'street-preaching' || ministry.id === 'prison') && (
                        <button
                          type="button"
                          onClick={() => setBibleModalOpen(true)}
                          className="mt-4 px-5 py-2.5 bg-gradient-radial from-church-accent to-church-primary text-church-light text-sm font-semibold rounded-full hover:from-church-primary hover:to-church-primaryDark transition-all"
                        >
                          Help us
                        </button>
                      )}
                      {ministry.id === 'children' && (
                        <button
                          type="button"
                          onClick={() => setDonateModalOpen(true)}
                          className="mt-4 px-5 py-2.5 bg-gradient-radial from-church-accent to-church-primary text-church-light text-sm font-semibold rounded-full hover:from-church-primary hover:to-church-primaryDark transition-all"
                        >
                          Help us
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            }}
            renderDot={(ministry) => {
              const Icon = ministry.icon;
              return <Icon className="w-5 h-5" strokeWidth={1.75} />;
            }}
          />
        </div>
      </div>

      {modalOpen && createPortal(
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-church-primary/70 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="bible-study-modal-title"
        >
          <div
            className="bg-church-surfaceDark rounded-2xl shadow-xl border border-church-muted/20 w-full max-w-md max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b border-church-muted/20">
              <h3 id="bible-study-modal-title" className="font-serif text-xl text-church-primary font-semibold">
                Join Online Bible Study
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-xl text-church-muted hover:bg-church-muted/20 hover:text-church-primary transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" strokeWidth={2} />
              </button>
            </div>
            <form
              className="p-6 space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target;
                const name = form.name.value.trim();
                const email = form.email.value.trim();
                const message = form.message.value.trim();
                const subject = `Join Online Bible Study - ${name}`;
                const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message || '(none)'}`;
                const mailto = `mailto:jesusthewaytruthlife@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                window.location.href = mailto;
                setModalOpen(false);
              }}
            >
              <div>
                <label htmlFor="modal-name" className="block text-sm font-medium text-church-primary mb-2">Name</label>
                <input
                  id="modal-name"
                  name="name"
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-church-muted/25 bg-church-bg/80 focus:ring-2 focus:ring-church-accent/50 focus:border-church-accent outline-none transition"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="modal-email" className="block text-sm font-medium text-church-primary mb-2">Email</label>
                <input
                  id="modal-email"
                  name="email"
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-church-muted/25 bg-church-bg/80 focus:ring-2 focus:ring-church-accent/50 focus:border-church-accent outline-none transition"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="modal-message" className="block text-sm font-medium text-church-primary mb-2">Message <span className="text-church-muted font-normal">(optional)</span></label>
                <textarea
                  id="modal-message"
                  name="message"
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-church-muted/25 bg-church-bg/80 focus:ring-2 focus:ring-church-accent/50 focus:border-church-accent outline-none transition resize-none"
                  placeholder="Any questions or notes?"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 px-4 py-3 rounded-full border-2 border-church-muted/40 text-church-primary font-semibold hover:bg-church-muted/20 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 rounded-full bg-gradient-radial from-church-accent to-church-primary text-church-light font-semibold hover:from-church-primary hover:to-church-primaryDark transition-all"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

      {streetModalOpen && createPortal(
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-church-primary/70 backdrop-blur-sm"
          onClick={() => setBibleModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="street-modal-title"
        >
          <div
            className="bg-church-surfaceDark rounded-2xl shadow-xl border border-church-muted/20 w-full max-w-md max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b border-church-muted/20">
              <h3 id="street-modal-title" className="font-serif text-xl text-church-primary font-semibold">
                Help our Outreach Ministry
              </h3>
              <button
                type="button"
                onClick={() => setBibleModalOpen(false)}
                className="p-2 rounded-xl text-church-muted hover:bg-church-muted/20 hover:text-church-primary transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" strokeWidth={2} />
              </button>
            </div>
            <div className="p-6 space-y-6 text-sm">
              <p className="text-church-muted/90 leading-relaxed">
                You can support our outreach by donating tracts or Bibles. These materials are shared with people we meet on the streets and in prisons and help spread the gospel. If you’d like to contribute or have questions, fill out the form below and we’ll get back to you.
              </p>
              <form
                className="space-y-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.target;
                  const name = form['street-name'].value.trim();
                  const email = form['street-email'].value.trim();
                  const message = form['street-message'].value.trim();
                  const subject = `Street Preaching - Help / Donate tracts or Bibles - ${name}`;
                  const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message || '(none)'}`;
                  const mailto = `mailto:jesusthewaytruthlife@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                  window.location.href = mailto;
                  setBibleModalOpen(false);
                }}
              >
                <div>
                  <label htmlFor="street-name" className="block text-sm font-medium text-church-primary mb-2">Name</label>
                  <input
                    id="street-name"
                    name="street-name"
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-church-muted/25 bg-church-bg/80 focus:ring-2 focus:ring-church-accent/50 focus:border-church-accent outline-none transition"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="street-email" className="block text-sm font-medium text-church-primary mb-2">Email</label>
                  <input
                    id="street-email"
                    name="street-email"
                    type="email"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-church-muted/25 bg-church-bg/80 focus:ring-2 focus:ring-church-accent/50 focus:border-church-accent outline-none transition"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="street-message" className="block text-sm font-medium text-church-primary mb-2">Message <span className="text-church-muted font-normal">(optional)</span></label>
                  <textarea
                    id="street-message"
                    name="street-message"
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-church-muted/25 bg-church-bg/80 focus:ring-2 focus:ring-church-accent/50 focus:border-church-accent outline-none transition resize-none"
                    placeholder="e.g. I can donate tracts, Bibles, or would like more info"
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setBibleModalOpen(false)}
                    className="flex-1 px-4 py-3 rounded-full border-2 border-church-muted/40 text-church-primary font-semibold hover:bg-church-muted/20 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-3 rounded-full bg-gradient-radial from-church-accent to-church-primary text-church-light font-semibold hover:from-church-primary hover:to-church-primaryDark transition-all"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>,
        document.body
      )}

      {donateModalOpen && createPortal(
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-church-primary/70 backdrop-blur-sm"
          onClick={() => setDonateModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="donate-modal-title"
        >
          <div
            className="bg-church-surfaceDark rounded-2xl shadow-xl border border-church-muted/20 w-full max-w-md max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b border-church-muted/20">
              <h3 id="donate-modal-title" className="font-serif text-xl text-church-primary font-semibold">
                Help our Children Ministry
              </h3>
              <button
                type="button"
                onClick={() => setDonateModalOpen(false)}
                className="p-2 rounded-xl text-church-muted hover:bg-church-muted/20 hover:text-church-primary transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" strokeWidth={2} />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <p className="text-sm text-church-muted/90 leading-relaxed">
                Your generosity helps us provide teaching, activities, and a safe place for the next generation. Every gift—big or small—makes a real difference. Thank you for partnering with us!
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col items-center gap-2">
                  <p className="text-sm text-church-muted/90 font-medium">Donate via Paypal</p>
                  <img
                    src={paypalQr}
                    alt="QR code for PayPal donation"
                    className="w-36 h-36 rounded-xl border border-church-muted/20 bg-white p-1"
                  />
                </div>
                <div className="flex flex-col items-center gap-2">
                  <p className="text-sm text-church-muted/90 font-medium">Donate via GCash</p>
                  <img
                    src={gcashQr}
                    alt="QR code for GCash donation"
                    className="w-36 h-36 rounded-xl border border-church-muted/20 bg-white p-1"
                  />
                </div>
              </div>
              <p className="text-church-muted/80 text-sm text-center">
                We’re grateful for your support. May you be blessed as you give.
              </p>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
