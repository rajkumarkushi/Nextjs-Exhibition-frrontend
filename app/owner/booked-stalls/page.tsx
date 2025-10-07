// app/booked-stalls/page.tsx
'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useRouter } from 'next/navigation';

type BookedStall = {
  id: string;
  stallName: string;
  image: string;
  bookedBy: { name: string; email: string; phone: string };
  dimensions: { width: number; length: number };
  bookingDate: string; // YYYY-MM-DD
  notes?: string;
};

const initialBookedStalls: BookedStall[] = [
  {
    id: 'bs1',
    stallName: 'Stall A - Food Corner',
    image: '/11.jpeg',
    bookedBy: { name: 'Ravi Kumar', email: 'ravi@example.com', phone: '9876501234' },
    dimensions: { width: 3, length: 2 },
    bookingDate: '2025-09-01',
    notes: 'Needs power connection',
  },
  {
    id: 'bs2',
    stallName: 'Stall D - Tech Demo',
    image: '/22.jpeg',
    bookedBy: { name: 'Asha Singh', email: 'asha@example.com', phone: '9876512345' },
    dimensions: { width: 4, length: 3 },
    bookingDate: '2025-09-05',
    notes: 'Bring table and screen',
  },
  {
    id: 'bs3',
    stallName: 'Stall G - Artisan',
    image: '/33.jpeg',
    bookedBy: { name: 'Karan Patel', email: 'karan@example.com', phone: '9876523456' },
    dimensions: { width: 2, length: 2 },
    bookingDate: '2025-09-07',
    notes: 'Corner stall',
  },
];

export default function BookedStallsPage(): JSX.Element {
  const router = useRouter();
  const [bookedStalls, setBookedStalls] = useState<BookedStall[]>(initialBookedStalls);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold"></h3>
          <button onClick={() => router.back()} className="text-gray-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        {bookedStalls.length === 0 ? (
          <div className="text-center text-gray-500 py-8">No stalls booked yet.</div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {bookedStalls.map((bs) => (
              <div key={bs.id} className="bg-gray-50 rounded-lg p-3 flex gap-3">
                <div className="w-28 h-20 flex-shrink-0 overflow-hidden rounded-md bg-white border">
                  <img src={bs.image} alt={bs.stallName} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between text-black">
                    <div>
                      <div className="font-semibold text-sm">{bs.stallName}</div>
                      <div className="text-xs text-gray-500">Booked on: {bs.bookingDate}</div>
                    </div>
                    <div className="text-xs text-gray-400 text-black">
                      {bs.dimensions.width}m × {bs.dimensions.length}m
                    </div>
                  </div>

                  <div className="mt-2 text-xs text-gray-700">
                    <div>
                      <span className="font-medium">Booked by:</span> {bs.bookedBy.name}
                    </div>
                    <div className="mt-1">
                      <span className="font-medium">Email:</span> {bs.bookedBy.email}
                    </div>
                    <div className="mt-1">
                      <span className="font-medium">Phone:</span> {bs.bookedBy.phone}
                    </div>
                  </div>

                  {bs.notes && (
                    <div className="mt-2 text-xs text-gray-500">
                      <span className="font-medium">Notes:</span> {bs.notes}
                    </div>
                  )}

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      onClick={() => {
                        navigator.clipboard?.writeText(
                          `${bs.bookedBy.name} — ${bs.bookedBy.email} — ${bs.bookedBy.phone}`
                        );
                        alert('Contact copied');
                      }}
                      className="px-3 py-1 bg-blue-600 text-white rounded text-xs"
                    >
                      Copy Contact
                    </button>
                    <button
                      onClick={() => setBookedStalls((prev) => prev.filter((x) => x.id !== bs.id))}
                      className="px-3 py-1 bg-red-50 text-red-600 border border-red-100 rounded text-xs"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-4 flex justify-end">
          <button
            onClick={() => router.back()}
            className="px-4 py-2 rounded bg-gray-100 hover:bg-gray-200 text-black"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
}
