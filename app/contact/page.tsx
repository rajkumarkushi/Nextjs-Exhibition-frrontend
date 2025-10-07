'use client';

import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Facebook,
  Twitter,
  Instagram,
  MessageCircle,
} from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    userType: 'visitor',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setSubmitted(true);
    setIsSubmitting(false);

    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        userType: 'visitor',
      });
    }, 3000);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const contactInfo = [
    { icon: Phone, title: 'Phone', details: '+91 98765 43210', description: 'Mon-Fri from 9am to 6pm', color: 'bg-green-500' },
    { icon: Mail, title: 'Email', details: 'info@exhibitionhub.com', description: "We'll respond within 24 hours", color: 'bg-blue-500' },
    { icon: MapPin, title: 'Office Address', details: 'Expo Center, Pragati Maidan, New Delhi', description: 'Visit our headquarters', color: 'bg-purple-500' },
    { icon: Clock, title: 'Working Hours', details: '9:00 AM - 6:00 PM', description: 'Monday to Friday', color: 'bg-orange-500' },
  ];

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, url: 'https://facebook.com/exhibitionhub', color: 'hover:text-blue-600' },
    { name: 'Twitter', icon: Twitter, url: 'https://twitter.com/exhibitionhub', color: 'hover:text-sky-500' },
    { name: 'Instagram', icon: Instagram, url: 'https://instagram.com/exhibitionhub', color: 'hover:text-pink-600' },
    { name: 'WhatsApp', icon: MessageCircle, url: 'https://wa.me/919876543210', color: 'hover:text-green-600' },
  ];

  const faqs = [
    { question: 'How do I participate in an exhibition?', answer: 'Simply register as an exhibitor on our platform and book your stall. Our team will guide you.' },
    { question: 'Is entry free for visitors?', answer: 'Most exhibitions are free for visitors, but some premium events may require tickets.' },
    { question: 'How do you verify exhibitors?', answer: 'We verify company details, legal documents, and past participation before approving exhibitors.' },
    { question: 'Can I cancel my stall booking?', answer: 'Yes, cancellation policies vary by exhibition. Please check event-specific terms or contact support.' },
  ];

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 pt-20 flex items-center justify-center">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Message Sent!</h2>
          <p className="text-gray-600">Thank you for contacting ExhibitionHub. We'll get back to you soon.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 pt-20">
      {/* Hero */}
      <section className="py-8 text-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Get in <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Touch</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Have questions about our exhibitions? Send us a message and our team will respond quickly.
        </p>
      </section>

      {/* Contact Cards */}
      <section className="py-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((info, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-all group">
              <div className={`${info.color} w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                <info.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{info.title}</h3>
              <p className="text-gray-900 font-medium mb-1">{info.details}</p>
              <p className="text-gray-600 text-sm">{info.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Form + Map + Social */}
      <section className="py-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text" name="name" placeholder="Enter your name" required
                  value={formData.name} onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
                <input
                  type="email" name="email" placeholder="Enter your email" required
                  value={formData.email} onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select
                  name="userType" value={formData.userType} onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                >
                  <option value="visitor">Visitor</option>
                  <option value="exhibitor">Exhibitor</option>
                  <option value="sponsor">Sponsor</option>
                  <option value="media">Media</option>
                  <option value="other">Other</option>
                </select>
                <input
                  type="text" name="subject" placeholder="What's this about?" required
                  value={formData.subject} onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>

              <textarea
                name="message" placeholder="Tell us how we can help..." rows={6} required
                value={formData.message} onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-2"></div> : <Send className="w-5 h-5 mr-2" />}
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Map + Social */}
          <div className="space-y-8">
            <div className="bg-white rounded-3xl shadow-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Find Us</h3>
              <div className="bg-gray-100 rounded-2xl h-64 flex items-center justify-center text-gray-500">
                <MapPin className="w-8 h-8 mx-auto mb-2" />
                <p>Exhibition venue map will go here</p>
                <p className="text-sm">Expo Center, Pragati Maidan, New Delhi</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Follow Us</h3>
              <div className="flex space-x-4">
                {socialLinks.map((social, i) => (
                  <a key={i} href={social.url} target="_blank" rel="noopener noreferrer"
                     className={`bg-gray-100 p-3 rounded-xl hover:bg-gray-200 transition-all group ${social.color}`}>
                    <social.icon className="w-6 h-6 text-gray-600 group-hover:scale-110 transition-transform" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Quick answers about exhibitions</p>
          </div>
          {faqs.map((faq, i) => (
            <div key={i} className="border border-gray-200 rounded-2xl p-6 hover:border-blue-300 transition-colors">
              <h3 className="text-lg font-bold text-gray-900 mb-3">{faq.question}</h3>
              <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
