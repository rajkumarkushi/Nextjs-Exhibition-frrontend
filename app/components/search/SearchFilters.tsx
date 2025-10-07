// src/components/search/SearchFilters.tsx
'use client';

import React from "react";
import { SearchFilters } from "../../text";

type Props = {
  filters: SearchFilters;
  onFiltersChange: (next: SearchFilters) => void;
  onSearch: () => void;
};

export default function SearchFiltersComponent({
  filters,
  onFiltersChange,
  onSearch,
}: Props) {
  return (
    <div className="bg-white/90 backdrop-blur-lg rounded-xl p-3 shadow-md space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">Filters</h3>

      {/* Location */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">
          Location
        </label>
        <input
  value={filters.location ?? ""}
  onChange={(e) =>
    onFiltersChange({ ...filters, location: e.target.value })
  }
  placeholder="Enter exhibition location or city"
  className="w-full px-3 py-2 text-sm border rounded-md focus:ring-2 text-black placeholder-gray-500"
/>
      </div>

      {/* Event Type */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">
          Exhibition Type
        </label>
        <select
          value={filters.eventType ?? ""}
          onChange={(e) =>
            onFiltersChange({
              ...filters,
              eventType: e.target.value as SearchFilters["eventType"],
            })
          }
          className="w-full px-3 py-2 text-sm border rounded-md focus:ring-2 text-black"
        >
          <option value="">Select</option>
          <option value="Tech">Tech</option>
          <option value="Art">Art</option>
          <option value="Business">Business</option>
          <option value="Cultural">Cultural</option>
        </select>
      </div>

      {/* Apply Button */}
      <button
        onClick={onSearch}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2.5 rounded-lg text-sm font-semibold"
      >
        Apply Filters
      </button>
    </div>
  );
}
