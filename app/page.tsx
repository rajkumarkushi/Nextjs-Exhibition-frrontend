// app/page.tsx
"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Star,
  MapPin,
  Users,
  Shield,
  Search,
} from "lucide-react";

export default function HomePage() {
  const router = useRouter();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [filters, setFilters] = useState({
    location: "",
    proximity: "",
    budget: "",
    gender: "",
    sharing: "",
  });

  // Background images (put these files in /public)
  const backgroundImages = ["/22.jpeg", "/44.jpeg", "/33.jpeg", "/11.jpeg"];

  // preserve filters when navigating to /search using sessionStorage
  const pushWithFilters = (path: string, f: Record<string, string>) => {
    try {
      sessionStorage.setItem("home_search_filters", JSON.stringify(f || {}));
    } catch (e) {
      console.warn("Could not store filters", e);
    }
    router.push(path);
  };

  const handleSearch = () => {
    // store filters and navigate
    pushWithFilters("/search", filters);
  };

  const handleExploreExhibition = () => {
    pushWithFilters("/search", filters);
  };

  const nextImage = () => setCurrentImageIndex((p) => (p + 1) % backgroundImages.length);
  const previousImage = () =>
    setCurrentImageIndex((p) => (p - 1 + backgroundImages.length) % backgroundImages.length);

  const features = [
    { icon: Shield, title: "Safe & Secure", description: "Verified stalls and trusted organizers" },
    { icon: Star, title: "Top Rated", description: "Renowned exhibitions with great feedback" },
    { icon: MapPin, title: "Prime Locations", description: "Happening in major cities" },
    { icon: Users, title: "Networking", description: "Meet industry leaders and innovators" },
  ];

  const testimonials = [
    { name: "Priya Sharma", college: "Mumbai University", rating: 5, comment: "The exhibition was well-organized and insightful!" },
    { name: "Rahul Kumar", college: "IIT Delhi", rating: 5, comment: "Great opportunity to connect with companies and startups." },
    { name: "Sneha Patel", college: "Bangalore University", rating: 5, comment: "Amazing stalls and networking sessions. Highly recommended." },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image (use next/image fill) */}
        <div className="absolute inset-0">
          {/* parent must be relative for Image fill */}
          <div className="relative w-full h-full">
            <Image
              src={backgroundImages[currentImageIndex]}
              alt="Exhibition Hall"
              fill
              sizes="100vw"
              className="object-cover filter blur-sm"
              priority
            />
            <div className="absolute inset-0 bg-black/30" />
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={previousImage}
          aria-label="Previous background"
          className="absolute left-8 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm p-4 rounded-full hover:bg-white/30 transition-all group z-10"
        >
          <ArrowLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
        </button>
        <button
          onClick={nextImage}
          aria-label="Next background"
          className="absolute right-8 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm p-4 rounded-full hover:bg-white/30 transition-all group z-10"
        >
          <ArrowRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
        </button>

        {/* Main Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-screen">
            {/* Left Side - Exhibition Content */}
            <div className="text-left">
              <div className="mb-12">
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-2xl">
                  Explore the Biggest
                  <br />
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent drop-shadow-lg">
                    Exhibition in Town
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-white max-w-2xl leading-relaxed drop-shadow-xl font-medium mb-8">
                  Discover innovative stalls, meet industry leaders, and explore endless opportunities at our grand exhibition.
                </p>
                <button
                  onClick={handleExploreExhibition}
                  className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl transform hover:scale-105 transition-all duration-300"
                >
                  Explore Exhibition
                </button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/20 transition-all">
                  <div className="text-2xl font-bold text-white mb-1 drop-shadow-lg">200+</div>
                  <div className="text-sm text-white drop-shadow-md">Exhibitors</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/20 transition-all">
                  <div className="text-2xl font-bold text-white mb-1 drop-shadow-lg">50K+</div>
                  <div className="text-sm text-white drop-shadow-md">Visitors</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/20 transition-all">
                  <div className="text-2xl font-bold text-white mb-1 drop-shadow-lg">30+</div>
                  <div className="text-sm text-white drop-shadow-md">Industries</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/20 transition-all">
                  <div className="text-2xl font-bold text-white mb-1 drop-shadow-lg">4.9★</div>
                  <div className="text-sm text-white drop-shadow-md">Average Rating</div>
                </div>
              </div>
            </div>

            {/* Right Side - Search Bar */}
            <div className="flex justify-center items-center">
              <div className="bg-white/15 backdrop-blur-xl rounded-3xl shadow-2xl p-6 border border-white/20 max-w-md w-full">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-lg">Find Stalls & Events</h3>
                  <p className="text-white/90 text-sm drop-shadow-md">Search with filters that matter to you</p>
                </div>

                <div className="space-y-4">
                  {/* Search Filters */}
                  <div className="grid grid-cols-2 gap-3">
                    <select
  value={filters.location}
  onChange={(e) => setFilters({ ...filters, location: e.target.value })}
  className="px-3 py-3 border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/50 text-sm bg-white/90 backdrop-blur-sm text-black"
>
  <option value="">Select Location</option>
  <option value="Mumbai">Mumbai</option>
  <option value="Delhi">Delhi</option>
  <option value="Bangalore">Bangalore</option>
  <option value="Chennai">Chennai</option>
  <option value="Kolkata">Kolkata</option>
  <option value="Hyderabad">Hyderabad</option>
  <option value="Pune">Pune</option>
  <option value="Ahmedabad">Ahmedabad</option>
</select>


                    <select
  value={filters.gender}
  onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
  className="px-3 py-3 border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/50 text-sm bg-white/90 backdrop-blur-sm text-black"
>
  <option value="">Event Type</option>
  <option value="male">Technology</option>
  <option value="female">Business</option>
  <option value="coed">General</option>
</select>
                  </div>

                  <div className="flex space-x-3">
                    <button
                      onClick={handleSearch}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all flex items-center justify-center"
                    >
                      <Search className="w-4 h-4 mr-2" />
                      Search
                    </button>
                    <button
                      onClick={() => setFilters({ location: "", proximity: "", budget: "", gender: "", sharing: "" })}
                      className="px-4 bg-white/20 text-white py-3 rounded-xl font-semibold hover:bg-white/30 transition-all backdrop-blur-sm"
                    >
                      Clear
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Our Exhibition?</h2>
            <p className="text-xl text-gray-600">We make exhibitions engaging, safe, and reliable</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group hover:transform hover:scale-105 transition-all duration-300">
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-2xl transition-all">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Visitors Say</h2>
            <p className="text-xl text-gray-600">Hear from our happy community members</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.comment}"</p>
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.college}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Explore?</h2>
          <p className="text-xl text-blue-100 mb-8">Join thousands of visitors who found amazing opportunities at our exhibitions</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => pushWithFilters("/search", filters)}
              className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-all transform hover:scale-105 shadow-xl"
            >
              Find Exhibitions
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
