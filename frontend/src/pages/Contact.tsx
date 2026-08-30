import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you shortly.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-5xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-serif text-gray-900 mb-4 tracking-wide">Contact Us</h1>
        <div className="w-24 h-1 bg-gold-500 mx-auto"></div>
        <p className="text-gray-500 mt-6 max-w-2xl mx-auto">
          We'd love to hear from you. Whether you have a question about a piece, need help with an order, or just want to share your thoughts, our team is here for you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-serif text-gray-900 mb-6">Send us a message</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input 
                required 
                type="text" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full border border-gray-300 p-3 focus:outline-none focus:border-gold-500" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input 
                required 
                type="email" 
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                className="w-full border border-gray-300 p-3 focus:outline-none focus:border-gold-500" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea 
                required 
                rows={5}
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
                className="w-full border border-gray-300 p-3 focus:outline-none focus:border-gold-500" 
              />
            </div>
            <button 
              type="submit" 
              className="bg-gray-900 text-white px-8 py-3 font-medium uppercase tracking-wider hover:bg-gold-500 transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>

        <div className="bg-gray-50 p-8">
          <h2 className="text-2xl font-serif text-gray-900 mb-6">Store Information</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Visit Us</h3>
              <p className="text-gray-600 leading-relaxed">
                123 Elegance Avenue<br />
                Suite 400<br />
                New York, NY 10001
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Contact</h3>
              <p className="text-gray-600">
                Email: support@aurajewels.com<br />
                Phone: +1 (555) 123-4567
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Hours</h3>
              <p className="text-gray-600">
                Monday - Friday: 10am - 7pm<br />
                Saturday: 10am - 5pm<br />
                Sunday: Closed
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
