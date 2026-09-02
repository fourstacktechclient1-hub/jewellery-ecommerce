import { Link } from 'react-router-dom';
import { Award, ShieldCheck, HeartHandshake, Sparkles, ArrowRight } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-cream-100 min-h-screen py-12 md:py-20">
      <div className="container mx-auto px-4 max-w-5xl">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gold-600 font-serif text-xs tracking-widest uppercase mb-2 block font-semibold">
            Our Legacy & Craft
          </span>
          <h1 className="text-4xl md:text-5xl font-serif text-maroon-800 mb-4 tracking-wide font-bold">
            The World of Aura Jewels
          </h1>
          <div className="w-20 h-0.5 bg-gold-500 mx-auto"></div>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto font-light text-sm md:text-base leading-relaxed">
            Four decades of crafting heirloom 22K pure gold, rare natural diamonds, and regal bridal couture for the discerning connoisseur.
          </p>
        </div>
        
        {/* Story Section */}
        <div className="flex flex-col md:flex-row gap-12 items-center mb-20">
          <div className="md:w-1/2">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-gold-300/40">
              <img 
                src="https://images.unsplash.com/photo-1599643478524-fb66f70a0066?q=80&w=900&auto=format&fit=crop" 
                alt="Jewellery Crafting" 
                className="w-full h-[420px] object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-4 rounded-xl text-center border border-gold-400/40">
                <span className="text-maroon-800 font-serif text-sm font-bold block">Master Goldsmith Guild</span>
                <span className="text-[11px] text-gray-500">Over 3,000 hours of handcrafted filigree per masterpiece</span>
              </div>
            </div>
          </div>
          
          <div className="md:w-1/2 space-y-5">
            <h2 className="text-2xl md:text-3xl font-serif text-maroon-800 font-bold">Heirlooms For Generations</h2>
            <p className="text-gray-600 text-sm leading-relaxed font-light">
              Founded with an uncompromising pursuit of perfection, Aura Jewels began as a private boutique catering to royalty and connoisseurs. Today, we remain steadfast in honoring age-old jewellery crafting traditions while pioneering modern precision.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed font-light">
              Every creation starts as an artistic watercolor sketch, brought to life through ethically sourced Zambian emeralds, Ceylon sapphires, flawless VVS natural diamonds, and BIS 916 hallmarked solid gold.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-maroon-800 hover:bg-maroon-900 text-white px-6 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors shadow-md"
              >
                Explore Catalogue <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white p-8 rounded-2xl shadow-xs border border-gray-100 text-center space-y-3">
            <div className="w-14 h-14 bg-cream-100 text-gold-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-gold-300">
              <Award className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-maroon-800 font-bold text-lg">Hallmarked Purity</h3>
            <p className="text-xs text-gray-500 font-light leading-relaxed">
              Every gram of gold is 100% BIS 916 hallmarked, and diamonds are certified by IGI and GIA for international authentication.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xs border border-gray-100 text-center space-y-3">
            <div className="w-14 h-14 bg-cream-100 text-gold-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-gold-300">
              <HeartHandshake className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-maroon-800 font-bold text-lg">Conflict-Free Sourcing</h3>
            <p className="text-xs text-gray-500 font-light leading-relaxed">
              We strictly adhere to the Kimberley Process, sourcing our gemstones and noble metals with ethical and eco-friendly standards.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xs border border-gray-100 text-center space-y-3">
            <div className="w-14 h-14 bg-cream-100 text-gold-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-gold-300">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-maroon-800 font-bold text-lg">Lifetime Value Assurance</h3>
            <p className="text-xs text-gray-500 font-light leading-relaxed">
              Enjoy lifetime cleaning, restoration, and transparent buyback exchange policies across all our global flagship lounges.
            </p>
          </div>
        </div>

        {/* Commitment Box */}
        <div className="bg-maroon-900 text-white rounded-3xl p-10 md:p-14 text-center relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <Sparkles className="w-8 h-8 text-gold-400 mx-auto" />
            <h2 className="text-2xl md:text-3xl font-serif">Bespoke Bridal Appointments</h2>
            <p className="text-gray-300 text-xs md:text-sm font-light leading-relaxed">
              Meet with our master stylists and certified gemologists to curate personalized wedding jewellery sets tailored to your style.
            </p>
            <div className="pt-4">
              <Link 
                to="/contact" 
                className="inline-block bg-gold-500 hover:bg-gold-600 text-white px-8 py-3.5 rounded-xl text-xs uppercase tracking-widest font-semibold shadow-md transition-colors"
              >
                Schedule Private Consultation
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
