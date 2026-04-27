/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Smile, 
  ShieldCheck, 
  Activity, 
  Stethoscope, 
  X,
  Menu,
  MessageSquare,
  Star,
  Quote
} from 'lucide-react';
import { cn } from './lib/utils';
import { db, auth } from './lib/firebase';
import { collection, addDoc, serverTimestamp, query, orderBy, onSnapshot } from 'firebase/firestore';
import { GoogleAuthProvider, signInWithPopup, onAuthStateChanged, User } from 'firebase/auth';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 sm:px-12 py-6 sm:py-8",
      isScrolled ? "bg-white/95 backdrop-blur-md border-b border-editorial-line py-4 sm:py-6" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-baseline gap-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-40 hidden sm:block">Casablanca</span>
            <div className="h-[1px] w-8 bg-black opacity-10 hidden sm:block"></div>
            <div className="leading-tight">
              <span className="serif italic text-xl font-medium tracking-tight">Dr. Ismail El Khal</span>
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-10 text-[11px] uppercase tracking-[0.2em] font-bold">
          <motion.a href="#services" whileHover={{ color: '#d4af37' }} className="hover:text-accent transition-colors relative group">
            Services
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent group-hover:w-full transition-all duration-300"></span>
          </motion.a>
          <motion.a href="#about" whileHover={{ color: '#d4af37' }} className="hover:text-accent transition-colors relative group">
            À propos
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent group-hover:w-full transition-all duration-300"></span>
          </motion.a>
          <motion.a href="#contact" whileHover={{ color: '#d4af37' }} className="hover:text-accent transition-colors relative group">
            Contact
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent group-hover:w-full transition-all duration-300"></span>
          </motion.a>
          <motion.a 
            href="#booking"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary text-white px-8 py-3 rounded-none hover:bg-accent transition-all shadow-lg hover:shadow-xl"
          >
            Réserver
          </motion.a>
        </div>

        <button 
          className="md:hidden p-2 text-primary"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-editorial-bg z-[60] flex flex-col p-8"
          >
            <div className="flex justify-end mb-12">
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 border rounded-full">
                <X />
              </button>
            </div>
            <div className="flex flex-col gap-8 text-2xl font-serif">
              <a href="#services" onClick={() => setIsMobileMenuOpen(false)}>Services</a>
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>À propos</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
              <a 
                href="#booking" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-primary text-white text-center py-4 rounded-xl"
              >
                Prendre RDV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] sm:min-h-screen flex items-center pt-24 sm:pt-32 pb-16 sm:pb-20 overflow-hidden bg-editorial-bg">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-accent/3 rounded-full blur-3xl"></div>
      </div>
      <div className="max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="md:col-span-7"
        >
          <div className="flex items-center gap-4 mb-6 sm:mb-8">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: 48 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="h-[2px] bg-gradient-to-r from-accent to-accent/30"
            ></motion.div>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-accent">Excellence Dentaire</span>
          </div>
          <h1 className="text-5xl sm:text-7xl lg:text-[112px] leading-[0.95] tracking-tight mb-8 sm:mb-12 serif">
            Centre dentaire<br />
            <span className="italic font-normal bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">Inara</span>
          </h1>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6">
            <motion.a 
              href="#booking" 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative bg-primary text-white px-12 py-5 rounded-none flex items-center justify-center gap-3 overflow-hidden uppercase text-xs font-bold tracking-[0.2em]"
            >
              <span className="relative z-10">Prendre rendez-vous</span>
              <div className="absolute inset-0 bg-accent -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
            </motion.a>
            <motion.a 
              href="tel:0699983097" 
              whileHover={{ scale: 1.02 }}
              className="border border-primary/10 bg-editorial-bg/50 backdrop-blur-sm px-10 py-5 rounded-none flex items-center justify-center gap-2 hover:border-accent hover:shadow-lg transition-all text-sm font-semibold"
            >
              <Phone size={16} />
              06 99 98 30 97
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="md:col-span-5 relative"
        >
          <div className="relative z-10 border border-editorial-line p-2 bg-editorial-bg shadow-2xl">
            <img 
              src="https://i.postimg.cc/MGRMwSVx/OIP.webp" 
              alt="Intérieur Clinique Dentaire Inara" 
              className="w-full aspect-[3/4] object-cover transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          <motion.div 
            animate={{ y: [0, 10, 0], x: [0, 5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -bottom-6 -right-6 w-32 h-32 border-r-2 border-b-2 border-accent/20"
          ></motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const ServiceCard = ({ icon: Icon, title, description, delay }: { icon: any, title: string, description: string, delay: number, key?: any }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, ease: "easeOut" }}
    whileHover={{ y: -8 }}
    className="bg-editorial-bg p-8 sm:p-10 rounded-none border border-editorial-line hover:border-accent hover:shadow-[0_32px_64px_-16px_rgba(212,175,55,0.2)] group relative overflow-hidden will-change-transform flex flex-col transition-all duration-500"
  >
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
    <div className="absolute -top-10 -right-10 w-20 h-20 bg-accent/5 rounded-full group-hover:bg-accent/10 transition-colors duration-700"></div>
    <div className="w-14 h-14 flex items-center justify-center mb-8 text-accent/30 group-hover:text-accent transition-all duration-500 relative z-10 bg-accent/5 rounded-lg group-hover:shadow-lg">
      <Icon size={32} strokeWidth={1} />
    </div>
    <h3 className="serif text-3xl mb-4 group-hover:italic transition-all duration-500">{title}</h3>
    <p className="text-primary/50 text-sm leading-relaxed mb-8 flex-grow group-hover:text-primary/70 transition-colors">
      {description}
    </p>
    <motion.a 
      href="#booking" 
      whileHover={{ x: 4 }}
      className="text-[10px] uppercase tracking-[0.3em] font-bold border-b border-editorial-line pb-1 self-start group-hover:border-accent transition-colors will-change-[border-color] inline-flex items-center gap-2"
    >
      Sur rendez-vous
      <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.a>
  </motion.div>
);

const Services = () => {
  const services = [
    {
      icon: Activity,
      title: "Implantologie",
      description: "Des solutions de restauration dentaire définitives alliant technologie numérique et esthétique naturelle."
    },
    {
      icon: Smile,
      title: "Prothèses & Céramique",
      description: "Restauration esthétique par couronnes, facettes et céramiques dentaires adaptées à votre occlusion."
    },
    {
      icon: Stethoscope,
      title: "Orthodontie",
      description: "Architecture du sourire via aligneurs invisibles et systèmes de précision pour un alignement idéal."
    },
    {
      icon: ShieldCheck,
      title: "Soins d'Urgence",
      description: "Protocoles d'intervention prioritaires pour une prise en charge immédiate de vos douleurs aiguës."
    },
    {
      icon: Activity,
      title: "Radiologie 3D",
      description: "Plateau d'imagerie diagnostique de pointe permettant des analyses structurales millimétrées."
    },
    {
      icon: ShieldCheck,
      title: "Esthétique Fine",
      description: "Conception sur-mesure de facettes en céramique pour une harmonie faciale complète."
    }
  ];

  return (
    <section id="services" className="py-20 sm:py-32 bg-editorial-bg">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="mb-16 sm:mb-24 grid lg:grid-cols-2 gap-12 items-end border-b border-editorial-line pb-12">
          <div className="max-w-xl">
            <span className="text-accent uppercase tracking-[0.4em] font-bold text-[10px] mb-6 block">Le Plateau Technique</span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl serif leading-tight">Spécialités & <br /><span className="italic">Innovations</span></h2>
          </div>
          <div className="relative hidden lg:block">
            <div className="absolute -inset-3 border border-accent/25 pointer-events-none" />
            <div className="relative border border-editorial-line bg-white p-3 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.25)]">
              <div className="absolute top-5 left-5 bg-primary text-white text-[10px] uppercase tracking-[0.2em] font-bold px-3 py-1 z-10">
                Cabinet
              </div>
              <img 
                src="https://i.postimg.cc/CxdB5DTM/116989777-294059615198957-7577024511908435670-n.jpg" 
                alt="Entrée de la Clinique Dentaire Californie" 
                className="w-full h-56 object-cover object-center transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="mt-3 pt-3 border-t border-editorial-line flex items-center justify-between text-[10px] uppercase tracking-[0.15em] font-bold text-primary/50">
                <span>Entrée Principale</span>
                <span>Casablanca</span>
              </div>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard 
              key={s.title}
              icon={s.icon}
              title={s.title}
              description={s.description}
              delay={i * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const AppointmentForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Consultation Générale',
    date: '',
    time: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await addDoc(collection(db, 'appointments'), {
        ...formData,
        status: 'pending',
        createdAt: serverTimestamp()
      });

      const message = `Bonjour Dr. Lemseffer, je souhaite prendre un rendez-vous.%0A%0A*Détails du Patient:*%0A- Nom: ${formData.name}%0A- Téléphone: ${formData.phone}%0A- Service: ${formData.service}%0A- Heure souhaitée: ${formData.date} à ${formData.time}%0A%0A*Note:* ${formData.notes || 'Aucune'}`;
      const whatsappUrl = `https://wa.me/212652525114?text=${message}`;
      window.open(whatsappUrl, '_blank');
      
      setIsSuccess(true);
      setFormData({ name: '', phone: '', service: 'Consultation Générale', date: '', time: '', notes: '' });
    } catch (error) {
      console.error("Error submitting appointment:", error);
      alert("Une erreur est survenue.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="booking" className="py-20 sm:py-32 bg-editorial-bg text-primary border-y border-editorial-line">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
          <div className="lg:col-span-5">
            <span className="text-accent uppercase tracking-[0.3em] font-bold text-[10px] mb-6 sm:mb-8 block underline underline-offset-8">Réservations</span>
            <h2 className="text-4xl sm:text-6xl serif mb-8 sm:mb-10 leading-tight">Demande de <br /><span className="italic">Rendez-vous</span></h2>
            <p className="text-primary/60 text-base mb-10 sm:mb-12 leading-relaxed">
              Nous privilégions une communication directe. Remplissez ce formulaire d'intention et vous serez redirigé vers notre ligne WhatsApp sécurisée pour finalisation.
            </p>
            
            <div className="space-y-8 sm:space-y-12">
              <div className="flex items-start gap-4">
                <div className="h-[40px] w-0.5 bg-accent"></div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-bold opacity-30 mb-2">Assistance Directe</h4>
                  <a href="tel:0699983097" className="text-xl sm:text-2xl font-semibold tracking-tight hover:text-accent transition-colors">06 99 98 30 97</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="h-[40px] w-0.5 bg-slate-200"></div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-bold opacity-30 mb-2">Horaires de Consultation</h4>
                  <p className="text-sm italic">9:00 — 19:30 sans interruption</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-editorial-bg p-8 sm:p-12 lg:p-20 border border-editorial-line shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)]">
            {isSuccess ? (
              <div className="py-20 text-center animate-in fade-in zoom-in duration-500">
                <h3 className="serif text-4xl mb-6 italic text-accent">Transmission Réussie</h3>
                <p className="text-primary/50 mb-10 max-w-sm mx-auto">Votre demande est en cours de traitement. Notre équipe vous contactera sur WhatsApp pour confirmer l'horaire précis.</p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="border-b border-accent text-accent text-[10px] uppercase font-bold tracking-widest pb-1 hover:opacity-70 transition-opacity"
                >
                  Nouvelle demande
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-12">
                <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-4 border-b border-editorial-line pb-4 focus-within:border-accent transition-colors">
                    <label className="text-[10px] uppercase font-bold tracking-widest opacity-30">Votre Identité</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-transparent border-none p-0 focus:ring-0 serif text-2xl italic placeholder:opacity-20"
                      placeholder="Nom & Prénom"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-4 border-b border-editorial-line pb-4 focus-within:border-accent transition-colors">
                    <label className="text-[10px] uppercase font-bold tracking-widest opacity-30">Numéro de Contact</label>
                    <input 
                      required
                      type="tel" 
                      className="w-full bg-transparent border-none p-0 focus:ring-0 text-2xl font-light tracking-tight"
                      placeholder="06 XX XX XX XX"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-4 border-b border-editorial-line pb-4 focus-within:border-accent transition-colors">
                  <label className="text-[10px] uppercase font-bold tracking-widest opacity-30">Procédure Souhaitée</label>
                  <select 
                    className="w-full bg-transparent border-none p-0 focus:ring-0 serif text-2xl appearance-none cursor-pointer"
                    value={formData.service}
                    onChange={e => setFormData({...formData, service: e.target.value})}
                  >
                    <option>Consultation Générale</option>
                    <option>Implantologie</option>
                    <option>Chirurgie de pointe</option>
                    <option>Blanchiment Laser</option>
                    <option>Orthodontie Invisible</option>
                    <option>Urgence Dentaire</option>
                  </select>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-4 border-b border-editorial-line pb-4">
                    <label className="text-[10px] uppercase font-bold tracking-widest opacity-30">Disponibilité Souhaitée</label>
                    <input 
                      required
                      type="date" 
                      className="w-full bg-transparent border-none p-0 focus:ring-0 text-lg cursor-pointer"
                      value={formData.date}
                      onChange={e => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                  <div className="space-y-4 border-b border-editorial-line pb-4">
                    <label className="text-[10px] uppercase font-bold tracking-widest opacity-30">Horaire Préférentiel</label>
                    <input 
                      required
                      type="time" 
                      className="w-full bg-transparent border-none p-0 focus:ring-0 text-lg cursor-pointer"
                      value={formData.time}
                      onChange={e => setFormData({...formData, time: e.target.value})}
                    />
                  </div>
                </div>

                <button 
                  disabled={isSubmitting}
                  className="group relative w-full bg-primary text-white py-8 text-[11px] uppercase font-bold tracking-[0.4em] overflow-hidden transition-all hover:pr-12"
                >
                  <span className="relative z-10">{isSubmitting ? "Initialisation..." : "Confirmer le rendez-vous"}</span>
                  <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                  <MessageSquare className="absolute right-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500" size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "Fatima El Mansouri",
      role: "Patient",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
      text: "Une expérience exceptionnelle du début à la fin. Dr.Ismail El Khal expertise technique et approche humaine avec une finesse remarquable."
    },
    {
      name: "Karim Bennani",
      role: "Patient",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      text: "Le cabinet incarne la perfection. Chaque détail, de la technologie au confort, respire le luxe. Les résultats de mon implant dépassent mes attentes les plus élevées."
    },
    {
      name: "Amira Jaidi",
      role: "Patient",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
      text: "C'est bien plus qu'une clinique dentaire - c'est un sanctuaire du savoir-faire. Dr.Ismail El Khal écoute, comprend, et livre des œuvres d'art esthétiques."
    }
  ];

  return (
    <section className="py-20 sm:py-32 bg-editorial-bg border-t border-editorial-line">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="mb-16 sm:mb-24">
          <span className="text-accent uppercase tracking-[0.4em] font-bold text-[10px] mb-6 block">Confiance & Reconnaissance</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl serif leading-tight">Voix de nos <br /><span className="italic">Patients</span></h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-editorial-bg border border-editorial-line p-8 sm:p-10 rounded-none group relative overflow-hidden hover:border-accent transition-all duration-500"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="flex items-start justify-between mb-6">
                <Quote className="text-accent/20 group-hover:text-accent/40 transition-colors" size={28} />
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-accent text-accent" />
                  ))}
                </div>
              </div>
              
              <p className="text-primary/70 text-sm sm:text-base leading-relaxed italic mb-8 serif min-h-[120px]">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center gap-4 pt-8 border-t border-editorial-line">
                <div className="w-12 h-12 rounded-full bg-accent/10 overflow-hidden border border-accent/20 flex-shrink-0">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-grow">
                  <h4 className="text-sm font-bold serif">{testimonial.name}</h4>
                  <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-20 sm:py-32 bg-editorial-bg">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <span className="text-accent uppercase tracking-[0.4em] font-bold text-[10px] mb-6 sm:mb-8 block">Coordonnées</span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl serif leading-tight mb-12 sm:mb-16">Visitez notre <br /><span className="italic">Cabinet</span></h2>
            
            <div className="space-y-12">
              <motion.div 
                className="flex gap-8 group cursor-pointer"
                whileHover={{ x: 8 }}
              >
                <div className="w-px h-12 bg-gradient-to-b from-editorial-line via-editorial-line to-transparent group-hover:from-accent group-hover:via-accent group-hover:to-accent/20 transition-all duration-500"></div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-bold opacity-30 mb-2">Localisation Physique</h4>
                  <p className="text-sm font-medium leading-relaxed max-w-sm group-hover:text-accent transition-colors">G9RW+29R, 5 Avenue Dakhla Inara 1<br />Angle Bd El Qods et, Av. de Dakhla, Casablanca</p>
                </div>
              </motion.div>
              <motion.div 
                className="flex gap-8 group cursor-pointer"
                whileHover={{ x: 8 }}
              >
                <div className="w-px h-12 bg-gradient-to-b from-editorial-line via-editorial-line to-transparent group-hover:from-accent group-hover:via-accent group-hover:to-accent/20 transition-all duration-500"></div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-bold opacity-30 mb-2">Cycle d'Ouverture</h4>
                  <p className="text-sm font-medium group-hover:text-accent transition-colors">Lundi au Samedi dès 09:00</p>
                </div>
              </motion.div>
              <motion.div 
                className="flex gap-8 group cursor-pointer"
                whileHover={{ x: 8 }}
              >
                <div className="w-px h-12 bg-gradient-to-b from-accent via-accent to-accent/30 transition-all duration-500"></div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-bold opacity-30 mb-2">Espace Urgentiste</h4>
                  <a href="tel:0699983097" className="text-sm font-semibold text-accent group-hover:scale-105 transition-transform inline-block">06 99 98 30 97</a>
                </div>
              </motion.div>
            </div>
          </div>
          
          <div className="border border-editorial-line p-3 bg-editorial-bg relative group">
            <div className="overflow-hidden aspect-square lg:aspect-auto lg:min-h-[500px]">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13302.302131342172!2d-7.6019516!3d33.538419999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda6337e71cb4299%3A0x3c2c55b3b40ebc6f!2sCentre%20dentaire%20Inara%20-%20Docteur%20Ismail%20El%20Khal!5e0!3m2!1sfr!2sma!4v1777322694788!5m2!1sfr!2sma" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="transition-all duration-700 h-full min-h-[450px]"
              ></iframe>
            </div>
            <div className="absolute inset-x-0 bottom-12 flex justify-center px-10 pointer-events-none">
              <a 
                href="https://maps.app.goo.gl/432drnuFptuBAxSx8" 
                target="_blank" 
                rel="noreferrer"
                className="bg-primary text-white px-10 py-5 rounded-none text-xs uppercase font-bold tracking-[0.2em] flex items-center gap-3 hover:bg-accent transition-colors shadow-2xl pointer-events-auto"
              >
                Ouvrir dans Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-editorial-bg py-20 sm:py-32 border-t-2 border-editorial-line relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/3 rounded-full blur-3xl pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-16 mb-20 sm:mb-32 relative z-10">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="col-span-2"
          >
            <div className="serif italic text-3xl mb-6 text-primary">Dr. Ismail El Khal</div>
            <p className="text-primary/50 text-sm max-w-xs leading-relaxed">
              Une vision éditoriale de la dentisterie moderne, où chaque sourire est traité comme une œuvre singulière au cœur de Casablanca.
            </p>
          </motion.div>
          
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest font-bold text-accent/60 mb-8 pb-4 border-b border-editorial-line">Navigation</span>
            <ul className="space-y-4 text-xs font-bold uppercase tracking-widest">
              <li><motion.a href="#services" whileHover={{ x: 4 }} className="hover:text-accent transition-colors inline-block">Services</motion.a></li>
              <li><motion.a href="#about" whileHover={{ x: 4 }} className="hover:text-accent transition-colors inline-block">Philosophie</motion.a></li>
              <li><motion.a href="#booking" whileHover={{ x: 4 }} className="hover:text-accent transition-colors inline-block">Réservation</motion.a></li>
            </ul>
          </div>

          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest font-bold text-accent/60 mb-8 pb-4 border-b border-editorial-line">Spécialités</span>
            <ul className="space-y-4 text-xs font-medium">
              <li className="serif italic text-primary/70 hover:text-accent transition-colors cursor-default">Implantologie</li>
              <li className="serif italic text-primary/70 hover:text-accent transition-colors cursor-default">Orthodontie</li>
              <li className="serif italic text-primary/70 hover:text-accent transition-colors cursor-default">Blanchiment</li>
            </ul>
          </div>

          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest font-bold text-accent/60 mb-6">Urgence</span>
            <div className="h-1 w-12 bg-gradient-to-r from-accent to-accent/30 mb-6"></div>
            <a href="tel:0699983097" className="text-lg font-bold hover:text-accent transition-colors">06 99 98 30 97</a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center pt-12 border-t border-editorial-line text-[10px] uppercase tracking-[0.2em] font-bold text-primary/40 gap-6 relative z-10">
          <span>&copy; 2026 Clinique Dentaire Inara. All rights reserved.</span>
          <span className="text-accent/60">Magazine Edition No. 01</span>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

const AdminDashboard = () => {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'appointments'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setAppointments(data);
      setLoading(false);
    }, (error) => {
      console.error("Dashboard listen error:", error);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-editorial-bg pt-32 px-12 pb-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-20 border-b border-editorial-line pb-12">
          <div>
            <span className="text-accent uppercase tracking-[0.4em] font-bold text-[10px] mb-4 block">Administration</span>
            <h1 className="text-5xl serif italic font-medium">Archive des RDV</h1>
          </div>
          <button 
            onClick={() => auth.signOut()}
            className="text-[10px] uppercase font-bold tracking-widest border-b border-red-200 text-red-500 pb-1"
          >
            Déconnexion
          </button>
        </div>

        {loading ? (
          <div className="py-20 text-center serif italic opacity-40">Consultation des archives...</div>
        ) : (
          <div className="space-y-px bg-editorial-line border border-editorial-line">
            {appointments.length === 0 ? (
              <div className="bg-editorial-bg p-24 text-center">
                <p className="serif italic text-primary/30">L'archive est vide pour le moment.</p>
              </div>
            ) : (
              appointments.map((apt) => (
                <div key={apt.id} className="bg-editorial-bg p-8 grid md:grid-cols-12 gap-8 items-center hover:opacity-80 transition-colors">
                  <div className="md:col-span-3">
                    <h4 className="serif text-xl mb-1 italic">{apt.name}</h4>
                    <p className="text-[10px] uppercase tracking-widest font-bold opacity-30">{apt.phone}</p>
                  </div>
                  
                  <div className="md:col-span-4 grid grid-cols-2 gap-8">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-accent/40 block mb-2">Procédure</span>
                      <span className="text-sm font-medium">{apt.service}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-primary/20 block mb-2">Chronologie</span>
                      <span className="text-sm">{apt.date} — {apt.time}</span>
                    </div>
                  </div>

                  <div className="md:col-span-2 flex justify-center">
                    <span className={cn(
                      "text-[10px] uppercase font-bold tracking-widest border px-3 py-1",
                      apt.status === 'pending' ? 'border-amber-200 text-amber-600' : 'border-accent/20 text-accent'
                    )}>
                      {apt.status}
                    </span>
                  </div>

                  <div className="md:col-span-3 flex justify-end gap-1">
                    <a 
                      href={`tel:${apt.phone}`}
                      className="px-6 py-3 border border-editorial-line text-[10px] uppercase font-bold tracking-widest hover:bg-slate-50 transition-colors"
                    >
                      Appel
                    </a>
                    <a 
                      href={`https://wa.me/${apt.phone.replace(/\s/g, '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-6 py-3 bg-accent text-white text-[10px] uppercase font-bold tracking-widest"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isAdminMode, setIsAdminMode] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (!u) setIsAdminMode(false);
    });
    return () => unsubscribe();
  }, []);

  const handleAdminLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      setIsAdminMode(true);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  if (isAdminMode && user) {
    return <AdminDashboard />;
  }

  return (
    <div className="selection:bg-accent/30">
      <Navbar />
      <Hero />
      
      {/* About Section */}
      <section id="about" className="py-20 sm:py-32 bg-editorial-bg border-b border-editorial-line">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
            <div className="lg:col-span-6 relative">
              <div className="border border-editorial-line p-3 bg-editorial-bg">
                <img 
                  src="https://i.postimg.cc/KzRWj0cM/82a699fd-2b5f-4574-a9e1-ffd9255cfef8.jpg" 
                  alt="Dr.Ismail El Khal " 
                  className="w-full relative z-10"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute top-12 -left-6 sm:-left-12 serif text-6xl sm:text-8xl opacity-10 italic pointer-events-none"></div>
              <div className="absolute -top-10 right-6 w-32 h-32 rounded-full border border-editorial-line p-1 bg-editorial-bg shadow-xl overflow-hidden hidden lg:block z-20">
                <img 
                  src="https://i.postimg.cc/G2yj6VhD/117039483-2946417158818437-6235601076645570834-n.jpg" 
                  alt="Espace d'accueil" 
                  className="w-full h-full object-cover rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="flex items-center gap-4 mb-6 sm:mb-8">
                <div className="h-[2px] w-12 bg-accent"></div>
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-accent">L'Engagement</span>
              </div>
              <h2 className="text-4xl sm:text-6xl serif leading-[1.1] mb-6 sm:mb-10">L'Art de la<br /><span className="italic">Médecine Fine</span></h2>
              <p className="text-primary/70 text-base sm:text-lg mb-10 sm:mb-12 leading-relaxed serif">
                À la Clinique Dentaire Inara, nous transcendons le simple soin pour offrir une expérience esthétique et fonctionnelle supérieure. Chaque patient bénéficie d'une analyse architecturale unique de son sourire au sein de notre cabinet à Casablanca.
              </p>
              <div className="grid grid-cols-2 gap-8 sm:gap-12 mb-16 border-t border-editorial-line pt-12">
                <div>
                  <h4 className="text-3xl sm:text-4xl serif mb-2">15<span className="text-accent italic">+</span></h4>
                  <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold">Années de Maîtrise</p>
                </div>
                <div>
                  <h4 className="text-3xl sm:text-4xl serif mb-2">5 000<span className="text-accent italic">+</span></h4>
                  <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold">Cas Réalisés</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Services />

      <AppointmentForm />
      <Testimonials />
      <Contact />

      <Footer />
    </div>
  );
}
