import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu as MenuIcon, X, MapPin, Phone, Clock, Star, 
  ChefHat, Leaf, Users, Moon, IndianRupee, MessageCircle,
  Instagram, Facebook, ChevronRight, Utensils
} from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800">
      {/* Navigation */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div 
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => scrollToSection('home')}
            >
              <Utensils className={`w-8 h-8 ${isScrolled ? 'text-orange-600' : 'text-white'}`} />
              <span className={`font-serif text-2xl font-bold tracking-tight ${isScrolled ? 'text-stone-900' : 'text-white'}`}>
                Grillicious
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {['About', 'Menu', 'Gallery', 'Reviews', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium uppercase tracking-wider hover:text-orange-500 transition-colors ${
                    isScrolled ? 'text-stone-600' : 'text-stone-200'
                  }`}
                >
                  {item}
                </button>
              ))}
              <button 
                onClick={() => scrollToSection('reservation')}
                className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-colors shadow-md"
              >
                Book Table
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={isScrolled ? 'text-stone-900' : 'text-white'}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-stone-100 shadow-lg overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-1 flex flex-col">
                {['About', 'Menu', 'Gallery', 'Reviews', 'Contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="block px-3 py-4 text-base font-medium text-stone-800 hover:bg-stone-50 hover:text-orange-600 text-left border-b border-stone-100"
                  >
                    {item}
                  </button>
                ))}
                <button 
                  onClick={() => scrollToSection('reservation')}
                  className="mt-4 w-full bg-orange-600 text-white px-6 py-3 rounded-xl text-base font-medium shadow-md"
                >
                  Book a Table
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1920&auto=format&fit=crop" 
            alt="Restaurant Ambience" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-stone-900/60 mix-blend-multiply"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-amber-400 font-medium tracking-[0.2em] uppercase text-sm md:text-base mb-4 block">
              Welcome to Zoella
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-tight">
              Experience Delicious Dining at Grillicious
            </h1>
            <p className="text-lg md:text-xl text-stone-200 mb-10 max-w-2xl mx-auto font-light">
              Enjoy authentic North Indian and Chinese cuisine in a beautiful, relaxing dining atmosphere in the heart of Indore.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={() => scrollToSection('menu')}
                className="w-full sm:w-auto bg-transparent border-2 border-white text-white hover:bg-white hover:text-stone-900 px-8 py-3.5 rounded-full font-medium transition-all"
              >
                View Menu
              </button>
              <button 
                onClick={() => scrollToSection('reservation')}
                className="w-full sm:w-auto bg-orange-600 hover:bg-orange-700 text-white px-8 py-3.5 rounded-full font-medium transition-all shadow-lg shadow-orange-600/30"
              >
                Book Table
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=800&auto=format&fit=crop" 
                  alt="Delicious Indian Food" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-white p-4 rounded-full shadow-xl hidden md:block">
                <div className="w-full h-full border-2 border-dashed border-amber-500 rounded-full flex items-center justify-center flex-col text-center">
                  <span className="text-3xl font-serif text-orange-600">10+</span>
                  <span className="text-xs uppercase tracking-wider text-stone-500 font-medium mt-1">Years of<br/>Excellence</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-amber-600 font-medium tracking-[0.15em] uppercase text-sm mb-3">Our Story</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-stone-900 mb-6 leading-tight">
                Authentic North Indian Cuisine
              </h3>
              <p className="text-stone-600 text-lg mb-6 leading-relaxed">
                Located behind Hotel President Park in Indore, Grillicious By Zoella is a modern restaurant offering an exquisite blend of North Indian cuisine. 
              </p>
              <p className="text-stone-600 text-lg mb-8 leading-relaxed">
                We pride ourselves on providing a great ambience with comfortable seating, making it the perfect destination for family dining, casual meetups, or a romantic dinner. Our experienced chefs use only the freshest ingredients to craft dishes that delight the senses.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                    <ChefHat className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-stone-900">Master Chefs</h4>
                    <p className="text-sm text-stone-500 mt-1">Expert culinary team</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                    <Leaf className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-serif font-semibold text-stone-900">Fresh Food</h4>
                    <p className="text-sm text-stone-500 mt-1">Quality ingredients</p>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 text-orange-600 font-medium hover:text-orange-700 transition-colors group"
              >
                Find us on the map
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-amber-500 font-medium tracking-[0.15em] uppercase text-sm mb-3">Features</h2>
            <h3 className="text-4xl font-serif mb-4">Why Choose Grillicious</h3>
            <div className="w-24 h-1 bg-orange-600 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Leaf, title: 'Fresh Ingredients', desc: 'We source the finest and freshest ingredients daily.' },
              { icon: ChefHat, title: 'Experienced Chefs', desc: 'Culinary masters bringing authentic flavors to your table.' },
              { icon: Users, title: 'Family Friendly', desc: 'A welcoming environment perfect for family gatherings.' },
              { icon: Moon, title: 'Late Night Dining', desc: 'Open late to satisfy your midnight cravings.' },
              { icon: IndianRupee, title: 'Affordable Prices', desc: 'Premium dining experience that fits your budget.' },
              { icon: Star, title: 'Comfortable Seating', desc: 'Plush seating designed for long, relaxing meals.' },
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-stone-800/50 p-8 rounded-2xl border border-stone-700 hover:border-orange-500/50 transition-colors"
              >
                <feature.icon className="w-10 h-10 text-orange-500 mb-5" />
                <h4 className="text-xl font-serif mb-3">{feature.title}</h4>
                <p className="text-stone-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-amber-600 font-medium tracking-[0.15em] uppercase text-sm mb-3">Discover</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-stone-900 mb-4">Our Menu</h3>
            <div className="w-24 h-1 bg-orange-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12">
            {/* Category 1 */}
            <div>
              <h4 className="text-2xl font-serif text-stone-900 mb-6 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-stone-300"></span>
                Starters & Chinese
              </h4>
              <div className="space-y-6">
                {[
                  { name: 'Paneer Tikka', desc: 'Cottage cheese marinated in yogurt and spices, grilled in tandoor.', price: '₹280' },
                  { name: 'Chilli Chicken', desc: 'Crispy chicken chunks tossed in spicy soy and chilli sauce.', price: '₹320' },
                  { name: 'Veg Manchurian', desc: 'Mixed vegetable dumplings in a tangy garlic soy sauce.', price: '₹240' },
                  { name: 'Crispy Corn', desc: 'Golden fried corn kernels tossed with salt, pepper, and spring onions.', price: '₹220' },
                ].map((item, i) => (
                  <div key={i} className="group">
                    <div className="flex justify-between items-baseline mb-1">
                      <h5 className="text-lg font-medium text-stone-800 group-hover:text-orange-600 transition-colors">{item.name}</h5>
                      <div className="flex-grow border-b border-dashed border-stone-300 mx-4 relative top-[-6px]"></div>
                      <span className="text-lg font-serif font-semibold text-orange-600">{item.price}</span>
                    </div>
                    <p className="text-sm text-stone-500 pr-12">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Category 2 */}
            <div>
              <h4 className="text-2xl font-serif text-stone-900 mb-6 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-stone-300"></span>
                North Indian Main Course
              </h4>
              <div className="space-y-6">
                {[
                  { name: 'Butter Chicken', desc: 'Tender chicken cooked in a rich, creamy tomato gravy.', price: '₹380' },
                  { name: 'Dal Makhani', desc: 'Black lentils slow-cooked overnight with butter and cream.', price: '₹260' },
                  { name: 'Paneer Lababdar', desc: 'Cottage cheese cubes in a creamy, mildly spiced onion-tomato gravy.', price: '₹310' },
                  { name: 'Mutton Rogan Josh', desc: 'Classic Kashmiri style mutton curry with aromatic spices.', price: '₹450' },
                ].map((item, i) => (
                  <div key={i} className="group">
                    <div className="flex justify-between items-baseline mb-1">
                      <h5 className="text-lg font-medium text-stone-800 group-hover:text-orange-600 transition-colors">{item.name}</h5>
                      <div className="flex-grow border-b border-dashed border-stone-300 mx-4 relative top-[-6px]"></div>
                      <span className="text-lg font-serif font-semibold text-orange-600">{item.price}</span>
                    </div>
                    <p className="text-sm text-stone-500 pr-12">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="mt-16 text-center">
            <button 
              onClick={() => alert("Menu download will start shortly!")}
              className="bg-transparent border border-stone-300 text-stone-700 hover:bg-stone-100 px-8 py-3 rounded-full font-medium transition-colors"
            >
              Download Full Menu
            </button>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-amber-600 font-medium tracking-[0.15em] uppercase text-sm mb-3">Atmosphere</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-stone-900 mb-4">Our Gallery</h3>
            <div className="w-24 h-1 bg-orange-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
            <div className="col-span-2 row-span-2 relative group overflow-hidden rounded-xl">
              <img src="https://images.unsplash.com/photo-1631452180519-c014fe946bc0?q=80&w=800&auto=format&fit=crop" alt="Restaurant Interior" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-serif text-xl tracking-wide">Dining Area</span>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-xl">
              <img src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=400&auto=format&fit=crop" alt="Food Dish" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
            </div>
            <div className="relative group overflow-hidden rounded-xl">
              <img src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=400&auto=format&fit=crop" alt="Outdoor Ambience" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
            </div>
            <div className="col-span-2 relative group overflow-hidden rounded-xl">
              <img src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800&auto=format&fit=crop" alt="Night Lighting" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-serif text-xl tracking-wide">Evening Ambience</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-amber-600 font-medium tracking-[0.15em] uppercase text-sm mb-3">Testimonials</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-stone-900 mb-4">What Our Guests Say</h3>
            <div className="w-24 h-1 bg-orange-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Rhia Tripathi', text: 'Wonderful place with sumptuous food n ambience. Food quality, taste is very good. Greenery n soothing music added to the ambience.', rating: 5 },
              { name: 'Anowar Hussain', text: 'Great place for family dinner. The North Indian dishes are authentic and the service is very prompt. Highly recommended!', rating: 5 },
              { name: 'Priya Sharma', text: 'Loved the Chinese starters here. The outdoor seating area is beautiful, especially at night with the lights.', rating: 4 },
              { name: 'Rahul Verma', text: 'Affordable prices for such a premium looking place. The Butter Chicken and Garlic Naan were absolutely delicious.', rating: 5 },
            ].map((review, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'}`} />
                  ))}
                </div>
                <p className="text-stone-600 italic mb-6 line-clamp-4">"{review.text}"</p>
                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center text-stone-500 font-serif font-bold">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h5 className="font-medium text-stone-900 text-sm">{review.name}</h5>
                    <span className="text-xs text-stone-500">Local Guide</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation & Order Section */}
      <section id="reservation" className="py-24 bg-stone-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://picsum.photos/seed/pattern/1000/1000" alt="Pattern" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Reservation Form */}
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl">
              <h3 className="text-3xl font-serif text-stone-900 mb-2">Book a Table</h3>
              <p className="text-stone-500 mb-8">Reserve your spot for an unforgettable dining experience.</p>
              
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-2xl text-center"
                >
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="w-8 h-8 text-green-600" />
                  </div>
                  <h4 className="text-xl font-serif font-semibold mb-2">Reservation Confirmed!</h4>
                  <p className="text-green-700">Thank you for booking with us. We will contact you shortly to confirm your table.</p>
                </motion.div>
              ) : (
                <form className="space-y-5" onSubmit={handleReservationSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-1">Your Name</label>
                      <input required type="text" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-1">Phone Number</label>
                      <input required type="tel" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all" placeholder="+91 00000 00000" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-1">Guests</label>
                      <select className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all bg-white">
                        <option>2 People</option>
                        <option>3 People</option>
                        <option>4 People</option>
                        <option>5+ People</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-1">Date</label>
                      <input required type="date" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-1">Time</label>
                      <input required type="time" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Special Requests</label>
                    <textarea rows={3} className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all resize-none" placeholder="Any special requests or allergies?"></textarea>
                  </div>
                  
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-orange-400 text-white font-medium py-4 rounded-xl transition-colors shadow-lg shadow-orange-600/20 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Processing...
                      </>
                    ) : (
                      'Confirm Reservation'
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Order Food */}
            <div className="flex flex-col justify-center text-white">
              <h2 className="text-amber-500 font-medium tracking-[0.15em] uppercase text-sm mb-3">Delivery & Takeaway</h2>
              <h3 className="text-4xl md:text-5xl font-serif mb-6">Order Food Online</h3>
              <p className="text-stone-300 text-lg mb-10 leading-relaxed">
                Craving our delicious food at home? Order online through our delivery partners or call us directly for takeaway.
              </p>
              
              <div className="space-y-4">
                <button 
                  onClick={() => alert("Redirecting to Zomato...")}
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-medium transition-colors"
                >
                  Order on Zomato
                </button>
                <button 
                  onClick={() => alert("Redirecting to Swiggy...")}
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-medium transition-colors"
                >
                  Order on Swiggy
                </button>
                <a href="tel:07314956499" className="w-full sm:w-auto flex items-center justify-center gap-3 bg-stone-800 hover:bg-stone-700 text-white px-8 py-4 rounded-xl font-medium transition-colors border border-stone-700">
                  <Phone className="w-5 h-5" />
                  Call for Takeaway: 0731 495 6499
                </a>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-0 flex flex-col lg:flex-row">
        {/* Map */}
        <div className="w-full lg:w-1/2 h-[400px] lg:h-auto bg-stone-200">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.640968940562!2d75.9189013!3d22.7044239!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962e3002f2b7b51%3A0x8e83b4b0b0b0b0b0!2sGrillicious%20By%20Zoella!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Restaurant Location"
          ></iframe>
        </div>
        
        {/* Contact Info */}
        <div className="w-full lg:w-1/2 bg-stone-50 py-20 px-8 lg:px-16 flex flex-col justify-center">
          <h2 className="text-amber-600 font-medium tracking-[0.15em] uppercase text-sm mb-3">Get in Touch</h2>
          <h3 className="text-4xl font-serif text-stone-900 mb-10">Contact Us</h3>
          
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0 border border-stone-100">
                <MapPin className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h4 className="font-serif font-semibold text-stone-900 text-lg mb-1">Location</h4>
                <p className="text-stone-600 leading-relaxed">
                  Behind Hotel President Park,<br />
                  Bypass Near Sampat Hills Rd,<br />
                  Bicholi Mardana,<br />
                  Indore, Madhya Pradesh 452016
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0 border border-stone-100">
                <Phone className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h4 className="font-serif font-semibold text-stone-900 text-lg mb-1">Phone</h4>
                <p className="text-stone-600">0731 495 6499</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0 border border-stone-100">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h4 className="font-serif font-semibold text-stone-900 text-lg mb-1">Opening Hours</h4>
                <p className="text-stone-600">Mon - Sun: 12:00 PM - 11:30 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-400 py-16 border-t border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            <div className="col-span-1 lg:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <Utensils className="w-6 h-6 text-orange-600" />
                <span className="font-serif text-2xl font-bold text-white tracking-tight">Grillicious</span>
              </div>
              <p className="text-sm leading-relaxed mb-6">
                Premium family dining restaurant in Indore offering the finest North Indian and Chinese cuisine in a beautiful ambience.
              </p>
              <div className="flex gap-4">
                <button onClick={() => alert('Opening Instagram...')} className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-orange-600 hover:text-white transition-colors">
                  <Instagram className="w-4 h-4" />
                </button>
                <button onClick={() => alert('Opening Facebook...')} className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-orange-600 hover:text-white transition-colors">
                  <Facebook className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-serif font-semibold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3 text-sm">
                {['Home', 'About', 'Menu', 'Gallery', 'Reviews'].map((link) => (
                  <li key={link}>
                    <button onClick={() => scrollToSection(link.toLowerCase())} className="hover:text-orange-500 transition-colors text-left">{link}</button>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-serif font-semibold text-lg mb-6">Contact</h4>
              <ul className="space-y-3 text-sm">
                <li>0731 495 6499</li>
                <li>info@grillicious.com</li>
                <li className="leading-relaxed">Behind Hotel President Park, Bypass Near Sampat Hills Rd, Indore</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-serif font-semibold text-lg mb-6">Newsletter</h4>
              <p className="text-sm mb-4">Subscribe to get special offers and updates.</p>
              <form className="flex" onSubmit={(e) => { e.preventDefault(); alert('Thank you for subscribing to our newsletter!'); }}>
                <input required type="email" placeholder="Your email" className="bg-stone-900 border border-stone-800 px-4 py-2 rounded-l-lg w-full outline-none focus:border-orange-500 text-sm" />
                <button type="submit" className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-r-lg transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </form>
            </div>
            
          </div>
          
          <div className="pt-8 border-t border-stone-900 text-sm text-center flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; {new Date().getFullYear()} Grillicious By Zoella. All rights reserved.</p>
            <div className="flex gap-4">
              <button onClick={() => alert('Privacy Policy')} className="hover:text-white transition-colors">Privacy Policy</button>
              <button onClick={() => alert('Terms of Service')} className="hover:text-white transition-colors">Terms of Service</button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
        <a 
          href="tel:07314956499" 
          className="w-14 h-14 bg-stone-900 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-stone-800 transition-transform hover:scale-110 md:hidden"
          aria-label="Call Now"
        >
          <Phone className="w-6 h-6" />
        </a>
        <a 
          href="https://wa.me/917314956499" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-transform hover:scale-110"
          aria-label="WhatsApp"
        >
          <MessageCircle className="w-7 h-7" />
        </a>
      </div>
    </div>
  );
}
