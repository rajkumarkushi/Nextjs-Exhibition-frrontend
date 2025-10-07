// src/app/about/page.tsx
'use client';

import React from 'react';
import { Users, Target, Award, Heart, Shield, Search, Building2, Globe } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Visitors Served', value: '1,00,000+', icon: Users },
    { label: 'Exhibitions Hosted', value: '500+', icon: Building2 },
    { label: 'Cities Covered', value: '25+', icon: Globe },
    { label: 'Years of Excellence', value: '5+', icon: Award }
  ];

  const values = [
    {
      icon: Shield,
      title: 'Safety First',
      description:
        'Every exhibition we organize follows strict safety and security standards for visitors and exhibitors.',
    },
    {
      icon: Search,
      title: 'Easy Discovery',
      description:
        'We make it simple to discover and connect with exhibitions across industries and regions.',
    },
    {
      icon: Heart,
      title: 'Community Focus',
      description:
        'We believe in building strong communities where innovation and collaboration thrive.',
    },
    {
      icon: Target,
      title: 'Quality Assured',
      description:
        'We maintain high standards and ensure every event meets professional expectations.',
    },
  ];

  const team = [
    {
      name: 'Arjun Patel',
      role: 'CEO & Founder',
      image:
        'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      description:
        'Visionary entrepreneur passionate about connecting people through exhibitions.',
    },
    {
      name: 'Priya Sharma',
      role: 'Head of Operations',
      image:
        'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      description:
        'Expert in event management with 8+ years of experience in organizing exhibitions.',
    },
    {
      name: 'Rajesh Kumar',
      role: 'Technology Lead',
      image:
        'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      description:
        'Tech enthusiast creating seamless digital experiences for our attendees and exhibitors.',
    },
    {
      name: 'Sneha Reddy',
      role: 'Customer Success',
      image:
        'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      description:
        'Dedicated to ensuring exhibitors and visitors have a memorable experience.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 pt-10">
      {/* Hero Section */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            About
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {' '}
              ExhibitionHub
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            We’re on a mission to revolutionize the exhibition industry by connecting exhibitors,
            businesses, and visitors across India through seamless, impactful events.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  ExhibitionHub was born out of the need for a reliable platform that makes
                  discovering and participating in exhibitions easy and impactful. Exhibitions have
                  always been powerful opportunities to connect, but finding the right ones was
                  often a challenge.
                </p>
                <p>
                  We envisioned a platform that brings together exhibitors, businesses, and
                  audiences under one roof—making exhibitions more accessible, transparent, and
                  engaging.
                </p>
                <p>
                  Today, ExhibitionHub is trusted by thousands across India, bridging the gap
                  between opportunity and growth, and helping industries showcase their innovations
                  effectively.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Exhibition event"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Impact</h2>
            <p className="text-xl text-gray-600">Numbers that showcase our journey</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white rounded-3xl shadow-2xl p-8 hover:shadow-3xl transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To simplify how businesses and individuals discover, connect, and grow through
                exhibitions. We aim to create opportunities that empower industries and communities.
              </p>
            </div>
            <div className="bg-white rounded-3xl shadow-2xl p-8 hover:shadow-3xl transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be India’s most trusted exhibition platform, fostering collaboration and
                innovation across industries while delivering unforgettable event experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">The principles that guide every exhibition we host</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center group"
              >
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">The passionate people behind ExhibitionHub</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-all group"
              >
                <div className="relative mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-full"></div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-4">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Join the ExhibitionHub Community
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Whether you’re an exhibitor showcasing your brand or a visitor exploring opportunities,
            we’re here to make your exhibition journey memorable.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all transform hover:scale-105 shadow-xl">
              Explore Exhibitions
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-blue-600 transition-all transform hover:scale-105">
              Host Your Event
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
