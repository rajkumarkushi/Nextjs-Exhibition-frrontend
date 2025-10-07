"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { MapPin, Heart, Filter } from "lucide-react";
import { mockExhibitions } from "../components/data/mockExhibition";
import { Exhibition, SearchFilters } from "../text";
import ExhibitionCard from "../components/Exhibition/ExhibitionCard";
import SearchFiltersComponent from "../components/search/SearchFilters";

export default function SearchResults() {
  const searchParams = useSearchParams();

  // Selected exhibition for right side
  const [selectedExhibition, setSelectedExhibition] = useState<Exhibition | null>(null);

  // Saved exhibitions state
  const [savedExhibitions, setSavedExhibitions] = useState<string[]>([]);

  // Mobile filter toggle
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const [exhibitions] = useState<Exhibition[]>(mockExhibitions);
  const [filteredExhibitions, setFilteredExhibitions] = useState<Exhibition[]>(mockExhibitions);

  // Default filters
  const defaultFilters: SearchFilters = {
    location: "",
    proximity: undefined,
    budget: undefined,
    eventType: undefined,
    category: undefined,
  };

  const [filters, setFilters] = useState<SearchFilters>(defaultFilters);

  // Load filters from sessionStorage and query params
  useEffect(() => {
    try {
      const storedFilters = sessionStorage.getItem("home_search_filters");
      if (storedFilters) {
        const parsed = JSON.parse(storedFilters);
        setFilters(prev => ({ ...prev, ...parsed }));
        // Clear the stored filters after using them
        sessionStorage.removeItem("home_search_filters");
      }
    } catch (e) {
      console.warn("Could not load stored filters", e);
    }

    // Also check query params
    const loc = searchParams.get("location") || "";
    if (loc) {
      setFilters(prev => ({ ...prev, location: loc }));
    }
  }, [searchParams]);

  useEffect(() => {
    applyFilters();
  }, [filters, exhibitions]);

  const applyFilters = () => {
    let filtered = [...exhibitions];

    // Location filter
    if (filters.location) {
      filtered = filtered.filter((ex) =>
        (ex.address?.city ?? "")
          .toLowerCase()
          .includes(filters.location!.toLowerCase())
      );
    }

    // Event type filter
    if (filters.eventType) {
      const desired = filters.eventType.toLowerCase();
      filtered = filtered.filter((ex) => {
        const typeCandidate = 
          (ex as any).eventType ?? 
          (ex as any).type ?? 
          (ex as any).category ?? "";
        return typeCandidate.toLowerCase().includes(desired);
      });
    }

    // Category filter
    if (filters.category) {
      const desired = filters.category.toLowerCase();
      filtered = filtered.filter((ex) => {
        const categoryCandidate = 
          (ex as any).category ?? 
          (ex as any).theme ?? "";
        return categoryCandidate.toLowerCase().includes(desired);
      });
    }

    // Budget filter
    if (filters.budget !== undefined) {
      const maxBudget = Number(filters.budget);
      if (!Number.isNaN(maxBudget)) {
        filtered = filtered.filter((ex) => {
          const priceCandidate =
            (ex.pricing?.single && Number(ex.pricing.single)) ||
            (ex.pricing?.double && Number(ex.pricing.double)) ||
            0;
          return priceCandidate <= maxBudget;
        });
      }
    }

    setFilteredExhibitions(filtered);
  };

  // Handle card click → show details on right
  const handleViewDetails = (exhibition: Exhibition) => {
    setSelectedExhibition(exhibition);
  };

  // Save exhibitions toggle
  const handleSaveExhibition = (exhibitionId: string) => {
    setSavedExhibitions((prev) =>
      prev.includes(exhibitionId)
        ? prev.filter((id) => id !== exhibitionId)
        : [...prev, exhibitionId]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Exhibitions Near You
            </h1>
            <p className="text-gray-600 mt-1">
              Found {filteredExhibitions.length} exhibition{filteredExhibitions.length !== 1 ? 's' : ''}
            </p>
          </div>
          
          {/* Mobile filter toggle */}
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="lg:hidden bg-white p-2 rounded-lg shadow-md border"
          >
            <Filter className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Filters */}
          <div className={`lg:col-span-1 ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="sticky top-24">
              <SearchFiltersComponent
                filters={filters}
                onFiltersChange={setFilters}
                onSearch={applyFilters}
              />
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Left: Exhibition Results */}
              <div className="xl:col-span-3">
                {filteredExhibitions.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {filteredExhibitions.map((exhibition) => (
                      <div key={exhibition.id} className="relative group">
                        <ExhibitionCard
                          exhibition={exhibition}
                          onViewDetails={handleViewDetails}
                        />
                        
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <div className="bg-white rounded-3xl shadow-xl p-12 max-w-md mx-auto">
                      <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        No Exhibitions Found
                      </h3>
                      <p className="text-gray-600 mb-8">
                        Try adjusting your search filters to find more options
                      </p>
                      <button
                        onClick={() => setFilters({ ...defaultFilters })}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all font-semibold"
                      >
                        Clear All Filters
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Right: Exhibition Details */}
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}