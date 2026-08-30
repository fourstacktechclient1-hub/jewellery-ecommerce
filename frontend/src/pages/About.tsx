const About = () => {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif text-gray-900 mb-4 tracking-wide">About Aura Jewels</h1>
        <div className="w-24 h-1 bg-gold-500 mx-auto"></div>
      </div>
      
      <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
        <div className="md:w-1/2">
          <img 
            src="https://images.unsplash.com/photo-1599643478524-fb66f70a0066?q=80&w=800&auto=format&fit=crop" 
            alt="Jewellery Crafting" 
            className="w-full h-auto shadow-lg"
          />
        </div>
        <div className="md:w-1/2">
          <h2 className="text-2xl font-serif text-gray-900 mb-4">Our Story</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Founded with a passion for elegance, Aura Jewels started as a small boutique with a big dream: to make luxury accessible. We believe that fine jewellery is not just an accessory, but a timeless expression of your unique identity.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Every piece in our collection is meticulously curated and crafted to ensure the highest quality. From dazzling diamonds to vibrant gemstones, our creations are designed to celebrate life's most precious moments.
          </p>
        </div>
      </div>

      <div className="bg-pastel p-12 text-center">
        <h2 className="text-2xl font-serif text-gray-900 mb-4">Our Commitment</h2>
        <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
          We are committed to ethical sourcing, sustainable practices, and unparalleled craftsmanship. When you choose Aura Jewels, you are not just buying a piece of jewellery; you are investing in a legacy of beauty and integrity.
        </p>
      </div>
    </div>
  );
};

export default About;
