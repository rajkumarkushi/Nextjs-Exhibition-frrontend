// app/exhibition/[id]/page.tsx
"use client";

import React from "react";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Star,
  IndianRupee,
  Share2,
  BadgeCheck,
  X,
} from "lucide-react";
// adjust this import path as needed in your project
import { mockExhibitions } from "../../components/data/mockExhibition";

/* ---------------- Types ---------------- */

type ContactFormState = {
  yourName: string;
  email: string;
  phone: string;
  message: string;
};

type Exhibition = {
  id: string | number;
  name: string;
  description?: string;
  images?: string[];
  address?: { street?: string; area?: string; city?: string };
  rating?: number;
  verified?: boolean;
  amenities?: string[];
  rules?: string[];
  pricing?: { single?: number };
  availability?: { single?: number };
  contactInfo?: { phone?: string; whatsapp?: string; email?: string };
};

const fallbackExhibition: Exhibition = {
  id: "1",
  name: "Tech Innovation Exhibition 2025",
  description:
    "Join us for the biggest technology exhibition showcasing cutting-edge innovations, startups, and industry leaders. Network with professionals and discover the future of technology.",
  images: ["/11.jpeg", "/22.jpeg", "/33.jpeg", "/44.jpeg"],
  address: {
    street: "Exhibition Center",
    area: "Tech Park",
    city: "Hyderabad",
  },
  rating: 4.8,
  verified: true,
  amenities: [
    "Stage & Audio",
    "Live Demo Zones",
    "Stalls & Booths",
    "Food Court",
    "Restrooms",
    "Security & Safety",
    "Shuttle Service",
    "On-Spot Registration",
  ],
  rules: [
    "No smoking inside premises",
    "ID proof required for entry",
    "Follow COVID guidelines",
  ],
  pricing: {
    single: 500,
  },
  availability: {
    single: 25,
  },
  contactInfo: {
    phone: "9876543210",
    whatsapp: "9876543210",
    email: "contact@exhibition.com",
  },
};

/* ---------------- Helpers ---------------- */

function amenityImageUrl(amenity: string) {
  const slug = amenity
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9\-]/g, "");
  const local = `/images/amenities/${slug}.png`;
  const placeholder = `https://via.placeholder.com/56?text=${encodeURIComponent(
    amenity
  )}`;
  return { local, placeholder };
}

/**
 * Detect id using multiple fallback strategies:
 * - next useParams() (preferred)
 * - querystring ?id=
 * - history.state lookups (selectedEvent etc.)
 * - last segment path heuristics
 * - sessionStorage selectedExhibitionId
 */
function detectExhibitionIdRuntimeFallback(): string | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const qid = params.get("id");
    if (qid) return qid;

    const st = (window.history && (window.history.state || {})) as any;
    if (st) {
      if (st.selectedEvent && st.selectedEvent.id) return st.selectedEvent.id;
      if (st.id) return st.id;
      if (st.selectedEventId) return st.selectedEventId;
    }

    const parts = window.location.pathname.split("/").filter(Boolean);
    const last = parts.length ? parts[parts.length - 1] : "";
    if (/^ex\d+$/i.test(last)) return last;

    const sess = sessionStorage.getItem("selectedExhibitionId");
    if (sess) return sess;

    return null;
  } catch (e) {
    return null;
  }
}

/* ---------------- Component ---------------- */

export default function ExhibitionPageClient(): JSX.Element {
  // dynamic param via next/navigation
  const params = useParams();
  const routeId = (params && (params as any).id) || null;

  const [detectedId, setDetectedId] = React.useState<string | null>(
    routeId ?? null
  );

  React.useEffect(() => {
    // if useParams gave an id, keep it; otherwise try runtime fallback
    if (routeId) {
      setDetectedId(String(routeId));
      return;
    }
    if (typeof window === "undefined") return;
    const id = detectExhibitionIdRuntimeFallback();
    setDetectedId(id);
  }, [routeId]);

  const exhibition: Exhibition = React.useMemo(() => {
    if (detectedId) {
      const matched = (mockExhibitions as any[]).find(
        (m) => String(m.id) === String(detectedId)
      );
      if (matched) return matched as Exhibition;
    }
    return fallbackExhibition;
  }, [detectedId]);

  const [showContactModal, setShowContactModal] = React.useState<boolean>(
    false
  );

  const [contactForm, setContactForm] =
    React.useState<ContactFormState>({
      yourName: "",
      email: "",
      phone: "",
      message: "",
    });

  const [totalMembers, setTotalMembers] = React.useState<number>(1);

  const [paymentMethod, setPaymentMethod] = React.useState<string>("PhonePe");
  const [isProcessingPayment, setIsProcessingPayment] =
    React.useState<boolean>(false);

  const [buyerName, setBuyerName] = React.useState<string>("");
  const [buyerPhone, setBuyerPhone] = React.useState<string>("");
  const [ticketCount, setTicketCount] = React.useState<number>(0);

  const initialAvailable = exhibition.availability?.single ?? 0;
  const [availableTickets, setAvailableTickets] =
    React.useState<number>(initialAvailable);

  const ticketPrice = exhibition.pricing?.single ?? 0;
  const ticketAvailable = availableTickets;
  const purchaseTotalAmount = ticketPrice * ticketCount;

  const [showPaymentConfirmModal, setShowPaymentConfirmModal] =
    React.useState<boolean>(false);
  const [isPayingNow, setIsPayingNow] = React.useState<boolean>(false);

  // enhancements
  const [uploadedImage, setUploadedImage] = React.useState<string | null>(
    null
  );
  const uploadedImageFileRef = React.useRef<File | null>(null);

  const [youtubeUrl, setYoutubeUrl] = React.useState<string>("");

  const generateQrUrl = (payload: string) => {
    const encoded = encodeURIComponent(payload);
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encoded}`;
  };

  const resetContactForm = () => {
    setContactForm({ yourName: "", email: "", phone: "", message: "" });
    setTotalMembers(1);
    setPaymentMethod("PhonePe");
    setIsProcessingPayment(false);
  };

  const onlyDigitsAndLimit = (raw: string, max = 10) => {
    const digits = raw.replace(/\D/g, "");
    return digits.slice(0, max);
  };

  const isExactlyTenDigits = (s: string) => /^\d{10}$/.test(s);

  const validateImmediate = (): string | null => {
    if (!buyerName.trim()) return "Please enter your name.";
    if (!buyerPhone.trim()) return "Please enter your mobile number.";
    if (!isExactlyTenDigits(buyerPhone.trim()))
      return "Mobile number must be exactly 10 digits.";
    if (ticketCount <= 0) return "Please select at least 1 ticket.";
    if (ticketCount > ticketAvailable)
      return `Only ${ticketAvailable} ticket(s) available.`;
    return null;
  };

  const confirmEpassRequest = () => {
    if (!contactForm.yourName.trim()) {
      alert("Please enter your name.");
      return;
    }
    contactForm.phone = onlyDigitsAndLimit(contactForm.phone, 10);
    if (!contactForm.phone.trim() || !isExactlyTenDigits(contactForm.phone)) {
      alert("Please enter a valid 10-digit mobile number in the form.");
      return;
    }
    if (!contactForm.email.trim()) {
      alert("Please enter your email.");
      return;
    }
    if (totalMembers < 1) {
      alert("Total members must be at least 1.");
      return;
    }

    const summary = [
      `E-Pass Request Submitted`,
      `Name: ${contactForm.yourName}`,
      `Email: ${contactForm.email}`,
      `Phone: ${contactForm.phone}`,
      `Tickets: ${ticketCount > 0 ? ticketCount : totalMembers}`,
      `Total Amount: ₹${(
        ticketCount > 0 ? purchaseTotalAmount : ticketPrice * totalMembers
      ).toLocaleString()}`,
      `Payment Method: ${paymentMethod || "Not selected"}`,
    ].join("\n");

    setTimeout(() => {
      alert(summary);
      setShowContactModal(false);
      resetContactForm();
      setTicketCount(0);
      setBuyerName("");
      setBuyerPhone("");
    }, 300);
  };

  const handleSimulatedPayment = () => {
    const amountToPay = ticketCount > 0 ? purchaseTotalAmount : ticketPrice * totalMembers;
    if (amountToPay <= 0) {
      confirmEpassRequest();
      return;
    }
    setIsProcessingPayment(true);
    setTimeout(() => {
      setIsProcessingPayment(false);
      confirmEpassRequest();
    }, 1000);
  };

  const handleOpenPaymentModal = () => {
    const err = validateImmediate();
    if (err) {
      alert(err);
      return;
    }
    setShowPaymentConfirmModal(true);
  };

  const handlePayNow = async () => {
    const err = validateImmediate();
    if (err) {
      alert(err);
      return;
    }
    setIsPayingNow(true);
    await new Promise((res) => setTimeout(res, 1000));
    setIsPayingNow(false);

    setAvailableTickets((prev) => Math.max(0, prev - ticketCount));

    const summary = [
      "Payment Successful — Ticket Booked",
      `Name: ${buyerName}`,
      `Mobile: ${buyerPhone}`,
      `Tickets: ${ticketCount}`,
      `Amount Paid: ₹${purchaseTotalAmount.toLocaleString()}`,
      `Payment Method: PhonePe (simulated)`,
    ].join("\n");

    alert(summary);

    setBuyerName("");
    setBuyerPhone("");
    setTicketCount(0);
    setShowPaymentConfirmModal(false);
  };

  const handleBack = () => {
    try {
      if (typeof window !== "undefined") {
        if (window.history && window.history.length > 1) {
          window.history.back();
          return;
        }
        if (document.referrer) {
          window.location.href = document.referrer;
          return;
        }
        window.location.href = "/";
      }
    } catch {
      window.location.href = "/";
    }
  };

  const handleContactInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target as HTMLInputElement;
    if (name === "phone") {
      const cleaned = onlyDigitsAndLimit(value, 10);
      setContactForm((prev) => ({ ...prev, [name]: cleaned }));
      return;
    }
    setContactForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleBuyerPhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = onlyDigitsAndLimit(e.target.value, 10);
    setBuyerPhone(cleaned);
  };

  const handlePasteDigitsOnly = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const text = e.clipboardData.getData("text");
    if (!/^\d+$/.test(text)) {
      e.preventDefault();
      const cleaned = text.replace(/\D/g, "").slice(0, 10);
      const el = e.currentTarget;
      const start = el.selectionStart ?? 0;
      const end = el.selectionEnd ?? 0;
      const newVal = (el.value.slice(0, start) + cleaned + el.value.slice(end)).slice(0, 10);
      el.value = newVal;
      if (el.name === "phone") {
        setContactForm((prev) => ({ ...prev, phone: newVal }));
      } else {
        setBuyerPhone(newVal);
      }
    }
  };

  const handlePurchaseClick = () => {
    if (buyerName.trim()) {
      setContactForm((prev) => ({ ...prev, yourName: buyerName }));
    }
    if (buyerPhone.trim()) {
      setContactForm((prev) => ({ ...prev, phone: onlyDigitsAndLimit(buyerPhone, 10) }));
    }
    setTotalMembers(Math.max(1, ticketCount));
    setShowContactModal(true);
  };

  const handleImageUpload = (file?: File | null) => {
    if (!file) {
      uploadedImageFileRef.current = null;
      setUploadedImage(null);
      return;
    }
    uploadedImageFileRef.current = file;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setUploadedImage(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const onImageInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files && e.target.files[0];
    if (f) handleImageUpload(f);
  };

  const extractYouTubeId = (url: string) => {
    if (!url) return null;
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtube\.com\/embed\/|youtu\.be\/)([A-Za-z0-9_-]{8,})/,
      /v=([A-Za-z0-9_-]{8,})/,
    ];
    for (const p of patterns) {
      const m = url.match(p);
      if (m && m[1]) return m[1];
    }
    return null;
  };

  const youtubeEmbedId = React.useMemo(() => extractYouTubeId(youtubeUrl), [youtubeUrl]);

  const qrPayload = React.useMemo(() => {
    const payload = [
      `Event:${exhibition.name}`,
      `Name:${buyerName || "-"}`,
      `Phone:${buyerPhone || "-"}`,
      `Tickets:${ticketCount}`,
      `Amount:₹${purchaseTotalAmount}`,
    ].join("|");
    return payload;
  }, [exhibition.name, buyerName, buyerPhone, ticketCount, purchaseTotalAmount]);

  const qrUrl = generateQrUrl(qrPayload);

  /* ---------------- Render ---------------- */
  return (
    <>
      <div className="min-h-screen bg-gray-50 pt-14">
        <div className="max-w-6xl mx-auto px-3 py-4">
          <button
            type="button"
            onClick={handleBack}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-2 text-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white rounded-lg shadow overflow-hidden relative">
                <img
                  src={exhibition.images?.[0] || "/api/placeholder/800/400"}
                  alt={exhibition.name}
                  className="w-full h-52 object-cover"
                />
              </div>

              <div className="bg-white rounded-lg shadow p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h1 className="text-xl font-bold text-gray-900">{exhibition.name}</h1>
                    <div className="flex items-center text-gray-600 mt-0.5 text-xs">
                      <MapPin className="w-3.5 h-3.5 mr-1" />
                      <span>
                        {exhibition.address?.street}, {exhibition.address?.area}, {exhibition.address?.city}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="flex items-center bg-yellow-50 px-1.5 py-0.5 rounded-md">
                      <Star className="w-3.5 h-3.5 text-yellow-500 mr-0.5" />
                      <span className="text-xs font-semibold text-yellow-700">{exhibition.rating ?? "-"}</span>
                    </div>
                    {exhibition.verified && (
                      <span className="block mt-0.5 text-[10px] bg-green-100 text-green-800 px-1.5 py-0.5 rounded-full">✓ Verified</span>
                    )}
                  </div>
                </div>

                <p className="text-xs text-gray-600 mb-3">{exhibition.description}</p>

                <div className="mb-3">
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">Amenities</h3>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                    {Array.isArray(exhibition.amenities) &&
                      exhibition.amenities.map((amenity, idx) => {
                        const urls = amenityImageUrl(amenity);
                        return (
                          <div key={idx} className="flex flex-col items-center bg-gray-50 p-2 rounded-md">
                            <img
                              src={urls.local}
                              onError={(e) => {
                                const tgt = e.currentTarget as HTMLImageElement;
                                if (tgt.src !== urls.placeholder) tgt.src = urls.placeholder;
                              }}
                              alt={amenity}
                              className="w-14 h-14 object-cover rounded-md mb-2"
                            />
                            <span className="text-[11px] mt-0.5 text-gray-700 text-center">{amenity}</span>
                          </div>
                        );
                      })}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">Guidelines</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {Array.isArray(exhibition.rules) &&
                      exhibition.rules.map((rule, i) => (
                        <div key={i} className="flex items-start text-gray-600 text-xs">
                          <div className="w-1 h-1 bg-blue-500 rounded-full mt-1 mr-2" />
                          <span>{rule}</span>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-3">
              <div className="bg-white rounded-lg shadow p-4 sticky top-16">
                <h3 className="text-sm font-semibold text-gray-900 mb-2">Purchase Your Ticket</h3>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Your Name</label>
                    <input
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm text-black"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Mobile Number</label>
                    <input
                      value={buyerPhone}
                      onChange={handleBuyerPhoneChange}
                      onPaste={handlePasteDigitsOnly}
                      placeholder="Enter mobile number (10 digits)"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={10}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm text-black"
                    />
                    <p className="text-xs text-gray-400 mt-1 text-black">Only digits allowed. Max 10 digits.</p>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Ticket Price</label>
                    <div className="flex items-center justify-between px-3 py-2 border border-gray-200 rounded-md ">
                      <div className="text-sm text-gray-700">Ticket (per person)</div>
                      <div className="flex items-center text-green-600 font-semibold">
                        <IndianRupee className="w-4 h-4 mr-1" /> {ticketPrice.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Tickets</label>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setTicketCount((c) => Math.max(0, c - 1))}
                        className="w-8 h-8 rounded-md border border-gray-300 flex items-center justify-center text-lg text-black"
                        type="button"
                      >
                        −
                      </button>
                      <div className="px-4 py-2 border border-gray-200 rounded text-sm w-16 text-center  text-black">{ticketCount}</div>
                      <button
                        onClick={() => setTicketCount((c) => Math.min(ticketAvailable, c + 1))}
                        className="w-8 h-8 rounded-md border border-gray-300 flex items-center justify-center text-lg  text-black"
                        type="button"
                      >
                        +
                      </button>
                      <div className="ml-auto text-sm text-gray-600">Available: {ticketAvailable}</div>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-md flex items-center justify-between">
                    <div className="text-sm text-gray-700">Amount</div>
                    <div className="text-lg font-semibold text-black">₹{purchaseTotalAmount.toLocaleString()}</div>
                  </div>

                  <div>
                    <button
                      onClick={handleOpenPaymentModal}
                      className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-2 rounded-md text-sm flex items-center justify-center"
                      disabled={ticketCount === 0}
                    >
                      <BadgeCheck className="w-4 h-4 inline mr-2" />
                      Pay & Purchase ({ticketCount} {ticketCount === 1 ? "ticket" : "tickets"})
                    </button>
                    {ticketCount === 0 && (
                      <p className="text-xs text-gray-500 mt-2">Increase tickets above 0 to enable purchase.</p>
                    )}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button className="flex items-center justify-center bg-blue-50 text-blue-700 p-2 rounded-md hover:bg-blue-100">
                    <Star className="w-4 h-4" />
                  </button>
                  <button className="flex items-center justify-center bg-green-50 text-green-700 p-2 rounded-md hover:bg-green-100">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> {/* end page */}

      {/* ---------------- Payment Confirmation Modal --------------- */}
      {showPaymentConfirmModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto">
            <div className="sticky top-0 bg-white rounded-t-xl p-3 border-b border-gray-200 flex justify-between items-center z-20">
              <h2 className="text-lg font-semibold text-gray-900">Confirm Payment</h2>
              <button onClick={() => setShowPaymentConfirmModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 space-y-3">
                  <div className="text-sm text-gray-700 space-y-2">
                    <div>
                      <span className="block text-xs text-gray-500">Buyer</span>
                      <div className="font-medium">{buyerName || "—"}</div>
                    </div>

                    <div>
                      <span className="block text-xs text-gray-500">Mobile</span>
                      <div className="font-medium">{buyerPhone || "—"}</div>
                    </div>

                    <div>
                      <span className="block text-xs text-gray-500">Tickets</span>
                      <div className="font-medium">{ticketCount}</div>
                    </div>

                    <div>
                      <span className="block text-xs text-gray-500">Price per ticket</span>
                      <div className="flex items-center font-medium">
                        <IndianRupee className="w-4 h-4 mr-1" />
                        {ticketPrice.toLocaleString()}
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs text-gray-500">Total Amount</span>
                      <div className="text-xl font-bold flex items-center">
                        <IndianRupee className="w-5 h-5 mr-1" />
                        {purchaseTotalAmount.toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-1 space-y-3">
                  
                  <div>
  <label className="block text-xs font-medium text-gray-500 mb-1">
    Upload Image (optional)
  </label>
  <input
  type="file"
  accept="image/*"
  onChange={onImageInputChange}
  className="text-xs text-black file:bg-gray-100 file:px-3 file:py-1 file:rounded-md file:border-0 file:cursor-pointer file:text-sm file:font-medium hover:file:bg-gray-200"
/>
  {uploadedImage && (
    <div className="mt-2 border rounded-md p-2 bg-gray-50 text-black">
      <img
        src={uploadedImage}
        alt="Uploaded preview"
        className="w-full h-24 object-contain rounded"
      />
    </div>
  )}
</div>

                 <div>
  <label className="block text-xs font-medium text-gray-500 mb-1">
    YouTube URL (optional)
  </label>
  <input
    value={youtubeUrl}
    onChange={(e) => setYoutubeUrl(e.target.value)}
    placeholder="https://youtu.be/xxxx or https://www.youtube.com/watch?v=xxxx"
    className="w-full px-2 py-1 border border-gray-200 rounded text-sm text-black bg-white"
  />
  {youtubeEmbedId ? (
    <div className="mt-2 aspect-video">
      <iframe
        src={`https://www.youtube.com/embed/${youtubeEmbedId}`}
        title="YouTube preview"
        className="w-full h-32 rounded"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      />
    </div>
  ) : youtubeUrl ? (
    <div className="mt-2 text-xs text-red-500">Invalid YouTube URL</div>
  ) : null}
</div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">QR Code</label>
                    <div className="border rounded-md p-2 bg-white inline-block text-black">
                      <img src={qrUrl} alt="QR code" width={100} height={100} className="w-24 h-24" />
                    </div>
                    <div className="text-xs text-gray-400 mt-1 text-black">Scan to get purchase summary</div>
                  </div>
                </div>

                <div className="md:col-span-3 flex gap-2 justify-end">
                  <button onClick={() => setShowPaymentConfirmModal(false)} className="px-3 py-2 rounded-md border border-gray-300 text-sm text-black" disabled={isPayingNow}>
                    Cancel
                  </button>
                  <button onClick={handlePayNow} className="px-3 py-2 rounded-md text-sm bg-gradient-to-r from-indigo-500 to-blue-600 text-white" disabled={isPayingNow}>
                    {isPayingNow ? "Processing..." : `Pay ₹${purchaseTotalAmount.toLocaleString()} Now`}
                  </button>
                </div>

                <div className="md:col-span-3">
                  <p className="text-xs text-gray-500">
                    After payment completes, your tickets will be booked and availability will be updated.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact modal */}
     
    </>
  );
}
