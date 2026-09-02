import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';
import { MapPin, Phone, Mail, Clock, Send, Sparkles, MessageCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    phone: '',
    service: 'Bridal Consultation',
    message: '' 
  });
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      showToast('Thank you for contacting Aura Concierge! We will reach out within 2 business hours.');
      setFormData({ name: '', email: '', phone: '', service: 'Bridal Consultation', message: '' });
      setSubmitting(false);
    }, 500);
  };

  return (
    <div className="bg-cream-100 min-h-screen py-12 md:py-20">
      <div className="container mx-auto px-4 max-w-5xl">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gold-600 font-serif text-xs tracking-widest uppercase mb-2 block font-semibold">
            Personal Jewellery Concierge
          </span>
          <h1 className="text-4xl md:text-5xl font-serif text-maroon-800 mb-4 tracking-wide font-bold">
            Connect With Our Stylists
          </h1>
          <div className="w-20 h-0.5 bg-gold-500 mx-auto"></div>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto font-light text-sm md:text-base leading-relaxed">
            Whether you require assistance with sizing, bespoke diamond customization, or virtual bridal styling, our jewellery concierges are at your service.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Contact & Consultation Form */}
          <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded-3xl shadow-xs border border-gray-100">
            <h2 className="text-2xl font-serif text-maroon-800 mb-2 font-bold">Request an Appointment</h2>
            <p className="text-xs text-gray-500 mb-8 font-light">Fill out the inquiry form below for priority concierge assistance.</p>
            
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block uppercase tracking-wider font-semibold text-gray-700 mb-1">Your Full Name</label>
                <input 
                  required 
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Lady Victoria"
                  className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:border-gold-500" 
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block uppercase tracking-wider font-semibold text-gray-700 mb-1">Email Address</label>
                  <input 
                    required 
                    type="email" 
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:border-gold-500" 
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-wider font-semibold text-gray-700 mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:border-gold-500" 
                  />
                </div>
              </div>

              <div>
                <label className="block uppercase tracking-wider font-semibold text-gray-700 mb-1">Inquiry Purpose</label>
                <select
                  value={formData.service}
                  onChange={e => setFormData({ ...formData, service: e.target.value })}
                  className="w-full border border-gray-300 p-3 rounded-xl bg-white focus:outline-none focus:border-gold-500"
                >
                  <option value="Bridal Consultation">Private Bridal Suite Consultation</option>
                  <option value="Custom Solitaire">Custom Solitaire & Diamond Sizing</option>
                  <option value="Order Assistance">Order Tracking & Delivery Inquiry</option>
                  <option value="General">General Inquiries & Gifting</option>
                </select>
              </div>

              <div>
                <label className="block uppercase tracking-wider font-semibold text-gray-700 mb-1">Message / Requirements</label>
                <textarea 
                  required 
                  rows={4}
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your design preference, budget, or preferred appointment time..."
                  className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:border-gold-500" 
                />
              </div>

              <button 
                type="submit" 
                disabled={submitting}
                className="w-full bg-maroon-800 hover:bg-maroon-900 text-white py-3.5 px-6 font-semibold uppercase tracking-widest text-xs rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                {submitting ? 'Sending Request...' : (
                  <>
                    <Send className="w-4 h-4" /> Send Concierge Request
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Info Box */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white p-8 rounded-3xl shadow-xs border border-gray-100 space-y-6">
              <h2 className="text-xl font-serif text-maroon-800 font-bold border-b border-gray-100 pb-3">
                Flagship Boutique
              </h2>
              
              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-cream-100 text-gold-600 rounded-xl flex items-center justify-center shrink-0 border border-gold-200">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-gray-900 block font-semibold">New York Flagship Lounge</strong>
                    <p className="text-gray-500 mt-0.5 leading-relaxed font-light">
                      750 Fifth Avenue, Suite 1400<br />
                      New York, NY 10019
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-cream-100 text-gold-600 rounded-xl flex items-center justify-center shrink-0 border border-gold-200">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-gray-900 block font-semibold">Direct Concierge Line</strong>
                    <p className="text-gray-500 mt-0.5 font-light">+1 (555) 123-4567 / Toll Free: 1800-AURA-VIP</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-cream-100 text-gold-600 rounded-xl flex items-center justify-center shrink-0 border border-gold-200">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-gray-900 block font-semibold">VIP Inquiries</strong>
                    <p className="text-gray-500 mt-0.5 font-light">concierge@aurajewels.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-cream-100 text-gold-600 rounded-xl flex items-center justify-center shrink-0 border border-gold-200">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-gray-900 block font-semibold">Lounge Hours</strong>
                    <p className="text-gray-500 mt-0.5 font-light">
                      Monday - Saturday: 10:00 AM – 8:00 PM<br />
                      Sunday: By Private Invitation Only
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Instant WhatsApp Concierge Card */}
            <div className="bg-maroon-900 text-white p-6 rounded-3xl space-y-3">
              <div className="flex items-center gap-2 text-gold-400">
                <Sparkles className="w-4 h-4" />
                <span className="text-xs font-serif uppercase tracking-widest font-semibold">Instant VIP Chat</span>
              </div>
              <h3 className="text-lg font-serif">Need Instant Assistance?</h3>
              <p className="text-gray-300 text-xs font-light leading-relaxed">
                Connect with our head stylist via live WhatsApp for high-definition video previews of any jewellery creation.
              </p>
              <a
                href="https://wa.me/15551234567"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm mt-2"
              >
                <MessageCircle className="w-4 h-4" /> Open WhatsApp Concierge
              </a>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
