// src/components/Exhibition/ExhibitionCard.tsx
'use client';

import React, { useState } from "react";
import { MapPin, Star } from "lucide-react";
import { Exhibition } from "../../text";
import { useAuth } from "../../Context/Authcontext";
import AuthModal from "../common/AuthModal";
import { useRouter } from "next/navigation";

interface ExhibitionCardProps {
  exhibition: Exhibition;
  onViewDetails?: (exhibition: Exhibition) => void;
  onViewAsVisitor?: (exhibitionId: string) => void;
  onSave?: (exhibitionId: string) => void;
  isSaved?: boolean;
  onBookStall?: (exhibitionId: string) => void;
  onGetEpass?: (exhibitionId: string) => void;
  status?: "upcoming" | "ongoing" | "completed" | string;
  showActions?: boolean;
}

export default function ExhibitionCard({
  exhibition,
  onViewDetails,
  onViewAsVisitor,
  onSave,
  isSaved = false,
  onBookStall,
  onGetEpass,
  status,
  showActions = true,
}: ExhibitionCardProps) {
  const router = useRouter();

  const auth = useAuth();
  const isAuthenticated =
    !!(
      auth &&
      (typeof (auth as any).isAuthenticated === "boolean"
        ? (auth as any).isAuthenticated
        : (auth as any).user)
    );

  const [showRoleModal, setShowRoleModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState<"visitor" | "organizer" | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [pendingAction, setPendingAction] = useState<"book" | "epass" | "view" | null>(null);

  const [contactForm, setContactForm] = useState({
    businessName: "",
    yourName: "",
    email: "",
    phone: "",
    message: "",
  });

  const images =
    Array.isArray(exhibition.images) && exhibition.images.length > 0
      ? exhibition.images
      : ["/exhibitions/2.jpeg", "/exhibitions/3.jpg", "/exhibitions/5.jpg"];

  const getLowestPrice = () => {
    const prices = [
      (exhibition as any).pricing?.single,
      (exhibition as any).pricing?.double,
      (exhibition as any).pricing?.triple,
      (exhibition as any).pricing?.fourPlus,
    ].filter((p) => typeof p === "number" && !isNaN(p));
    return prices.length ? Math.min(...(prices as number[])) : 0;
  };

  // ---------- BOOK / E-PASS ----------
  const executeBookStall = () => {
    if (onBookStall) {
      onBookStall(exhibition.id);
      return;
    }
    const bookingUrl = (exhibition as any).contactInfo?.bookingUrl;
    if (bookingUrl) {
      window.open(bookingUrl, "_blank");
      return;
    }
    alert("No direct booking URL — continue with the contact form to email the organizer.");
  };

  const executeGetEpass = () => {
    if (onGetEpass) {
      onGetEpass(exhibition.id);
      return;
    }
    const ePassUrl = (exhibition as any).contactInfo?.ePassUrl || (exhibition as any).contactInfo?.epassUrl;
    if (ePassUrl) {
      window.open(ePassUrl, "_blank");
      return;
    }
    if ((exhibition as any).contactInfo?.whatsapp) {
      const whatsappNumber = (exhibition as any).contactInfo.whatsapp.replace(/[^0-9]/g, "");
      if (whatsappNumber) {
        window.open(`https://wa.me/${whatsappNumber}`, "_blank");
        return;
      }
    }
    alert("No direct e-pass URL — continue with the contact form to email the organizer.");
  };

  const startFlow = (action: "book" | "epass") => {
    setPendingAction(action);
    if (!isAuthenticated) {
      setSelectedRole(null);
      setShowRoleModal(true);
      return;
    }
    setShowContactModal(true);
  };

  const handleBookClick = () => startFlow("book");
  const handleGetEpassClick = () => startFlow("epass");

  // ----- VIEW FLOW -----
  const startViewFlow = () => {
    setPendingAction("view");
    setSelectedRole(null);
    setShowRoleModal(true);
  };

  const handleRoleContinue = () => {
    if (!selectedRole) return;

    if (pendingAction === "view") {
      setShowRoleModal(false);

      if (selectedRole === "visitor") {
        // visitor: go to visitor view for this exhibition
        if (onViewAsVisitor) {
          onViewAsVisitor(exhibition.id);
        } else {
          router.push(`/visitor/${exhibition.id}`);
        }
      } else if (selectedRole === "organizer") {
        // ORGANIZER / STALL OWNER: navigate to stallowner route.
        // Use the exhibition id in path so owner can see relevant show (change to "/stallowner" if you prefer)
        router.push(`/stallowner/${exhibition.id}`);
      }

      setPendingAction(null);
      setSelectedRole(null);
      return;
    }

    // If not viewing (i.e., pendingAction was book/epass) — show auth
    setShowRoleModal(false);
    setShowAuthModal(true);
  };

  const handleAuthSuccess = () => {
    setShowAuthModal(false);
    if (pendingAction === "book" || pendingAction === "epass") {
      setTimeout(() => setShowContactModal(true), 120);
      return;
    }
  };

  const resetContactForm = () =>
    setContactForm({ businessName: "", yourName: "", email: "", phone: "", message: "" });

  const handleSendContactRequest = () => {
    if (pendingAction === "book") {
      const bookingUrl = (exhibition as any).contactInfo?.bookingUrl;
      if (bookingUrl) {
        window.open(bookingUrl, "_blank");
      } else if ((exhibition as any).contactInfo?.email) {
        const body = [
          `Hello,`,
          ``,
          `I would like to request a stall for "${exhibition.name}".`,
          `Business / Company: ${contactForm.businessName || "N/A"}`,
          `Name: ${contactForm.yourName || "N/A"}`,
          `Phone: ${contactForm.phone || "N/A"}`,
          `Email: ${contactForm.email || "N/A"}`,
          ``,
          `Requirements: ${contactForm.message || "N/A"}`,
          ``,
          `Thanks.`,
        ].join("\n");
        window.location.href = `mailto:${(exhibition as any).contactInfo.email
          }?subject=${encodeURIComponent(`Stall Booking Request - ${exhibition.name}`)}&body=${encodeURIComponent(body)}`;
      } else {
        alert("Booking information not available for this exhibition.");
      }
    } else if (pendingAction === "epass") {
      const ePassUrl = (exhibition as any).contactInfo?.ePassUrl || (exhibition as any).contactInfo?.epassUrl;
      if (ePassUrl) {
        window.open(ePassUrl, "_blank");
      } else if ((exhibition as any).contactInfo?.whatsapp) {
        const whatsappNumber = (exhibition as any).contactInfo.whatsapp.replace(/[^0-9]/g, "");
        if (whatsappNumber) {
          window.open(`https://wa.me/${whatsappNumber}`, "_blank");
        } else {
          alert("E-Pass information not available for this exhibition.");
        }
      } else if ((exhibition as any).contactInfo?.email) {
        const body = [
          `Hello,`,
          ``,
          `I would like to request an e-pass for "${exhibition.name}".`,
          `Name: ${contactForm.yourName || "N/A"}`,
          `Phone: ${contactForm.phone || "N/A"}`,
          `Email: ${contactForm.email || "N/A"}`,
          ``,
          `Notes: ${contactForm.message || "N/A"}`,
          ``,
          `Thanks.`,
        ].join("\n");
        window.location.href = `mailto:${(exhibition as any).contactInfo.email
          }?subject=${encodeURIComponent(`E-pass Request - ${exhibition.name}`)}&body=${encodeURIComponent(body)}`;
      } else {
        alert("E-Pass information not available for this exhibition.");
      }
    }

    resetContactForm();
    setShowContactModal(false);
    setPendingAction(null);
  };

  const effectiveStatus = (status || (exhibition as any).status || "upcoming").toString().toLowerCase();

  return (
    <>
      {/* Card */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group h-[420px] w-[300px] flex flex-col">
        <div className="relative h-44 overflow-hidden">
          <img
            src={images[0] || "/api/placeholder/400/300"}
            alt={exhibition.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </div>

        <div className="p-4 flex-1 flex flex-col">
          <div className="flex justify-between items-start mb-2">
            <div className="flex-1 pr-2">
              <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-blue-600">
                {exhibition.name}
              </h3>
              <div className="flex items-center text-gray-500 text-xs mt-1">
                <MapPin className="w-3.5 h-3.5 mr-1" />
                <span>
                  {(exhibition as any).address?.area ? `${(exhibition as any).address.area}, ` : ""}
                  {(exhibition as any).address?.city ?? ""}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <div className="flex items-center bg-yellow-50 px-2 py-0.5 rounded-md">
                <Star className="w-3.5 h-3.5 text-yellow-500 mr-1 fill-current" />
                <span className="text-xs font-medium text-yellow-700">{exhibition.rating}</span>
              </div>

              {/* status badge */}
              <div>
                {effectiveStatus === "completed" ? (
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-black text-white">Completed</span>
                ) : effectiveStatus === "ongoing" ? (
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">Ongoing</span>
                ) : (
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-green-100 text-green-800">Upcoming</span>
                )}
              </div>
            </div>
          </div>

          <div className="mb-3 flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-bold text-green-600">
                ₹{getLowestPrice().toLocaleString()}/ticket
              </span>
              <span className="text-[10px] text-gray-500">starting</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1 mb-3">
            {Array.isArray((exhibition as any).amenities) &&
              (exhibition as any).amenities.slice(0, 3).map((amenity: string, i: number) => (
                <span key={i} className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded-md text-[11px]">
                  {amenity}
                </span>
              ))}
            {Array.isArray((exhibition as any).amenities) && (exhibition as any).amenities.length > 3 && (
              <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md text-[11px]">
                +{(exhibition as any).amenities.length - 3} more
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 mt-auto">
            {showActions && effectiveStatus !== "completed" ? (
              <button
                onClick={startViewFlow}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-md text-sm font-medium hover:from-blue-700 hover:to-purple-700"
              >
                View
              </button>
            ) : (
              <div className="flex-1 text-right text-xs text-gray-500">Event finished</div>
            )}
          </div>
        </div>
      </div>

      {/* Role Modal */}
      {showRoleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => {
              setShowRoleModal(false);
              setPendingAction(null);
              setSelectedRole(null);
            }}
          />

          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg p-6 z-10">
            <div className="flex items-start justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Who are you?</h3>
              <button
                aria-label="close role modal"
                className="text-gray-500"
                onClick={() => {
                  setShowRoleModal(false);
                  setPendingAction(null);
                  setSelectedRole(null);
                }}
              >
                ✕
              </button>
            </div>

            <p className="text-sm text-gray-600 mt-2">
              Choose how you'd like to continue — visitor pages show attendee experience, organizers see management pages.
            </p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setSelectedRole("visitor")}
                className={`relative flex flex-col items-center p-4 rounded-xl border ${selectedRole === "visitor" ? "border-indigo-600 shadow-lg bg-indigo-50" : "border-gray-200 hover:shadow-sm"}`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${selectedRole === "visitor" ? "bg-indigo-600 text-white" : "bg-white text-indigo-600"}`}>
                  <span className="text-xl">👤</span>
                </div>
                <div className="text-sm font-medium text-gray-900">I'm a Visitor</div>
                <div className="text-xs text-gray-500 mt-1 text-center">View as attendee</div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedRole("organizer")}
                className={`relative flex flex-col items-center p-4 rounded-xl border ${selectedRole === "organizer" ? "border-indigo-600 shadow-lg bg-indigo-50" : "border-gray-200 hover:shadow-sm"}`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${selectedRole === "organizer" ? "bg-indigo-600 text-white" : "bg-white text-indigo-600"}`}>
                  <span className="text-xl">🏷️</span>
                </div>
                <div className="text-sm font-medium text-gray-900">I'm a Stall OWNER</div>
                <div className="text-xs text-gray-500 mt-1 text-center">Putting a stall in exhibition</div>
              </button>
            </div>

            <div className="mt-5 flex justify-end space-x-2">
              <button
                onClick={() => {
                  setShowRoleModal(false);
                  setPendingAction(null);
                  setSelectedRole(null);
                }}
                className="px-3 py-1.5 rounded bg-gray-100 hover:bg-gray-200 text-black"
                //className="w-full px-3 py-2 text-sm border rounded-md focus:ring-2 text-black"
              >
                Cancel
              </button>
              <button
                onClick={handleRoleContinue}
                disabled={!selectedRole}
                className={`px-3 py-1.5 rounded ${selectedRole ? "bg-indigo-600 text-white hover:bg-indigo-700" : "bg-indigo-200 text-white cursor-not-allowed"}`}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Contact Modal + Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={handleAuthSuccess}
      />
    </>
  );
}
