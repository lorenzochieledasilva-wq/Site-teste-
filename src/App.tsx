import React, { useEffect, useRef } from 'react';
import { 
  ChefHat, 
  Clock, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  Star, 
  Menu as MenuIcon, 
  X, 
  ArrowRight,
  Flame,
  Droplets,
  Heart
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const heroRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hero Animations
    const ctx = gsap.context(() => {
      gsap.from('.hero-title', {
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: 'power4.out',
        delay: 0.5
      });

      gsap.from('.hero-sub', {
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.8
      });

      gsap.from('.hero-cta', {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        ease: 'back.out(1.7)',
        delay: 1.2,
        stagger: 0.2
      });

      // Reveal on Scroll
      const revealElements = document.querySelectorAll('.reveal');
      revealElements.forEach((el) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          y: 50,
          opacity: 0,
          duration: 1,
          ease: 'power2.out'
        });
      });

      // Parallax for Story Section
      gsap.to('.parallax-bg', {
        scrollTrigger: {
          trigger: storyRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        },
        y: 100,
        ease: 'none'
      });
    });

    return () => ctx.revert();
  }, []);

  const handleMagnetic = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    gsap.to(btn, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.3,
      ease: 'power2.out'
    });
  };

  const resetMagnetic = (e: React.MouseEvent<HTMLButtonElement>) => {
    gsap.to(e.currentTarget, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.3)'
    });
  };

  return (
    <div className="min-h-screen selection:bg-primary selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-nav px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <Flame className="text-white w-6 h-6" />
          </div>
          <span className="font-serif text-2xl font-bold tracking-tighter">SAN BEPPE</span>
        </div>
        
        <div className="hidden md:flex gap-8 text-sm font-semibold uppercase tracking-widest">
          <a href="#story" className="hover:text-primary transition-colors">A Arte</a>
          <a href="#menu" className="hover:text-primary transition-colors">Menu</a>
          <a href="#testimonials" className="hover:text-primary transition-colors">Experiências</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contato</a>
        </div>

        <button 
          className="bg-primary hover:bg-red-700 text-white px-6 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105"
          onClick={() => window.open('https://wa.me/5554999862056', '_blank')}
        >
          PEDIR AGORA
        </button>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?q=80&w=2070&auto=format&fit=crop" 
            alt="Neapolitan Pizza" 
            className="w-full h-full object-cover opacity-40 scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/40 to-dark"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <span className="inline-block mb-4 text-secondary font-semibold tracking-[0.3em] uppercase text-sm reveal">
            Vera Pizza Napoletana
          </span>
          <h1 className="hero-title text-5xl md:text-8xl font-bold mb-6 leading-tight">
            A Tradição de Nápoles, <br />
            <span className="text-primary italic">o Coração de Farroupilha.</span>
          </h1>
          <p className="hero-sub text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Pizzas de fermentação natural, ingredientes selecionados e o segredo da massa leve que conquista gerações.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <button 
              onMouseMove={handleMagnetic}
              onMouseLeave={resetMagnetic}
              className="hero-cta magnetic-button bg-primary text-white px-10 py-4 rounded-full font-bold text-lg flex items-center gap-2 group"
            >
              Reservar Experiência
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onMouseMove={handleMagnetic}
              onMouseLeave={resetMagnetic}
              className="hero-cta magnetic-button border border-white/20 hover:bg-white/10 text-white px-10 py-4 rounded-full font-bold text-lg transition-all"
            >
              Ver Cardápio
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Storytelling Section */}
      <section id="story" ref={storyRef} className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative reveal">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2070&auto=format&fit=crop" 
              alt="Dough Preparation" 
              className="rounded-2xl shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 bg-secondary p-8 rounded-2xl z-20 hidden md:block">
              <span className="block text-dark font-serif text-4xl font-bold">48h</span>
              <span className="text-dark/70 text-xs uppercase font-bold tracking-widest">Fermentação</span>
            </div>
          </div>
          
          <div className="reveal">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
              A Arte da <span className="text-secondary">Massa Viva.</span>
            </h2>
            <div className="space-y-6 text-muted text-lg font-light leading-relaxed">
              <p>
                Não é apenas farinha e água. É um organismo vivo que respeitamos. Nossa massa descansa por no mínimo 48 horas, permitindo que a natureza faça seu trabalho.
              </p>
              <p>
                O resultado? Uma borda aerada (o famoso <span className="text-offwhite italic">cornicione</span>), centro fino e uma digestibilidade incomparável.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-8">
                <div className="text-center">
                  <Droplets className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <span className="text-xs uppercase font-bold tracking-tighter">Hidratação</span>
                </div>
                <div className="text-center">
                  <Clock className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <span className="text-xs uppercase font-bold tracking-tighter">Paciência</span>
                </div>
                <div className="text-center">
                  <Heart className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <span className="text-xs uppercase font-bold tracking-tighter">Paixão</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Highlights */}
      <section id="menu" ref={menuRef} className="py-24 bg-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 reveal">
            <span className="text-primary font-bold tracking-widest uppercase text-sm">Seleção do Chef</span>
            <h2 className="text-4xl md:text-6xl font-bold mt-2">Destaques Editoriais</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Margherita D.O.P",
                desc: "Tomates San Marzano, Mozzarella di Bufala, Manjericão Fresco e Azeite de Oliva Extra Virgem.",
                price: "R$ 68",
                img: "https://images.unsplash.com/photo-1598023696416-0193a0bcd302?q=80&w=1936&auto=format&fit=crop"
              },
              {
                name: "Diavola",
                desc: "Salame Picante Italiano, Mozzarella, Pimenta Calabresa e um toque de mel picante da casa.",
                price: "R$ 74",
                img: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=2076&auto=format&fit=crop"
              },
              {
                name: "Burrata & Parma",
                desc: "Presunto de Parma 12 meses, Burrata cremosa ao centro, Rúcula e redução de Balsâmico.",
                price: "R$ 89",
                img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop"
              }
            ].map((pizza, i) => (
              <div key={i} className="reveal group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-6">
                  <img 
                    src={pizza.img} 
                    alt={pizza.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                    <button className="bg-white text-dark px-6 py-2 rounded-full font-bold text-sm">Ver Detalhes</button>
                  </div>
                </div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-2xl font-bold">{pizza.name}</h3>
                  <span className="text-secondary font-bold">{pizza.price}</span>
                </div>
                <p className="text-muted font-light text-sm leading-relaxed">{pizza.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section id="testimonials" className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center reveal">
          <div className="flex justify-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-secondary text-secondary" />
            ))}
          </div>
          <blockquote className="text-2xl md:text-4xl font-serif italic leading-snug mb-8">
            "A melhor experiência que já tive fora da Itália. O ambiente do 'Seu Portuga' é acolhedor e a pizza é uma obra de arte. A massa leve é o grande diferencial."
          </blockquote>
          <cite className="not-italic font-bold tracking-widest uppercase text-sm text-muted">
            — Ricardo Silveira, Guia Gastronômico RS
          </cite>
          <div className="mt-12 flex justify-center gap-8 opacity-50 grayscale">
            <span className="font-bold text-xl">TripAdvisor 4.9</span>
            <span className="font-bold text-xl">Google 4.8</span>
          </div>
        </div>
      </section>

      {/* Contact & Location */}
      <section id="contact" className="py-24 bg-white/5">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
          <div className="reveal">
            <h2 className="text-4xl md:text-6xl font-bold mb-8">Onde a <span className="text-primary">Mágica</span> Acontece.</h2>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Endereço</h4>
                  <p className="text-muted">Maximiliano Thomáz Dorigon, nº 40<br />São José, Farroupilha - RS</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Reservas & Delivery</h4>
                  <p className="text-muted">(54) 99986-2056</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
                  <Clock className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Horários</h4>
                  <p className="text-muted">Terça a Domingo: 18:30 — 23:30</p>
                </div>
              </div>
            </div>
          </div>

          <div className="reveal h-[400px] rounded-2xl overflow-hidden border border-white/10 relative">
            {/* Placeholder for Map */}
            <div className="absolute inset-0 bg-dark flex flex-col items-center justify-center text-center p-8">
              <MapPin className="w-12 h-12 text-primary mb-4 animate-pulse" />
              <p className="font-serif text-xl mb-4">Estamos te esperando em Farroupilha</p>
              <button 
                className="bg-white text-dark px-8 py-3 rounded-full font-bold hover:bg-secondary hover:text-dark transition-colors"
                onClick={() => window.open('https://maps.google.com/?q=Maximiliano+Thomáz+Dorigon+40+Farroupilha', '_blank')}
              >
                Abrir no Google Maps
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer ref={footerRef} className="py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Flame className="text-white w-4 h-4" />
            </div>
            <span className="font-serif text-xl font-bold tracking-tighter">SAN BEPPE</span>
          </div>
          
          <p className="text-muted text-sm">
            © 2025 Pizzaria San Beppe. Todos os direitos reservados.
          </p>

          <div className="flex gap-6">
            <a href="#" className="text-muted hover:text-primary transition-colors"><Instagram /></a>
            <a href="#" className="text-muted hover:text-primary transition-colors"><Facebook /></a>
          </div>
        </div>
      </footer>

      {/* Floating Action Button for Mobile */}
      <div className="fixed bottom-6 right-6 z-50 md:hidden">
        <button 
          className="w-16 h-16 bg-primary rounded-full shadow-2xl flex items-center justify-center text-white animate-pulse"
          onClick={() => window.open('https://wa.me/5554999862056', '_blank')}
        >
          <Phone className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
}
