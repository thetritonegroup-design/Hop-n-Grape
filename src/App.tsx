import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Wine, Beer, Map, ShieldCheck, Clock, CheckCircle2, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function App() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 1000], [0, 300]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className="min-h-screen bg-bg text-text-main selection:bg-accent/20 font-sans">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          isScrolled
            ? "bg-bg/90 backdrop-blur-xl border-border-subtle py-4"
            : "bg-transparent border-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 flex items-center justify-center border border-accent text-accent">
              <Wine className="w-4 h-4" />
            </div>
            <span className="font-serif font-medium text-xl tracking-[2px] uppercase text-accent">Hop 'n Grape</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-[1px] uppercase text-text-main/70">
            <a href="#tours" className="hover:text-accent transition-colors">Tours</a>
            <a href="#about" className="hover:text-accent transition-colors">About</a>
            <a href="#reviews" className="hover:text-accent transition-colors">Reviews</a>
            <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
          </div>
          <button className="px-6 py-2.5 text-[12px] font-semibold bg-accent text-black uppercase tracking-[1px] hover:bg-accent/90 transition-all">
            Book Now
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden border-b border-border-subtle">
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent z-10" />
          <img
            src="https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&q=80&w=2000"
            alt="Marlborough Vineyard"
            className="w-full h-full object-cover object-right"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full pt-20">
          <div className="max-w-3xl">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.1 } }
              }}
            >
              <motion.div variants={fadeUpVariant} className="mb-6">
                <span className="text-[11px] font-semibold tracking-[4px] uppercase text-accent">
                  The Only Tour With A Winemaker Guide
                </span>
              </motion.div>
              
              <motion.h1 variants={fadeUpVariant} className="text-5xl md:text-7xl font-serif font-normal leading-[1.1] mb-6 text-balance text-text-main">
                Experience<br/>Marlborough's Finest.
              </motion.h1>
              
              <motion.p variants={fadeUpVariant} className="text-[16px] text-text-muted mb-8 leading-[1.6] max-w-md text-balance">
                Discover world-famous wines and craft beers with local experts. Premium, flexible, and tailored to give you the ultimate VIP treatment.
              </motion.p>
              
              <motion.div variants={fadeUpVariant} className="flex flex-col sm:flex-row items-center gap-4">
                <button className="w-full sm:w-auto px-6 py-3 bg-accent text-black text-[12px] uppercase tracking-[1px] font-semibold hover:bg-accent/90 transition-all flex items-center justify-center gap-2 group">
                  Explore Tours
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="w-full sm:w-auto px-6 py-3 bg-transparent text-text-main text-[12px] uppercase tracking-[1px] font-semibold border border-border-subtle hover:bg-white/5 transition-colors">
                  View Itineraries
                </button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Value Proposition / Grid Section */}
      <section id="tours" className="py-24 relative bg-bg border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="mb-16 max-w-2xl"
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-6 text-text-main">Why Choose Hop 'n Grape?</h2>
            <p className="text-text-muted text-[16px] leading-[1.6]">
              We go beyond the standard tasting room. Our winemaker-led tours open doors to places you can't go alone, offering an insider's perspective on Marlborough.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border-subtle border border-border-subtle">
            {[
              {
                icon: <Wine className="w-5 h-5" />,
                title: "Winemaker Guided",
                desc: "Learn directly from an industry professional. Thirsty for knowledge or just thirsty for wine, we cater to all levels."
              },
              {
                icon: <Map className="w-5 h-5" />,
                title: "Exclusive Access",
                desc: "Go behind the scenes. Taste wine straight from the barrel and visit boutique producers off the beaten path."
              },
              {
                icon: <Beer className="w-5 h-5" />,
                title: "Craft Beer Options",
                desc: "Not just wine. Taste ultra-premium, hand-crafted, award-winning local beers and ciders."
              },
              {
                icon: <Clock className="w-5 h-5" />,
                title: "Flexible Itineraries",
                desc: "Have a favorite winery? We'll do our best to get you there. Our tours adapt to your preferences."
              },
              {
                icon: <ShieldCheck className="w-5 h-5" />,
                title: "Premium Transport",
                desc: "Travel in comfort and style. We handle all the logistics so you can focus on enjoying the experience."
              },
              {
                icon: <CheckCircle2 className="w-5 h-5" />,
                title: "Seamless Booking",
                desc: "Easy reservations, clear communication, and flexible options to ensure your trip is stress-free."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i} 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }
                }}
                className="bg-surface p-8 group hover:bg-surface/80 transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  <div className="w-8 h-8 border border-accent flex items-center justify-center mb-6 text-accent group-hover:scale-110 transition-all duration-500">
                    {feature.icon}
                  </div>
                  <h3 className="text-[20px] font-serif mb-3 text-accent">{feature.title}</h3>
                  <p className="text-text-muted text-[13px] leading-[1.5]">
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Offerings (Split Layout) */}
      <section className="py-24 bg-bg border-b border-border-subtle relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-px bg-border-subtle border border-border-subtle mb-24">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1 bg-surface p-8 flex flex-col justify-center"
            >
              <div className="mb-6">
                <span className="text-[11px] font-semibold tracking-[4px] uppercase text-accent">Group Experiences</span>
              </div>
              <h3 className="text-4xl font-serif mb-6 text-accent">Daily Group Tours</h3>
              <p className="text-text-muted text-[16px] leading-[1.6] mb-8">
                Join our Full Day "Winemaker's Tour" which takes you into a modern working winery for a tour and tasting, before visiting cellar doors around Marlborough. Or for something extra special try our "Gourmet Gold" Winery Tour.
              </p>
              <ul className="space-y-4 mb-8">
                {["Full Day Winemaker's Tour", "Half Day Wino's Tour", "Gourmet Gold Experience", "Winery Express Tour"].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-text-main text-[13px]">
                    <div className="w-5 h-5 border border-accent flex items-center justify-center text-accent">
                      <CheckCircle2 className="w-3 h-3" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button className="self-start px-6 py-3 bg-transparent text-text-main text-[12px] uppercase tracking-[1px] font-semibold border border-border-subtle hover:bg-white/5 transition-all flex items-center gap-2 group">
                View Group Tours <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2 bg-surface relative min-h-[400px]"
            >
              <img 
                src="https://images.unsplash.com/photo-1559564484-e48b3e040ff4?auto=format&fit=crop&q=80&w=1200" 
                alt="Wine Tasting" 
                className="absolute inset-0 w-full h-full object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-8 right-8 px-6 py-4 bg-black/50 backdrop-blur-md border border-border-subtle text-[12px] tracking-[1px] uppercase text-text-main">
                LOCALE: MARLBOROUGH, NZ
              </div>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-px bg-border-subtle border border-border-subtle">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-surface relative min-h-[400px]"
            >
              <img 
                src="https://images.unsplash.com/photo-1585553616435-2dc0a54e271d?auto=format&fit=crop&q=80&w=1200" 
                alt="Private Tour Experience" 
                className="absolute inset-0 w-full h-full object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-8 left-8 px-6 py-4 bg-black/50 backdrop-blur-md border border-border-subtle text-[12px] tracking-[1px] uppercase text-text-main">
                EXPERIENCE: PRIVATE TASTING
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-surface p-8 flex flex-col justify-center"
            >
              <div className="mb-6">
                <span className="text-[11px] font-semibold tracking-[4px] uppercase text-accent">Tailored For You</span>
              </div>
              <h3 className="text-4xl font-serif mb-6 text-accent">Private & Custom Tours</h3>
              <p className="text-text-muted text-[16px] leading-[1.6] mb-8">
                Exclusive, tailored and flexible tour experience. Visit your favorite wineries without having to compromise with others in the group. Perfect for families, corporate groups, or cruise ship passengers arriving in Picton.
              </p>
              <ul className="space-y-4 mb-8">
                {["Fully customizable itinerary", "Cruise ship excursions from Picton", "Family-friendly winery options", "Corporate & group bookings"].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-text-main text-[13px]">
                    <div className="w-5 h-5 border border-accent flex items-center justify-center text-accent">
                      <CheckCircle2 className="w-3 h-3" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button className="self-start px-6 py-3 bg-transparent text-text-main text-[12px] uppercase tracking-[1px] font-semibold border border-border-subtle hover:bg-white/5 transition-all flex items-center gap-2 group">
                Enquire About Private Tours <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust / Proof Section */}
      <section id="reviews" className="py-24 bg-bg border-b border-border-subtle relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariant}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-6 text-text-main">Trusted by Thousands</h2>
            <p className="text-text-muted text-[16px] max-w-2xl">
              Don't just take our word for it. See what our guests have to say about their Marlborough experience.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-px bg-border-subtle border border-border-subtle">
            {[
              {
                text: "Absolutely the best wine tour we've ever been on. Having a winemaker as a guide makes a huge difference. The behind-the-scenes access was incredible.",
                author: "Sarah & James",
                rating: 5
              },
              {
                text: "A perfect day in Marlborough! They tailored the private tour exactly to our tastes, mixing big names with amazing boutique wineries we'd never heard of.",
                author: "Michael T.",
                rating: 5
              },
              {
                text: "Seamless from start to finish. Picked us up from our accommodation, great lunch recommendation, and fantastic wine knowledge. Highly recommend!",
                author: "Emma W.",
                rating: 5
              }
            ].map((review, i) => (
              <motion.div 
                key={i} 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }
                }}
                className="bg-surface p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-6 text-accent tracking-[2px] text-[14px]">
                    ★★★★★
                  </div>
                  <p className="text-text-muted text-[13px] leading-[1.6] mb-8">"{review.text}"</p>
                </div>
                <div className="flex items-center gap-4 border-t border-border-subtle pt-6">
                  <div className="w-8 h-8 border border-accent flex items-center justify-center font-serif text-[12px] text-accent">
                    {review.author.charAt(0)}
                  </div>
                  <p className="text-[11px] uppercase tracking-[1px] text-text-main">{review.author}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-16 flex flex-wrap justify-center items-center gap-16 opacity-50"
          >
            <div className="text-[14px] font-serif tracking-[4px] uppercase text-text-main">TRIPADVISOR</div>
            <div className="text-[14px] font-serif tracking-[4px] uppercase text-text-main">QUALMARK</div>
            <div className="text-[14px] font-serif tracking-[4px] uppercase text-text-main">TIAKI</div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-accent text-black relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-serif mb-8 text-balance"
          >
            Ready for an unforgettable Marlborough experience?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-black/70 text-[16px] mb-12 max-w-2xl mx-auto"
          >
            Book your tour today and let our local experts show you the best wine and beer the region has to offer.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="w-full sm:w-auto px-8 py-4 bg-black text-accent text-[12px] uppercase tracking-[1px] font-semibold hover:bg-black/90 transition-transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2">
              Book Your Tour Now
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-transparent text-black text-[12px] uppercase tracking-[1px] font-semibold border border-black/20 hover:bg-black/5 transition-colors">
              Contact Us
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-bg py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 flex items-center justify-center border border-accent text-accent">
              <Wine className="w-4 h-4" />
            </div>
            <span className="font-serif font-medium text-accent text-[16px] tracking-[2px] uppercase">Hop 'n Grape</span>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-[11px] uppercase tracking-[1px] text-text-muted">
            <a href="#" className="hover:text-accent transition-colors">Terms</a>
            <a href="#" className="hover:text-accent transition-colors">Privacy</a>
            <a href="#" className="hover:text-accent transition-colors">Cancellation Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Guest Code of Conduct</a>
          </div>
          <div className="text-[11px] uppercase tracking-[1px] text-text-muted/50">
            © {new Date().getFullYear()} Hop 'n Grape Tours. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

