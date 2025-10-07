"use client";

import React, { useState, useMemo } from "react";
import { X } from "lucide-react";
import { useRouter, useSearchParams, useParams } from "next/navigation";

type EPass = {
  id: string;
  eventId: string;
  holderName: string;
  email: string;
  phone: string;
  passType: string;
  seatOrStall?: string;
  bookedDate: string;
  used?: boolean;
  qrCode?: string;
};

const initialEpasses: EPass[] = [
  {
    id: "ep1",
    eventId: "ev1",
    holderName: "Rahul Sharma",
    email: "rahul.sharma@example.com",
    phone: "9876000001",
    passType: "Single Pass",
    seatOrStall: "Stall A",
    bookedDate: "2025-09-01",
    used: false,
    qrCode: "QR-EP1",
  },
  {
    id: "ep2",
    eventId: "ev1",
    holderName: "Meera Iyer",
    email: "meera.iyer@example.com",
    phone: "9876000002",
    passType: "Couple Pass",
    seatOrStall: "Stall D",
    bookedDate: "2025-09-02",
    used: true,
    qrCode: "QR-EP2",
  },
  {
    id: "ep3",
    eventId: "ev2",
    holderName: "Sanjay Rao",
    email: "sanjay.rao@example.com",
    phone: "9876000003",
    passType: "Group (4+)",
    seatOrStall: "Stall G",
    bookedDate: "2025-09-03",
    used: false,
    qrCode: "QR-EP3",
  },
];

export default function EpassesPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useParams(); // for dynamic route params like /owner/epasses/[eventId]

  const [bookedEpasses, setBookedEpasses] = useState<EPass[]>(initialEpasses);

  // Determine eventId:
  // 1. If route param exists (use file /owner/epasses/[eventId]/page.tsx), use that
  // 2. Else check query string: ?eventId=...
  // 3. else null (show all)
  const eventIdFromParams = (params && (params as any).eventId) || null;
  const eventIdFromQuery = searchParams?.get("eventId");
  const eventId = typeof eventIdFromParams === "string" && eventIdFromParams.length > 0
    ? eventIdFromParams
    : (eventIdFromQuery && eventIdFromQuery.length > 0 ? eventIdFromQuery : null);

  // Filter epasses by eventId (if provided)
  const visibleEpasses = useMemo(() => {
    if (!eventId) return bookedEpasses;
    return bookedEpasses.filter((ep) => ep.eventId === eventId);
  }, [bookedEpasses, eventId]);

  const handleDownloadEpass = (ep: EPass) => {
    alert(`Simulated download for ${ep.holderName}'s e-pass (${ep.id})`);
  };

  const toggleMarkEpassUsed = (epId: string) => {
    setBookedEpasses((prev) => prev.map((e) => (e.id === epId ? { ...e, used: !e.used } : e)));
  };

  const cancelEpass = (epId: string) => {
    if (!confirm("Cancel this e-pass?")) return;
    setBookedEpasses((prev) => prev.filter((e) => e.id !== epId));
  };

  return (
    <div className="min-h-screen h-[300px] bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-4 ">
        <div className="flex items-center justify-between mb-4">
          
          <button onClick={() => router.back()} className="text-gray-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        {visibleEpasses.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            {eventId ? "No e-passes booked yet for this exhibition." : "No e-passes booked yet."}
          </div>
        ) : (
          <div className="space-y-2 text-black">
            {visibleEpasses.map((ep) => (
              <div key={ep.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-sm">
                        {ep.holderName} <span className="text-xs text-gray-400">({ep.passType})</span>
                      </div>
                      <div className="text-xs text-gray-500">
                        {ep.email} • {ep.phone}
                      </div>
                      <div className="text-xs text-gray-400 mt-1">
                        Booked: {ep.bookedDate} {ep.seatOrStall ? `• ${ep.seatOrStall}` : ""}
                      </div>
                    </div>
                    <div className="text-xs">
                      {ep.used ? (
                        <span className="inline-block bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs">Used</span>
                      ) : (
                        <span className="inline-block bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded text-xs">Not used</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 ml-4">
                  <button onClick={() => handleDownloadEpass(ep)} className="px-3 py-1 bg-blue-600 text-white rounded text-xs">Download</button>
                  <button onClick={() => toggleMarkEpassUsed(ep.id)} className="px-3 py-1 bg-green-50 text-green-700 border border-green-100 rounded text-xs">
                    {ep.used ? "Mark Unused" : "Mark Used"}
                  </button>
                  <button onClick={() => cancelEpass(ep.id)} className="px-3 py-1 bg-red-50 text-red-600 border border-red-100 rounded text-xs">Cancel</button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-4 flex  text-black justify-end">
          <button onClick={() => router.back()} className="px-4 py-2 rounded bg-gray-100 hover:bg-gray-200">Back</button>
        </div>
      </div>
    </div>
  );
}
