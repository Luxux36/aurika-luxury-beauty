import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Phone, MapPin, Clock, Facebook, ChevronRight } from "lucide-react";
import { useListServices, useListTestimonials, useGetContact } from "@workspace/api-client-react";

import logoUrl from "@assets/79870778_2455350858069745_4486710514587533312_n_1776146412438.jpg";
import heroImg from "@assets/image_1776146364756.png";
import gallery1 from "@assets/image_1776146382551.png";
import gallery2 from "@assets/image_1776146404075.png";

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

const Navbar = ({ phone }: { phone: string }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Apie mus", href: "#apie" },
    { name: "Paslaugos", href: "#paslaugos" },
    { name: "Galerija", href: "#galerija" },
    { name: "Atsiliepimai", href: "#atsiliepimai" },
    { name: "Kontaktai", href: "#kontaktai" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 max-w-6xl flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 z-50">
          <img src={logoUrl} alt="Grožio Studija Aurika logotipas" className="h-10 w-auto object-contain rounded-sm mix-blend-multiply" />
          <span className={`font-serif text-2xl tracking-widest ${isScrolled ? "text-charcoal" : "text-charcoal lg:text-white"}`}>AURIKA</span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm tracking-wide uppercase transition-colors hover:text-primary ${
                isScrolled ? "text-charcoal" : "text-white"
              }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href={`tel:${phone.replace(/\s/g, "")}`}
            className="ml-4 px-6 py-2 border border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 tracking-wider text-sm flex items-center gap-2"
          >
            <Phone className="w-4 h-4" />
            {phone}
          </a>
        </nav>

        <button
          className="lg:hidden z-50 text-charcoal"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menu"
        >
          {mobileMenuOpen ? <X /> : <Menu className={!isScrolled && !mobileMenuOpen ? "text-charcoal sm:text-white" : ""} />}
        </button>

        {mobileMenuOpen && (
          <div className="fixed inset-0 h-screen bg-warm-white flex flex-col items-center justify-center gap-8 px-6 pt-20 z-40">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-serif text-charcoal hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href={`tel:${phone.replace(/\s/g, "")}`}
              className="mt-8 px-8 py-4 bg-primary text-white text-lg tracking-wider w-full text-center flex justify-center items-center gap-3"
            >
              <Phone className="w-5 h-5" />
              Skambinti dabar
            </a>
          </div>
        )}
      </div>
    </header>
  );
};

const DEFAULT_SERVICES = [
  { id: 1, title: "Moterų kirpimas", description: null, price: "Nuo €15", sortOrder: 0, createdAt: "", updatedAt: "" },
  { id: 2, title: "Vyriškas kirpimas", description: null, price: "Nuo €10", sortOrder: 1, createdAt: "", updatedAt: "" },
  { id: 3, title: "Plaukų dažymas", description: null, price: "Nuo €30", sortOrder: 2, createdAt: "", updatedAt: "" },
  { id: 4, title: "Nagų priežiūra", description: "Manikiūras / Pedikiūras", price: "Nuo €15", sortOrder: 3, createdAt: "", updatedAt: "" },
  { id: 5, title: "Kosmetologinės procedūros", description: null, price: "Nuo €25", sortOrder: 4, createdAt: "", updatedAt: "" },
  { id: 6, title: "Šukuosenų kūrimas", description: null, price: "Nuo €20", sortOrder: 5, createdAt: "", updatedAt: "" },
];

const DEFAULT_TESTIMONIALS = [
  { id: 1, name: "Rasa M.", text: "Puikus salonas! Einu čia jau keletą metų ir visada esu patenkinta rezultatu. Atlikė nuostabų dažymą, plaukai atrodo tiesiog žavingi.", rating: 5, sortOrder: 0, createdAt: "", updatedAt: "" },
  { id: 2, name: "Lina K.", text: "Labai profesionali komanda. Greitai, tvarkingai ir kokybiškai. Rekomenduoju visoms draugėms!", rating: 5, sortOrder: 1, createdAt: "", updatedAt: "" },
  { id: 3, name: "Jolanta P.", text: "Malonus aptarnavimas, šilta atmosfera. Manikiūras atliktas tobulai. Tikrai grįšiu!", rating: 5, sortOrder: 2, createdAt: "", updatedAt: "" },
  { id: 4, name: "Viktorija S.", text: "Čia dirba tikros savo srities profesionalės. Plaukų spalva laikosi puikiai, o pati procedūra buvo labai maloni.", rating: 5, sortOrder: 3, createdAt: "", updatedAt: "" },
];

const DEFAULT_CONTACT = {
  id: 1,
  address: "Gedimino g. 8, Tauragė, LT-72237",
  phone: "+370 699 01566",
  hoursWeekday: "Pirmadienis–Penktadienis: 9:00–19:00",
  hoursSaturday: "Šeštadienis: 9:00–16:00",
  facebookUrl: "https://www.facebook.com/profile.php?id=100007845641301",
  updatedAt: "",
};

export default function Home() {
  const { data: services } = useListServices();
  const { data: testimonials } = useListTestimonials();
  const { data: contact } = useGetContact();

  const displayServices = services && services.length > 0 ? services : DEFAULT_SERVICES;
  const displayTestimonials = testimonials && testimonials.length > 0 ? testimonials : DEFAULT_TESTIMONIALS;
  const displayContact = contact ?? DEFAULT_CONTACT;

  return (
    <main className="bg-warm-white min-h-screen selection:bg-primary selection:text-white">
      <Navbar phone={displayContact.phone} />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img
            src={heroImg}
            alt="Grožio salono Aurika paslaugų galerija Tauragėje"
            className="w-full h-full object-cover object-center scale-105 transform animate-slow-pan"
          />
        </div>

        <div className="relative z-20 text-center px-6 max-w-4xl mx-auto mt-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gold uppercase tracking-[0.3em] text-sm mb-6 font-semibold"
          >
            Grožio Studija Aurika
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-8 leading-[1.1]"
          >
            Aukščiausios kokybės grožio puoselėjimas Tauragėje
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <a
              href={`tel:${displayContact.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-3 bg-primary text-white px-8 py-4 uppercase tracking-widest text-sm hover:bg-gold transition-colors duration-300"
            >
              Registruotis vizitui
              <ChevronRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="apie" className="py-24 lg:py-32 bg-ivory">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div className="relative">
                <div className="absolute -inset-4 border border-gold/30 z-0 hidden lg:block" />
                <img
                  src={gallery1}
                  alt="Nagų priežiūros ir plaukų stilizavimo paslaugos Tauragėje"
                  className="w-full aspect-[4/5] object-cover relative z-10 shadow-xl"
                  loading="lazy"
                />
              </div>
            </FadeIn>

            <FadeIn delay={0.2} className="lg:pl-12">
              <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-8">Apie mus</h2>
              <div className="w-16 h-px bg-gold mb-8" />
              <p className="text-lg text-charcoal/80 leading-relaxed font-light mb-8">
                Įkurta 2000 metais A. Timpienės, Grožio Studija Aurika jau daugiau nei 20 metų puoselėja Tauragės gyventojų grožį ir pasitikėjimą savimi.
              </p>
              <p className="text-lg text-charcoal/80 leading-relaxed font-light mb-12">
                Mūsų ilgametė patirtis ir meilė darbui leidžia kiekvienam klientui jaustis ypatingai. Kiekvienas vizitas pas mus – tai ne tik procedūra, bet ir atokvėpio akimirka elegantiškoje aplinkoje.
              </p>
              <img src={logoUrl} alt="Grožio Studija Aurika logotipas, įkurta 2000 metais" className="h-16 opacity-80 mix-blend-multiply" loading="lazy" />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="paslaugos" className="py-24 lg:py-32 bg-warm-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <FadeIn className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-6">Mūsų paslaugos</h2>
            <div className="w-16 h-px bg-gold mx-auto" />
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
            {displayServices.map((service, index) => (
              <FadeIn key={service.id} delay={index * 0.1}>
                <div className="group flex justify-between items-baseline border-b border-charcoal/10 pb-6">
                  <div>
                    <h3 className="text-xl font-serif text-charcoal group-hover:text-primary transition-colors">{service.title}</h3>
                    {service.description && <p className="text-sm text-charcoal/60 mt-1 uppercase tracking-wider">{service.description}</p>}
                  </div>
                  <span className="text-lg text-primary font-serif italic">{service.price}</span>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.6} className="text-center mt-16">
            <p className="text-charcoal/60 italic font-serif text-lg">
              Kainos gali kisti priklausomai nuo sunaudotų priemonių kiekio ir darbo sudėtingumo.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Gallery Highlight */}
      <section id="galerija" className="py-24 bg-charcoal text-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <FadeIn className="lg:col-span-5">
              <h2 className="text-4xl md:text-5xl font-serif mb-8 text-cream">Menas ir Meistrystė</h2>
              <p className="text-white/70 font-light leading-relaxed mb-8">
                Nuolat tobuliname savo įgūdžius seminaruose ir mokymuose, kad galėtume jums pasiūlyti naujausias tendencijas bei aukščiausios kokybės priemones.
              </p>
              <a href={displayContact.facebookUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-gold hover:text-white transition-colors border-b border-gold/30 pb-1">
                Daugiau darbų mūsų Facebook
                <ChevronRight className="w-4 h-4" />
              </a>
            </FadeIn>
            <FadeIn delay={0.2} className="lg:col-span-7">
              <img
                src={gallery2}
                alt="Madingas plaukų dažymas Tauragėje"
                className="w-full aspect-[4/3] object-cover"
                loading="lazy"
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="atsiliepimai" className="py-24 lg:py-32 bg-ivory overflow-hidden">
        <div className="container mx-auto px-6 max-w-6xl">
          <FadeIn className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-6">Klientų atsiliepimai</h2>
            <div className="w-16 h-px bg-gold mx-auto" />
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {displayTestimonials.map((t, i) => (
              <FadeIn key={t.id} delay={i * 0.1} className="bg-white p-8 shadow-sm">
                <div className="flex text-gold mb-6">
                  {[...Array(t.rating)].map((_, j) => (
                    <svg key={j} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-charcoal/80 font-light italic mb-6 text-sm leading-relaxed">"{t.text}"</p>
                <p className="font-serif text-charcoal font-semibold">{t.name}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontaktai" className="py-24 lg:py-32 bg-warm-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-16">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-12">Susisiekite</h2>

              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-gold shrink-0 mt-1" />
                  <div>
                    <h4 className="font-serif text-xl text-charcoal mb-2">Adresas</h4>
                    <p className="text-charcoal/70 font-light">{displayContact.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-gold shrink-0 mt-1" />
                  <div>
                    <h4 className="font-serif text-xl text-charcoal mb-2">Darbo laikas</h4>
                    <p className="text-charcoal/70 font-light">
                      {displayContact.hoursWeekday}<br />
                      {displayContact.hoursSaturday}<br />
                      Sekmadienis: Nedirbame
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-gold shrink-0 mt-1" />
                  <div>
                    <h4 className="font-serif text-xl text-charcoal mb-2">Registracija</h4>
                    <a href={`tel:${displayContact.phone.replace(/\s/g, "")}`} className="text-charcoal/70 hover:text-primary transition-colors font-light text-lg">
                      {displayContact.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-charcoal/10">
                <a href={displayContact.facebookUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-charcoal/70 hover:text-primary transition-colors">
                  <Facebook className="w-5 h-5" />
                  <span>Sekite mus Facebook</span>
                </a>
              </div>
            </FadeIn>

            <FadeIn delay={0.2} className="h-[400px] lg:h-auto min-h-[400px] bg-gray-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2280.1!2d22.2908!3d55.2506!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTXCsDE1JzAyLjIiTiAyMsKwMTcnMjYuOSJF!5e0!3m2!1slt!2slt!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Aurika grožio salonas žemėlapyje"
              ></iframe>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-charcoal text-white py-12 border-t border-white/10">
        <div className="container mx-auto px-6 max-w-6xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-white/60 text-sm">© 2025 Grožio Studija Aurika. Visos teisės saugomos.</p>
            <p className="text-white/60 text-sm mt-1">{displayContact.address}</p>
          </div>
          <div className="flex items-center gap-4">
            <a href={displayContact.facebookUrl} target="_blank" rel="noreferrer" className="text-white/60 hover:text-gold transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur shadow-[0_-4px_20px_rgba(0,0,0,0.05)] lg:hidden z-40">
        <a
          href={`tel:${displayContact.phone.replace(/\s/g, "")}`}
          className="w-full bg-primary text-white py-4 rounded-sm flex justify-center items-center gap-2 uppercase tracking-wider font-medium shadow-lg"
        >
          <Phone className="w-5 h-5" />
          Skambinti Registracijai
        </a>
      </div>

      <div className="h-20 lg:hidden" />
    </main>
  );
}
