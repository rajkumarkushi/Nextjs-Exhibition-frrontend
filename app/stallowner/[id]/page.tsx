// app/stallowner/page.tsx
"use client";

import React from "react";
import {
  ArrowLeft,
  MapPin,
  Star,
  Share2,
  Ticket,
  X,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Phone,
} from "lucide-react";

type Exhibition = {
  id: string;
  name: string;
  description?: string;
  images?: string[];
  address?: { street?: string; area?: string; city?: string };
  rating?: number;
  verified?: boolean;
  amenities?: string[];
  rules?: string[];
  pricing?: any;
  availability?: any;
  contactInfo?: any;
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
  rules: ["No smoking inside premises", "ID proof required for entry", "Follow COVID guidelines"],
  pricing: { single: 500 },
  availability: { single: 25 },
  contactInfo: {
    phone: "9876543210",
    whatsapp: "9876543210",
    email: "contact@exhibition.com",
  },
};

function amenityImageUrl(amenity: string) {
  const slug = amenity.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
  const local = `/images/amenities/${slug}.png`;
  const placeholder = `https://via.placeholder.com/56?text=${encodeURIComponent(amenity)}`;
  return { local, placeholder };
}

const stallLayout = [
  { id: "78", size: "4x2", x: 10, y: 10, width: 40, height: 60, booked: false },
  { id: "79", size: "3x22", x: 10, y: 80, width: 30, height: 60, booked: false },
  { id: "80", size: "3x2", x: 10, y: 150, width: 30, height: 60, booked: false },
  { id: "81", size: "3x2", x: 10, y: 220, width: 30, height: 60, booked: false },
  { id: "82", size: "4x2", x: 10, y: 290, width: 40, height: 60, booked: false },
  { id: "83", size: "3x2", x: 10, y: 360, width: 30, height: 60, booked: false },
  { id: "84", size: "3x2", x: 10, y: 430, width: 30, height: 60, booked: false },
  { id: "85", size: "3x2", x: 10, y: 500, width: 30, height: 60, booked: false },
  { id: "86", size: "3x2", x: 10, y: 570, width: 30, height: 60, booked: false },
  { id: "87", size: "3x2", x: 10, y: 640, width: 30, height: 60, booked: false },

  {
    id: "77",
    size: "4x3",
    x: 60,
    y: 10,
    width: 40,
    height: 60,
    booked: true,
    bookedBy: { name: "ABC Corp", phone: "9876543210", email: "abc@corp.com" },
  },
  { id: "76", size: "3x2", x: 60, y: 80, width: 30, height: 50, booked: false },
  { id: "75", size: "3x2", x: 60, y: 140, width: 30, height: 50, booked: false },
  { id: "74", size: "3x2", x: 60, y: 200, width: 30, height: 50, booked: false },
  { id: "73", size: "3x2", x: 60, y: 260, width: 30, height: 50, booked: false },
  { id: "72", size: "3x2", x: 60, y: 320, width: 30, height: 50, booked: false },
  { id: "71", size: "3x2", x: 60, y: 380, width: 30, height: 50, booked: false },
  { id: "70", size: "3x2", x: 60, y: 440, width: 30, height: 50, booked: false },

  { id: "55", size: "4x3", x: 110, y: 10, width: 40, height: 60, booked: false },
  { id: "56", size: "3x3", x: 110, y: 80, width: 30, height: 50, booked: false },
  { id: "57", size: "3x3", x: 110, y: 140, width: 30, height: 50, booked: false },
  { id: "58", size: "3x3", x: 110, y: 200, width: 30, height: 50, booked: false },
  { id: "60", size: "3x3", x: 110, y: 260, width: 30, height: 50, booked: false },
  { id: "62", size: "3x3", x: 110, y: 320, width: 30, height: 50, booked: false },
  { id: "64", size: "3x3", x: 110, y: 380, width: 30, height: 50, booked: false },
  { id: "66", size: "3x3", x: 110, y: 440, width: 30, height: 50, booked: false },

  {
    id: "69",
    size: "6x5",
    x: 60,
    y: 500,
    width: 100,
    height: 120,
    booked: true,
    bookedBy: { name: "Demo Solutions", phone: "9876543212", email: "demo@solutions.com" },
  },

  { id: "54", size: "6x6", x: 160, y: 10, width: 80, height: 100, booked: false },
  { id: "59", size: "4x3", x: 160, y: 120, width: 40, height: 50, booked: false },
  { id: "49", size: "4x3", x: 210, y: 120, width: 40, height: 50, booked: false },
  { id: "61", size: "4x3", x: 160, y: 180, width: 40, height: 50, booked: false },
  { id: "47", size: "4x3", x: 210, y: 180, width: 40, height: 50, booked: false },

  { id: "63", size: "3x3", x: 160, y: 240, width: 30, height: 50, booked: false },
  { id: "45", size: "3x3", x: 200, y: 240, width: 30, height: 50, booked: false },
  { id: "65", size: "3x3", x: 160, y: 300, width: 30, height: 50, booked: false },
  { id: "43", size: "3x3", x: 200, y: 300, width: 30, height: 50, booked: false },
  { id: "67", size: "3x3", x: 160, y: 360, width: 30, height: 50, booked: false },
  { id: "42", size: "3x3", x: 200, y: 360, width: 30, height: 50, booked: false },

  { id: "68", size: "5x3", x: 170, y: 500, width: 70, height: 60, booked: false },
  { id: "41", size: "5x3", x: 250, y: 500, width: 70, height: 60, booked: false },

  { id: "53", size: "4x3", x: 260, y: 10, width: 40, height: 60, booked: false },
  { id: "52", size: "3x3", x: 260, y: 80, width: 30, height: 50, booked: false },
  { id: "51", size: "3x3", x: 260, y: 140, width: 30, height: 50, booked: false },
  { id: "50", size: "3x3", x: 260, y: 200, width: 30, height: 50, booked: false },
  { id: "48", size: "4x3", x: 260, y: 260, width: 40, height: 50, booked: false },
  { id: "46", size: "3x3", x: 260, y: 320, width: 30, height: 50, booked: false },
  { id: "44", size: "3x3", x: 260, y: 380, width: 30, height: 50, booked: false },

  { id: "25", size: "4x3", x: 320, y: 10, width: 40, height: 60, booked: false },
  { id: "26", size: "3x3", x: 320, y: 80, width: 30, height: 50, booked: false },
  { id: "27", size: "3x3", x: 320, y: 140, width: 30, height: 50, booked: false },
  { id: "28", size: "3x3", x: 320, y: 200, width: 30, height: 50, booked: false },
  { id: "30", size: "4x3", x: 320, y: 260, width: 40, height: 50, booked: false },
  { id: "32", size: "3x3", x: 320, y: 320, width: 30, height: 50, booked: false },
  { id: "34", size: "3x3", x: 320, y: 380, width: 30, height: 50, booked: false },

  { id: "40", size: "8x6", x: 330, y: 440, width: 120, height: 120, booked: false },

  { id: "29", size: "3x3", x: 380, y: 80, width: 30, height: 50, booked: false },
  { id: "19", size: "3x3", x: 420, y: 80, width: 30, height: 50, booked: false },
  { id: "31", size: "3x3", x: 380, y: 200, width: 30, height: 50, booked: false },
  { id: "17", size: "3x3", x: 420, y: 200, width: 30, height: 50, booked: false },
  { id: "33", size: "4x3", x: 380, y: 320, width: 40, height: 50, booked: false },
  { id: "15", size: "4x3", x: 430, y: 320, width: 40, height: 50, booked: false },
  { id: "35", size: "3x3", x: 480, y: 380, width: 30, height: 50, booked: false },
  { id: "13", size: "3x3", x: 520, y: 380, width: 30, height: 50, booked: false },
  { id: "37", size: "3x3", x: 480, y: 500, width: 30, height: 50, booked: false },
  { id: "09", size: "3x3", x: 520, y: 500, width: 30, height: 50, booked: false },

  {
    id: "24",
    size: "10x6",
    x: 480,
    y: 10,
    width: 140,
    height: 100,
    booked: true,
    bookedBy: { name: "XYZ Tech", phone: "9876543211", email: "xyz@tech.com" },
  },

  { id: "23", size: "4x3", x: 640, y: 10, width: 40, height: 60, booked: false },
  { id: "22", size: "3x3", x: 640, y: 80, width: 30, height: 50, booked: false },
  { id: "21", size: "3x3", x: 640, y: 140, width: 30, height: 50, booked: false },
  { id: "20", size: "3x3", x: 640, y: 200, width: 30, height: 50, booked: false },
  { id: "18", size: "3x3", x: 640, y: 260, width: 30, height: 50, booked: false },
  { id: "16", size: "3x3", x: 640, y: 320, width: 30, height: 50, booked: false },
  { id: "14", size: "4x3", x: 640, y: 380, width: 40, height: 50, booked: false },
  { id: "12", size: "3x3", x: 640, y: 440, width: 30, height: 50, booked: false },
  { id: "10", size: "3x3", x: 640, y: 500, width: 30, height: 50, booked: false },
  { id: "08", size: "3x3", x: 640, y: 560, width: 30, height: 50, booked: false },

  { id: "11", size: "3x3", x: 580, y: 440, width: 30, height: 50, booked: false },
];

function detectExhibitionId(): string | null {
  if (typeof window === "undefined") return null;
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

const localUserKey = "user";
function getStoredUser() {
  try {
    const raw = localStorage.getItem(localUserKey);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

function stallsStorageKey(exhId: string) {
  return `stalls_${exhId}`;
}






function selectedStallsKey(exhId: string, userEmail?: string) {
  const userId = userEmail ? userEmail.toLowerCase() : "anon";
  return `selectedStalls_${exhId}_${userId}`; 
}
function contactFormKey(exhId: string, userEmail?: string) {
  const userId = userEmail ? userEmail.toLowerCase() : "anon";
  return `contactForm_${exhId}_${userId}`;
}

function AuthModal({ isOpen, onClose, onSuccess }: any) {
  const [isLogin, setIsLogin] = React.useState(true);
  const [showPassword, setShowPassword] = React.useState(false);
  const [isForgotPassword, setIsForgotPassword] = React.useState(false); // 👈
  const [form, setForm] = React.useState({ name: "", email: "", phone: "", password: "" });
  const [loading, setLoading] = React.useState(false);

  if (!isOpen) return null;

  const onlyDigitsAndLimit = (raw: string, max = 10) => raw.replace(/\D/g, "").slice(0, max);

  const handleSubmit = (e: any) => {
  e.preventDefault();

  // ✅ forgot password mode
  if (isForgotPassword) {
    if (!form.email.trim()) return alert("Please provide your email to reset password.");

    setLoading(true);
    setTimeout(() => {
      try {
        // 👉 you can replace this with actual API call
        alert(`Password reset link sent to ${form.email}`);
      } catch (err) {
        alert("Failed to send reset email. Please try again.");
      } finally {
        setLoading(false);
      }
    }, 700);

    return; // stop here, don’t run login/signup code
  }

  // ✅ signup validations
  if (!form.email.trim()) return alert("Please provide an email.");
  if (!isLogin && !form.name.trim()) return alert("Please provide your name.");
  if (!isLogin) {
    const pd = onlyDigitsAndLimit(form.phone || "");
    if (pd.length !== 10) return alert("Phone must be 10 digits.");
  }

  setLoading(true);
  setTimeout(() => {
    const user = {
      name: form.name || form.email.split("@")[0],
      email: form.email,
      phone: onlyDigitsAndLimit(form.phone || ""),
    };
    try {
      localStorage.setItem(localUserKey, JSON.stringify(user));
    } catch (e) {}
    setLoading(false);
    onSuccess && onSuccess();
  }, 700);
};


  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-black">{isLogin ? "Sign In" : "Create Account"}</h3>
          <button onClick={onClose} className="text-gray-500">
            <X />
          </button>
        </div>

  <form onSubmit={handleSubmit} className="space-y-3 text-black">
  {/* Forgot Password */}
  {isForgotPassword ? (
    <>
      <div>
        <label className="block text-xs text-gray-700 mb-1">Email</label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full pl-10 pr-3 py-2 border rounded"
            placeholder="you@example.com"
            type="email"
            required
          />
        </div>
      </div>

      <div className="flex items-center justify-between mt-2">
        <button
          type="button"
          onClick={() => setIsForgotPassword(false)}
          className="text-blue-600 text-xs"
        >
          Back to Sign In
        </button>
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {loading ? "Please wait..." : "Reset Password"}
        </button>
      </div>
    </>
  ) : (
    <>
      {/* Signup extra fields */}
      {!isLogin && (
        <div>
          <label className="block text-xs text-gray-700 mb-1">Full name</label>
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-3 py-2 border rounded"
            placeholder="Your full name"
          />
        </div>
      )}

      {/* Email */}
      <div>
        <label className="block text-xs text-gray-700 mb-1">Email</label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full pl-10 pr-3 py-2 border rounded"
            placeholder="you@example.com"
            type="email"
          />
        </div>
      </div>

      {/* Mobile for signup */}
      {!isLogin && (
        <div>
          <label className="block text-xs text-gray-700 mb-1">Mobile number</label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              value={form.phone}
              onChange={(e) =>
                setForm({
                  ...form,
                  phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                })
              }
              className="w-full pl-10 pr-3 py-2 border rounded"
              placeholder="10-digit mobile"
              inputMode="numeric"
            />
          </div>
        </div>
      )}

      {/* Password */}
      <div>
        <label className="block text-xs text-gray-700 mb-1">Password</label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full pl-10 pr-10 py-2 border rounded"
            placeholder="Password"
            type={showPassword ? "text" : "password"}
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center justify-between mt-2">
        <div className="text-xs text-gray-600 space-x-3">
          <button
            type="button"
            onClick={() => setIsLogin((s) => !s)}
            className="text-blue-600"
          >
            {isLogin ? "Create an account" : "Have an account? Sign in"}
          </button>
          {isLogin && (
            <button
              type="button"
              onClick={() => setIsForgotPassword(true)}
              className="text-blue-600"
            >
              Forgot Password?
            </button>
          )}
        </div>
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {loading ? "Please wait..." : isLogin ? "Sign In" : "Register"}
        </button>
      </div>
    </>
  )}
</form>

      </div>
    </div>
  );
}

export default function Page() {
  // We'll keep exhibition in state and detect id on client
  const [exhibition, setExhibition] = React.useState<Exhibition>(fallbackExhibition);

  // keys/state that depend on exhibition id (initially fallback id)
  const stallsKey = React.useMemo(() => stallsStorageKey(fallbackExhibition.id), []);
  const [user, setUser] = React.useState<any>(() => (typeof window !== "undefined" ? getStoredUser() : null));
  const userEmail = (user && user.email) ? String(user.email).toLowerCase() : undefined;
  const selKey = React.useMemo(() => selectedStallsKey(fallbackExhibition.id, userEmail), [userEmail]);
  const contactKey = React.useMemo(() => contactFormKey(fallbackExhibition.id, userEmail), [userEmail]);

  const [isAuthenticated, setIsAuthenticated] = React.useState<boolean>(() => !!(typeof window !== "undefined" && getStoredUser()));
  const [showAuthModal, setShowAuthModal] = React.useState(false);
  const [showStallModal, setShowStallModal] = React.useState(false);
  const [showBookedStallPopup, setShowBookedStallPopup] = React.useState(false);
  const [showBookingModal, setShowBookingModal] = React.useState(false);

  const [selectedBooking, setSelectedBooking] = React.useState<any>(null);
  const [selectedPassStall, setSelectedPassStall] = React.useState<any>(null);

  const [showPassPopup, setShowPassPopup] = React.useState(false);
  const [passData, setPassData] = React.useState({ name: "", stalls: "", qty: 1, from: "", to: "" });

  const [selectedStall, setSelectedStall] = React.useState<any>(null);
  const [bookedPopupMode, setBookedPopupMode] = React.useState<"view" | "full">("full");

  const [selectedStalls, setSelectedStalls] = React.useState<any[]>(() => {
    try {
      if (typeof window !== "undefined") {
        const raw = localStorage.getItem(selKey);
        if (raw) return JSON.parse(raw);
      }
    } catch (e) {}
    return [];
  });

  const [isSelecting, setIsSelecting] = React.useState(false);
  const [selectionRect, setSelectionRect] = React.useState({ x: 0, y: 0, width: 0, height: 0 });
  const [selectionStart, setSelectionStart] = React.useState({ x: 0, y: 0 });

  const [contactForm, setContactForm] = React.useState(() => {
    try {
      if (typeof window !== "undefined") {
        const raw = localStorage.getItem(contactKey);
        if (raw) return JSON.parse(raw);
      }
    } catch (e) {}
    return { businessName: "", yourName: "", email: user?.email || "", phone: user?.phone || "", message: "" };
  });

  const [stalls, setStalls] = React.useState<any[]>(() => {
    try {
      if (typeof window !== "undefined") {
        const raw = localStorage.getItem(stallsKey);
        if (raw) return JSON.parse(raw);
      }
    } catch (e) {}
    return stallLayout.map((s) => ({ ...s }));
  });

  React.useEffect(() => {
    try {
      localStorage.setItem(stallsKey, JSON.stringify(stalls));
    } catch (e) {}
  }, [stalls, stallsKey]);

  React.useEffect(() => {
    try {
      localStorage.setItem(selKey, JSON.stringify(selectedStalls));
    } catch (e) {}
  }, [selectedStalls, selKey]);

  React.useEffect(() => {
    try {
      localStorage.setItem(contactKey, JSON.stringify(contactForm));
    } catch (e) {}
  }, [contactForm, contactKey]);

  const [eventType, setEventType] = React.useState<string>("Public");
  const [category, setCategory] = React.useState<string>("Designer Stall");
  const [bookingImages, setBookingImages] = React.useState<string[]>([]);

  const todayStr = new Date().toISOString().slice(0, 10);
  const tomorrowStr = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const [bookingFrom, setBookingFrom] = React.useState<string>(todayStr);
  const [bookingTo, setBookingTo] = React.useState<string>(tomorrowStr);

  const [showPaymentModal, setShowPaymentModal] = React.useState(false);

  // Run detection of exhibition id on client and update the state if needed.
  React.useEffect(() => {
    const id = detectExhibitionId();
    if (id) {
      // If you had multiple exhibitions to pick from you'd look them up here.
      // For now we simply set id into the exhibition object (keeps fallback content)
      setExhibition((prev) => ({ ...prev, id }));
    } else {
      setExhibition(fallbackExhibition);
    }
    // reload user & user-scoped keys if user in localStorage changed
    const u = getStoredUser();
    setUser(u);
    setIsAuthenticated(!!u);
  }, []);

  const handleImageFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const arr = Array.from(files);
    const readers = arr.map(
      (f) =>
        new Promise<string>((res) => {
          const r = new FileReader();
          r.onload = () => res(String(r.result));
          r.readAsDataURL(f);
        })
    );
    Promise.all(readers).then((urls) => {
      setBookingImages((prev) => [...prev, ...urls.slice(0, 6 - prev.length)]);
    });
  };

  const handleBookStallClick = () => {
    const u = getStoredUser();
    if (!u) {
      setShowAuthModal(true);
      return;
    }
    setIsAuthenticated(true);
    setUser(u);

    try {
      const rawContact = localStorage.getItem(contactFormKey(exhibition.id, u.email));
      if (rawContact) {
        setContactForm(JSON.parse(rawContact));
      } else {
        setContactForm((prev) => ({
  ...prev,
  email: u.email || "",
  phone: u.phone || "",
}));
      }
    } catch (err) {}

    if (selectedStalls.filter((s) => !s.booked).length > 0) {
      setShowBookingModal(true);
      return;
    }
    setShowStallModal(true);
  };

  React.useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === localUserKey) {
        const u = getStoredUser();
        setUser(u);
        setIsAuthenticated(!!u);
      }
      if (e.key === stallsKey) {
        try {
          const raw = localStorage.getItem(stallsKey);
          if (raw) setStalls(JSON.parse(raw));
        } catch (err) {}
      }
      if (e.key === selKey) {
        try {
          const raw = localStorage.getItem(selKey);
          if (raw) setSelectedStalls(JSON.parse(raw));
        } catch (err) {}
      }
      if (e.key === contactKey) {
        try {
          const raw = localStorage.getItem(contactKey);
          if (raw) setContactForm(JSON.parse(raw));
        } catch (err) {}
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [stallsKey, selKey, contactKey]);

  const handleAuthSuccess = () => {
    const u = getStoredUser();
    setUser(u);
    setIsAuthenticated(!!u);
    setShowAuthModal(false);

    try {
      const userEmailNow = u?.email ? String(u.email).toLowerCase() : undefined;
      const newSelKey = selectedStallsKey(exhibition.id, userEmailNow);
      const rawSel = localStorage.getItem(newSelKey);
      if (rawSel) setSelectedStalls(JSON.parse(rawSel));
      else setSelectedStalls([]);

      const newContactKey = contactFormKey(exhibition.id, userEmailNow);
      const rawContact = localStorage.getItem(newContactKey);
      if (rawContact) setContactForm(JSON.parse(rawContact));
      else setContactForm({ businessName: "", yourName: u?.name || "", email: u?.email || "", phone: u?.phone || "", message: "" });
    } catch (err) {
      setSelectedStalls([]);
      setContactForm({ businessName: "", yourName: "", email: "", phone: "", message: "" });
    }

    if (selectedStalls.filter((s) => !s.booked).length > 0) {
      setShowBookingModal(true);
      return;
    }
    setShowStallModal(true);
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem(localUserKey);
    } catch (e) {}
    setUser(null);
    setIsAuthenticated(false);
    setShowAuthModal(false);
    setShowStallModal(false);
    setShowBookingModal(false);
    setShowBookedStallPopup(false);

    try {
      const anonSelKey = selectedStallsKey(exhibition.id, undefined);
      const rawSel = localStorage.getItem(anonSelKey);
      setSelectedStalls(rawSel ? JSON.parse(rawSel) : []);
      const anonContactKey = contactFormKey(exhibition.id, undefined);
      const rawContact = localStorage.getItem(anonContactKey);
      setContactForm(rawContact ? JSON.parse(rawContact) : { businessName: "", yourName: "", email: "", phone: "", message: "" });
    } catch (err) {
      setSelectedStalls([]);
      setContactForm({ businessName: "", yourName: "", email: "", phone: "", message: "" });
    }
  };

  const handleStallClick = (stall: any) => {
    if (stall.booked) {
      setSelectedStall(stall);
      setBookedPopupMode("full");
      setShowBookedStallPopup(true);
    } else {
      const already = selectedStalls.find((s) => s.id === stall.id);
      if (already) {
        const next = selectedStalls.filter((s) => s.id !== stall.id);
        setSelectedStalls(next);
      } else {
        const next = [...selectedStalls.filter((s) => !s.booked), stall];
        setSelectedStalls(next);
      }
    }
  };

  const handleMouseDown = (e: any) => {
    if (!e.target.closest?.(".stall-item")) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setSelectionStart({ x, y });
      setSelectionRect({ x, y, width: 0, height: 0 });
      setIsSelecting(true);
    }
  };

  const handleMouseMove = (e: any) => {
    if (isSelecting) {
      const rect = e.currentTarget.getBoundingClientRect();
      const currentX = e.clientX - rect.left;
      const currentY = e.clientY - rect.top;

      const newRect = {
        x: Math.min(selectionStart.x, currentX),
        y: Math.min(selectionStart.y, currentY),
        width: Math.abs(currentX - selectionStart.x),
        height: Math.abs(currentY - selectionStart.y),
      };
      setSelectionRect(newRect);

      const stallsInSelection = stalls.filter((stall) => {
        const stallRight = stall.x + stall.width;
        const stallBottom = stall.y + stall.height;
        const selectionRight = newRect.x + newRect.width;
        const selectionBottom = newRect.y + newRect.height;
        return stall.x < selectionRight && stallRight > newRect.x && stall.y < selectionBottom && stallBottom > newRect.y;
      });

      setSelectedStalls(stallsInSelection);
    }
  };

  const handleMouseUp = () => {
    setIsSelecting(false);
    setSelectionRect({ x: 0, y: 0, width: 0, height: 0 });
    const bookedStalls = selectedStalls.filter((stall) => stall.booked);
    if (bookedStalls.length > 0) {
      setSelectedStall(bookedStalls[0]);
      setBookedPopupMode("full");
      setShowBookedStallPopup(true);
    }
  };

  const handleBookSelectedStalls = () => {
    const availableStalls = selectedStalls.filter((stall) => !stall.booked);
    if (availableStalls.length === 0) {
      alert("No available stalls selected");
      return;
    }
    setBookingImages([]);
    setShowBookingModal(true);
    setShowStallModal(false);
  };

  const openPaymentPopup = () => {
    if (!contactForm.yourName?.trim()) {
      alert("Please enter your name.");
      return;
    }
    if (!contactForm.phone?.trim()) {
      alert("Please enter your phone.");
      return;
    }
    if (!contactForm.email?.trim()) {
      alert("Please enter your email.");
      return;
    }

    const phoneDigits = (contactForm.phone || "").replace(/\D/g, "");
    if (!/^\d{10}$/.test(phoneDigits)) {
      alert("Phone must be exactly 10 digits.");
      return;
    }

    if (!bookingFrom || !bookingTo) {
      alert("Please select From and To dates.");
      return;
    }
    if (bookingFrom > bookingTo) {
      alert("From date cannot be after To date.");
      return;
    }

    const toBook = selectedStalls.filter((s) => !s.booked);
    if (toBook.length === 0) {
      alert("No available stalls selected");
      return;
    }

    setShowPaymentModal(true);
    setShowBookingModal(false);
  };

  const finalizeBooking = ({ paid = true }: { paid?: boolean } = {}) => {
    const phoneDigits = (contactForm.phone || "").replace(/\D/g, "");

    const toBook = selectedStalls.filter((s) => !s.booked);
    if (toBook.length === 0) {
      alert("No available stalls selected");
      setShowPaymentModal(false);
      return;
    }

    setStalls((prev) =>
      prev.map((s) => {
        const isSelected = toBook.find((t) => t.id === s.id);
        if (isSelected) {
          return {
            ...s,
            booked: true,
            bookedBy: { name: contactForm.yourName || "You", phone: phoneDigits, email: contactForm.email },
            bookingMeta: {
              eventType,
              category,
              bookedDate: new Date().toISOString().slice(0, 10),
              company: contactForm.businessName || "",
              images: bookingImages || [],
              cost: s.bookingMeta?.cost ?? 500,
              dimensions: s.size,
              place: `Hall A — position (${s.x}, ${s.y})`,
              message: contactForm.message || "",
              from: bookingFrom,
              to: bookingTo,
              paid: !!paid,
            },
          };
        }
        return s;
      })
    );

    const bookedIds = toBook.map((s) => `#${s.id}`).join(", ");
    alert(
      `Booking Confirmed\nName: ${contactForm.yourName}\nEmail: ${contactForm.email}\nPhone: ${phoneDigits}\nEvent: ${eventType}\nCategory: ${category}\nStalls: ${bookedIds}\nFrom: ${bookingFrom}\nTo: ${bookingTo}\nStatus: ${paid ? "Paid & Confirmed" : "Confirmed (unpaid)"}`
    );

    setSelectedStalls([]);
    setShowPaymentModal(false);
    setShowBookingModal(false);
    setContactForm({ businessName: "", yourName: contactForm.yourName || "", email: contactForm.email || "", phone: contactForm.phone || "", message: "" });
    setBookingImages([]);
    setBookingFrom(todayStr);
    setBookingTo(tomorrowStr);
  };

  const confirmBooking = () => {
    openPaymentPopup();
  };

  const resetContactForm = () => {
    setContactForm({ businessName: "", yourName: user?.name || "", email: user?.email || "", phone: user?.phone || "", message: "" });
    setBookingImages([]);
    setEventType("Public");
    setCategory("Designer Stall");
    setBookingFrom(todayStr);
    setBookingTo(tomorrowStr);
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
    } catch (err) {
      if (typeof window !== "undefined") window.location.href = "/";
    }
  };

  const anyAvailable = stalls.some((s) => !s.booked);

  const openStallModalForSelection = () => {
    setShowStallModal(true);
  };

  const selectedSummary = selectedStalls.map((sel) => stalls.find((s) => s.id === sel.id) || sel).filter(Boolean);

  React.useEffect(() => {
    setSelectedStalls((prev) => prev.map((p) => stalls.find((s) => s.id === p.id) || p));
  }, [stalls]);

  const currentBookingEmail = user?.email || contactForm.email || "";
  const myBookedStalls = stalls.filter((s) => s.booked && s.bookedBy?.email === currentBookingEmail);

  const addImageToSelectedBooking = (dataUrl: string) => {
    setSelectedBooking((prev: any) => {
      const meta = { ...(prev.bookingMeta || {}) };
      meta.images = (meta.images || []).concat(dataUrl).slice(0, 6);
      return { ...prev, bookingMeta: meta };
    });
  };

  const handleEditImageFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const arr = Array.from(files);
    const readers = arr.map(
      (f) =>
        new Promise<string>((res) => {
          const r = new FileReader();
          r.onload = () => res(String(r.result));
          r.readAsDataURL(f);
        })
    );
    Promise.all(readers).then((urls) => {
      urls.forEach((url) => addImageToSelectedBooking(url));
    });
  };

  const saveEdit = () => {
    if (!selectedBooking) return;

    const name = selectedBooking.bookedBy?.name || "";
    const email = selectedBooking.bookedBy?.email || "";
    const phoneRaw = selectedBooking.bookedBy?.phone || "";
    const phoneDigits = String(phoneRaw).replace(/\D/g, "").slice(0, 10);

    if (!name.trim()) {
      alert("Please provide a name.");
      return;
    }
    if (!email.trim()) {
      alert("Please provide an email.");
      return;
    }
    if (!/^\d{10}$/.test(phoneDigits)) {
      alert("Phone must be exactly 10 digits.");
      return;
    }

    const from = selectedBooking.bookingMeta?.from;
    const to = selectedBooking.bookingMeta?.to;
    if (from && to && from > to) {
      alert("From date cannot be after To date.");
      return;
    }

    const next = stalls.map((s) => {
      if (s.id === selectedBooking.id) {
        const sb = {
          ...selectedBooking,
          bookedBy: { ...(selectedBooking.bookedBy || {}), phone: phoneDigits },
        };
        return { ...sb, booked: true };
      }
      return s;
    });
    try {
      localStorage.setItem(stallsKey, JSON.stringify(next));
    } catch (e) {}
    setStalls(next);
    setSelectedBooking(null);
    alert("Booking updated");
  };

  const openGetPass = (stall: any) => {
    const name = stall.bookedBy?.name || user?.name || "";
    setPassData({
      name,
      stalls: `#${stall.id}`,
      qty: 1,
      from: new Date().toISOString().slice(0, 10),
      to: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
    });
    setSelectedPassStall(stall);
    setShowPassPopup(true);
  };

  const confirmPass = () => {
    alert(`E-Pass Generated\nName: ${passData.name}\nStalls: ${passData.stalls}\nQty: ${passData.qty}\nFrom: ${passData.from}\nTo: ${passData.to}`);
    setShowPassPopup(false);
    setSelectedPassStall(null);
  };

  const paymentInfo = React.useMemo(() => {
    const toBook = selectedStalls.filter((s) => !s.booked);
    const perStall = (s: any) => s.bookingMeta?.cost ?? 500;
    const items = toBook.map((s) => ({ id: s.id, size: s.size, cost: perStall(s) }));
    const subtotal = items.reduce((acc, it) => acc + it.cost, 0);
    const tax = Math.round(subtotal * 0.18);
    const total = subtotal + tax;
    return { items, subtotal, tax, total };
  }, [selectedStalls]);

  return (
    <>
      <div className="min-h-screen bg-gray-50 pt-14">
        <div className="max-w-6xl mx-auto px-3 py-4">
          <button type="button" onClick={handleBack} className="flex items-center text-gray-600 hover:text-gray-900 mb-2 text-sm">
            <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white rounded-lg shadow overflow-hidden relative">
                <img src={exhibition.images?.[0] || "/api/placeholder/800/400"} alt={exhibition.name} className="w-full h-52 object-cover" />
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
                      <Star className="w-3.5 h-3.5 text-yellow-500 mr-0.5 fill-current" />
                      <span className="text-xs font-semibold text-yellow-700">{exhibition.rating ?? "-"}</span>
                    </div>
                    {exhibition.verified && <span className="block mt-0.5 text-[10px] bg-green-100 text-green-800 px-1.5 py-0.5 rounded-full">✓ Verified</span>}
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
                  <div className="grid grid-cols-1 gap-2">
                    {Array.isArray(exhibition.rules) && exhibition.rules.map((rule, i) => (
                      <div key={i} className="flex items-start text-gray-600 text-xs">
                        <div className="w-1 h-1 bg-blue-500 rounded-full mt-1 mr-2" />
                        <span>{rule}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-white rounded-lg shadow p-3 sticky top-16">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    {!isAuthenticated ? (
                      <button onClick={() => setShowAuthModal(true)} className="text-xs px-2 py-1 border rounded text-blue-600 bg-white hover:bg-blue-50">
                        Sign In
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 text-xs">
                        <div className="text-gray-700">Signed in as <span className="font-medium">{user?.name || user?.email}</span></div>
                        <button onClick={handleLogout} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs hover:bg-gray-200">Logout</button>
                      </div>
                    )}
                  </div>

                  {anyAvailable ? (
                    <button onClick={handleBookStallClick} className="w-full bg-gradient-to-r from-pink-500 to-pink-600 text-white py-1.5 rounded-md text-xs flex items-center justify-center">
                      <Ticket className="w-4 h-4 inline mr-1" /> Book Stall
                    </button>
                  ) : (
                    <div className="w-full text-center py-2 rounded-md bg-gray-100 text-xs text-gray-500">Stalls fully booked</div>
                  )}
                </div>

                <div className="mt-3">
                  <h4 className="text-xs font-semibold text-gray-700 mb-2">Quick Links</h4>
                  <div className="grid grid-cols-3 gap-2">
                    <button className="flex items-center justify-center bg-blue-50 text-blue-700 p-2 rounded-md hover:bg-blue-100">
                      <Star className="w-4 h-4" />
                    </button>
                    <button className="flex items-center justify-center bg-green-50 text-green-700 p-2 rounded-md hover:bg-green-100">
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button className="flex items-center justify-center bg-red-50 text-red-700 p-2 rounded-md hover:bg-red-100">
                      <svg className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 border-t pt-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-black">Your Booked Stalls</h3>
                      <div className="text-xs text-gray-500">Stalls you have booked for this exhibition.</div>
                    </div>
                    <div className="text-xs text-gray-600">{myBookedStalls.length} booked</div>
                  </div>

                  <div className="mt-3">
                    {myBookedStalls.length === 0 ? (
                      <div className="text-sm text-gray-600">You have no booked stalls yet. Book stalls to see them here.</div>
                    ) : (
                      <div className="space-y-2">
                        {myBookedStalls.map((s: any) => (
                          <div key={s.id} className="border rounded p-2 bg-gray-50">
                            <div className="flex items-start justify-between">
                              <div className="text-sm">
                                <div className="font-semibold text-black">Stall #{s.id} — {s.size}</div>
                                <div className="text-xs text-gray-600">Booked on: {s.bookingMeta?.bookedDate || "-"}</div>
                              </div>
                              <div className="text-xs text-right">
                                <div className="text-xs text-gray-700">By</div>
                                <div className="font-medium text-black">{s.bookedBy?.name}</div>
                              </div>
                            </div>

                            <div className="mt-2 text-xs text-gray-700 bg-white border rounded p-2">
                              <div><strong>Place:</strong> {s.bookingMeta?.place || `(${s.x}, ${s.y})`}</div>
                              <div><strong>Dimensions:</strong> {s.bookingMeta?.dimensions || s.size}</div>
                              <div><strong>Cost:</strong> ₹{s.bookingMeta?.cost ?? "-"}</div>
                              <div><strong>From:</strong> {s.bookingMeta?.from || "-"}</div>
                              <div><strong>To:</strong> {s.bookingMeta?.to || "-"}</div>
                            </div>

                            <div className="mt-2 flex gap-2">
                              <button
                                onClick={() => {
                                  setSelectedStall(s);
                                  setBookedPopupMode("view");
                                  setShowBookedStallPopup(true);
                                }}
                                className="px-2 py-1 rounded bg-blue-600 text-white text-xs"
                              >
                                View
                              </button>

                              {s.bookedBy?.email === user?.email && (
                                <button
                                  onClick={() => {
                                    setSelectedBooking(s);
                                  }}
                                  className="px-2 py-1 rounded bg-green-600 text-white text-xs"
                                >
                                  Edit
                                </button>
                              )}

                              <button onClick={() => openGetPass(s)} className="px-2 py-1 rounded bg-blue-100 text-xs text-black">Get E-Pass</button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} onSuccess={handleAuthSuccess} />

      {showStallModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => { setShowStallModal(false); }} />
          <div className="relative z-10 max-w-7xl w-full bg-white rounded-lg overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-semibold ">Stall Layout — {exhibition.name}</h3>
                <div className="text-xs text-gray-500">Click stalls or drag to select multiple stalls</div>
              </div>
              <button onClick={() => { setShowStallModal(false); }} className="px-3 py-1 rounded bg-gray-100 hover:bg-gray-200">Close</button>
            </div>

            <div className="w-full bg-gray-100 p-6 overflow-auto" style={{ height: "70vh" }}>
              <div
                className="relative bg-gray-50 border-2 border-gray-400 rounded-lg select-none"
                style={{ width: "700px", height: "720px", margin: "0 auto", cursor: "crosshair" }}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
              >
                <div className="absolute inset-0 opacity-20 pointer-events-none">
                  {Array.from({ length: 36 }).map((_, i) => (
                    <div key={`v-${i}`} className="absolute border-gray-300" style={{ left: `${(i % 6) * (700 / 6)}px`, top: "0", width: "1px", height: "100%", borderLeft: "1px solid currentColor" }} />
                  ))}
                  {Array.from({ length: 36 }).map((_, i) => (
                    <div key={`h-${i}`} className="absolute border-gray-300" style={{ top: `${i * 20}px`, left: "0", height: "1px", width: "100%", borderTop: "1px solid currentColor" }} />
                  ))}
                </div>

                {isSelecting && <div className="absolute border-2 border-blue-500 bg-blue-200/30 pointer-events-none" style={{ left: `${selectionRect.x}px`, top: `${selectionRect.y}px`, width: `${selectionRect.width}px`, height: `${selectionRect.height}px` }} />}

                {stalls.map((stall) => (
                  <div
                    key={stall.id}
                    className={`stall-item absolute border-2 cursor-pointer transition-all duration-200 flex flex-col items-center justify-center text-xs font-bold shadow-sm ${stall.booked ? "bg-red-100 border-red-400 text-red-800 hover:bg-red-200" : selectedStalls.find(s => s.id === stall.id) ? "bg-blue-100 border-blue-500 text-blue-800 ring-2 ring-blue-400" : "bg-green-100 border-green-400 text-green-800 hover:bg-green-200"}`}
                    style={{ left: `${stall.x}px`, top: `${stall.y}px`, width: `${stall.width}px`, height: `${stall.height}px` }}
                    onClick={(e) => { e.stopPropagation(); handleStallClick(stall); }}
                  >
                    <div className="text-center select-none pointer-events-none">
                      <div className="font-bold text-base leading-tight">{stall.id}</div>
                      <div className="text-[10px] opacity-80 mt-1">{stall.size}</div>
                    </div>
                    <div className={`absolute top-1 right-1 w-2 h-2 rounded-full ${stall.booked ? "bg-red-500" : selectedStalls.find(s => s.id === stall.id) ? "bg-blue-500" : "bg-green-500"}`} />
                  </div>
                ))}

                <div className="absolute top-4 left-4 bg-blue-600 text-white px-2 py-1 rounded text-xs font-bold pointer-events-none">ENTRANCE ↓</div>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-2 py-1 rounded text-xs font-bold pointer-events-none">↑ EXIT</div>

                <div className="absolute top-4 right-4 bg-white border-2 border-gray-400 rounded-lg p-3 text-xs shadow-lg pointer-events-none">
                  <div className="font-bold mb-2 text-gray-800">LEGEND</div>
                  <div className="flex items-center mb-2"><div className="w-4 h-4 bg-green-100 border border-green-400 mr-2 rounded" /><span className="text-gray-700">Available</span></div>
                  <div className="flex items-center mb-2"><div className="w-4 h-4 bg-red-100 border border-red-400 mr-2 rounded" /><span className="text-gray-700">Booked</span></div>
                  <div className="flex items-center"><div className="w-4 h-4 bg-blue-100 border border-blue-500 mr-2 rounded" /><span className="text-gray-700">Selected</span></div>
                </div>
              </div>
            </div>

            <div className="p-4 border-t flex items-center justify-between bg-gray-50">
              <div>
                {selectedStalls.length === 0 ? (
                  <div className="text-sm text-gray-600">Click stalls or drag to select multiple stalls for booking</div>
                ) : (
                  <div className="flex items-center gap-4">
                    <div><div className="text-xs text-gray-500 text-black">Selected Stalls</div><div className="text-sm font-semibold text-black">{selectedStalls.length} stall{selectedStalls.length > 1 ? "s" : ""}</div></div>
                    <div><div className="text-xs text-gray-500">Available</div><div className="text-sm text-green-600">{selectedStalls.filter(s => !s.booked).length}</div></div>
                    <div><div className="text-xs text-gray-500">Booked</div><div className="text-sm text-red-600">{selectedStalls.filter(s => s.booked).length}</div></div>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                {selectedStalls.length > 0 && (
                  <>
                    <button onClick={() => { setSelectedStalls([]); try { localStorage.removeItem(selKey); } catch (e) {} }} className="px-3 py-1 rounded bg-gray-200 text-gray-600 text-sm">Clear Selection</button>
                    <button onClick={handleBookSelectedStalls} disabled={selectedStalls.filter(s => !s.booked).length === 0} className={`px-4 py-2 rounded text-sm ${selectedStalls.filter(s => !s.booked).length > 0 ? "bg-pink-600 text-white hover:bg-pink-700" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}>Book Selected Stalls</button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {showBookedStallPopup && selectedStall && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => { setShowBookedStallPopup(false); setBookedPopupMode("full"); }} />
          <div className="relative z-10 bg-white rounded-xl shadow-2xl max-w-lg w-full">
            <div className="p-4">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Stall Details</h3>
                <button onClick={() => { setShowBookedStallPopup(false); setBookedPopupMode("full"); }} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
              </div>

              <div className="mb-4">
                <img src={exhibition.images?.[0] || "/api/placeholder/800/400"} />
             </div>

              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold text-gray-900">{exhibition.name}</h4>
                  <p className="text-sm text-gray-600">{exhibition.address?.street}, {exhibition.address?.area}, {exhibition.address?.city}</p>
                </div>

                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-red-800">Stall #{selectedStall.id}</span>
                    <span className="text-xs text-red-600">{selectedStall.size}</span>
                  </div>
                  <div className="text-sm text-red-700">This stall is already booked and not available.</div>
                </div>

                {selectedStall.bookingMeta && (
                  <div className="mt-2 text-xs text-gray-600">
                    <div><span className="font-medium">Event Type:</span> {selectedStall.bookingMeta.eventType}</div>
                    <div><span className="font-medium">Category:</span> {selectedStall.bookingMeta.category}</div>
                    <div><span className="font-medium">Booked On:</span> {selectedStall.bookingMeta.bookedDate}</div>
                    <div><span className="font-medium">From:</span> {selectedStall.bookingMeta.from || "-"}</div>
                    <div><span className="font-medium">To:</span> {selectedStall.bookingMeta.to || "-"}</div>
                    {selectedStall.bookingMeta.company && <div><span className="font-medium">Company:</span> {selectedStall.bookingMeta.company}</div>}
                  </div>
                )}

                {selectedStall.bookingMeta?.images && selectedStall.bookingMeta.images.length > 0 && (
                  <div className="mt-2 grid grid-cols-4 gap-2">
                    {selectedStall.bookingMeta.images.map((img: string, idx: number) => (
                      <div key={idx} className="w-full h-20 bg-gray-100 overflow-hidden rounded">
                        <img src={img} alt={`s-${selectedStall.id}-img-${idx}`} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}

                {selectedStall.bookedBy && (
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                    <h5 className="text-sm font-semibold text-gray-900 mb-2">Booked By</h5>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div><span className="font-medium">Name:</span> {selectedStall.bookedBy.name}</div>
                      {selectedStall.bookedBy.phone && <div><span className="font-medium">Phone:</span> {selectedStall.bookedBy.phone}</div>}
                      {selectedStall.bookedBy.email && <div><span className="font-medium">Email:</span> {selectedStall.bookedBy.email}</div>}
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <button onClick={() => { setShowBookedStallPopup(false); setBookedPopupMode("full"); }} className="w-full bg-gray-600 text-white py-2 rounded-lg hover:bg-gray-700">Close</button>

                  {bookedPopupMode === "full" && selectedStall.bookedBy?.email === user?.email && (
                    <div className="flex gap-2 mt-2">
                      <button onClick={() => {
                        setContactForm({
                          businessName: selectedStall.bookingMeta?.company || "",
                          yourName: selectedStall.bookedBy?.name || "",
                          email: selectedStall.bookedBy?.email || "",
                          phone: selectedStall.bookedBy?.phone || "",
                          message: selectedStall.bookingMeta?.message || "",
                        });
                        setEventType(selectedStall.bookingMeta?.eventType || "Public");
                        setCategory(selectedStall.bookingMeta?.category || "Designer Stall");
                        setBookingImages(selectedStall.bookingMeta?.images || []);
                        setShowBookedStallPopup(false);
                        setSelectedBooking(selectedStall);
                        setBookedPopupMode("full");
                      }} className="flex-1 px-3 py-2 rounded bg-blue-600 text-white text-sm">Edit Booking</button>

                      <button onClick={() => openGetPass(selectedStall)} className="flex-1 px-3 py-2 rounded bg-green-50 text-green-700 border border-green-100 text-sm">Get E-Pass</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showBookingModal && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowBookingModal(false)} />
          <div className="relative z-10 bg-white rounded-xl shadow-2xl max-w-3xl w-full">
            <div className="p-4">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Book Selected Stalls</h3>
                <button onClick={() => setShowBookingModal(false)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-1">
                  <div className="rounded-md overflow-hidden bg-gray-100">
                    <img src={exhibition.images?.[0] || "/api/placeholder/800/400"} />

                  </div>
                  <div className="mt-3 text-sm text-gray-700">
                    <div className="font-medium">{exhibition.name}</div>
                    <div className="text-xs text-gray-500 mt-1">{exhibition.address?.street}, {exhibition.address?.area}, {exhibition.address?.city}</div>

                    <div className="mt-3 p-3 bg-blue-50 rounded">
                      <div className="text-xs font-semibold text-blue-800">Selected Stalls ({selectedStalls.filter(s => !s.booked).length})</div>
                      <div className="mt-1 space-y-1">
                        {selectedStalls.filter(s => !s.booked).map((stall) => (<div key={stall.id} className="text-xs text-blue-600">#{stall.id} - {stall.size}</div>))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Business / Company Name</label>
                      <input value={contactForm.businessName} onChange={(e) => setContactForm({ ...contactForm, businessName: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-md text-black" placeholder="Your business name (optional)" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Your Name <span className="text-red-500">*</span></label>
                        <input value={contactForm.yourName} onChange={(e) => setContactForm({ ...contactForm, yourName: e.target.value })} className="w-full px-3 py-2 border border-gray-300 text-black rounded-md" placeholder="Full name" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email <span className="text-red-500">*</span></label>
                        <input value={contactForm.email} onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })} className="w-full px-3 py-2 border border-gray-300 text-black rounded-md" placeholder="you@example.com" type="email" required />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone <span className="text-red-500">*</span></label>
                      <input
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })}
                        className="w-full px-3 py-2 border border-gray-300 text-black rounded-md"
                        placeholder="phone number"
                        type="tel"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Message / Requirements</label>
                      <textarea value={contactForm.message} onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-md text-black h-24" placeholder="Tell the organizer about your requirements (electricity, furniture, etc.)" />
                    </div>

                   <div>
  <label className="block text-sm font-medium text-black mb-1">Attach Photos (optional)</label>
  <input
    type="file"
    accept="image/*"
    multiple
    onChange={(e) => handleImageFiles(e.target.files)}
    className="text-sm text-black file:bg-gray-200 file:text-black file:border file:border-gray-300 file:rounded-md file:px-3 file:py-1 file:cursor-pointer"
  />
  <p className="text-xs text-black mt-1">
    You can upload up to 6 images (JPEG/PNG). Thumbnails will be saved with your booking.
  </p>

  {bookingImages.length > 0 && (
    <div className="mt-2 grid grid-cols-6 gap-2">
      {bookingImages.map((src, i) => (
        <div
          key={i}
          className="w-full h-16 bg-gray-100 overflow-hidden text-black rounded relative"
        >
          <img
            src={src}
            alt={`img-${i}`}
            className="w-full h-full object-cover"
          />
          <button
            onClick={() =>
              setBookingImages((prev) => prev.filter((_, idx) => idx !== i))
            }
            type="button"
            className="absolute top-0 right-0 bg-black/30 px-1 text-white text-xs rounded-bl"
          >
            x
          </button>
        </div>
      ))}
    </div>
  )}
</div>


                    <div>
                      <h4 className="block text-sm font-medium text-gray-700 mb-1">Category Details</h4>

                      <div className="grid grid-cols-2 gap-2">
                        <select value={category} onChange={(e) => setCategory(e.target.value)} className="px-3 py-2 border rounded-md  text-black text-sm">
                          <option>Designer Stall</option>
                          <option>Music</option>
                          <option>Food Court</option>
                          <option>Tech Demo</option>
                          <option>Artisan</option>
                        </select>
                      </div>
                      <p className="text-xs text-gray-500 mt-2 text-black">Specify event type & category for the booking.</p>
                    </div>

                    <div>
                      <h4 className="block text-sm font-medium text-gray-700 mb-1">Booking Dates</h4>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-xs text-gray-700 mb-1">From</label>
                          <input type="date" value={bookingFrom} onChange={(e) => setBookingFrom(e.target.value)} className="w-full px-3 py-2 border text-black rounded-md" />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-700 mb-1">To</label>
                          <input type="date" value={bookingTo} onChange={(e) => setBookingTo(e.target.value)} className="w-full px-3 py-2 border text-black rounded-md" />
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">Select from and to dates for your booking.</p>
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button onClick={() => setShowBookingModal(false)} className="px-4 py-2 rounded bg-gray-100 hover:bg-gray-200 text-black">Cancel</button>
                      <button onClick={confirmBooking} className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">Pay & Confirm</button>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {showPaymentModal && (
        <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => { setShowPaymentModal(false); setShowBookingModal(true); }} />
          <div className="relative z-10 max-w-2xl w-full bg-white rounded-xl shadow-2xl overflow-hidden">
            <div className="p-4 border-b flex items-center justify-between">
              <h3 className="text-lg font-semibold text-black">Pay & Confirm</h3>
              <button onClick={() => { setShowPaymentModal(false); setShowBookingModal(true); }} className="text-gray-400 hover:text-gray-600"><X /></button>
            </div>

            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="text-sm font-semibold mb-2 text-black">Stall Details</h4>
                <div className="space-y-2 text-sm">
                  {paymentInfo.items.map((it: any) => (
                    <div key={it.id} className="flex items-center justify-between bg-gray-50 p-2 border rounded">
                      <div>
                        <div className="font-medium text-black">Stall #{it.id}</div>
                        <div className="text-xs text-gray-600 text-black">{it.size}</div>
                      </div>
                      <div className="font-semibold text-black">₹{it.cost}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-3 text-sm">
                  <div className="flex justify-between text-black "><div>Subtotal</div><div>₹{paymentInfo.subtotal}</div></div>
                  <div className="flex justify-between text-black"><div>Tax (18%)</div><div>₹{paymentInfo.tax}</div></div>
                  <div className="flex justify-between font-semibold mt-2 text-black"><div>Total</div><div>₹{paymentInfo.total}</div></div>
                </div>

                <div className="mt-4 text-xs text-gray-600 text-black">
                  <div><strong>Name:</strong> {contactForm.yourName}</div>
                  <div><strong>Email:</strong> {contactForm.email}</div>
                  <div><strong>Phone:</strong> {contactForm.phone}</div>
                  <div><strong>From:</strong> {bookingFrom}</div>
                  <div><strong>To:</strong> {bookingTo}</div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold mb-2 text-black">Payment</h4>

                <div className="bg-gray-50 p-3 border rounded text-black">
                  <div className="text-sm mb-2">Simulated Payment Gateway</div>
                  <div className="space-y-2">
                    <input className="w-full px-3 py-2 border rounded text-black" placeholder="Card number (simulated)" />
                    <div className="grid grid-cols-2 gap-2">
                      <input className="w-full px-3 py-2 border text-black rounded" placeholder="MM/YY" />
                      <input className="w-full px-3 py-2 border rounded" placeholder="CVC" />
                    </div>
                    <input className="w-full px-3 py-2 border rounded" placeholder="Name on card" />
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button onClick={() => finalizeBooking({ paid: true })} className="flex-1 px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">Pay ₹{paymentInfo.total} & Confirm</button>
                </div>

                <div className="mt-3 text-xs text-gray-500">
                  <div>Note: This is a simulated payment flow. On real integration replace this with your payment gateway SDK/call.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedBooking && !showPassPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSelectedBooking(null)} />
          <div className="relative z-10 bg-white rounded-xl shadow-2xl max-w-3xl w-full">
            <div className="p-4">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Edit Booking — Stall #{selectedBooking.id}</h3>
                <button onClick={() => setSelectedBooking(null)} className="text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-1">
                  <div className="rounded-md overflow-hidden bg-gray-100">
                    <img src={exhibition.images?.[0] || "/api/placeholder/800/400"} alt={exhibition.name} className="w-full h-48 object-cover" />
                  </div>
                  <div className="mt-3 text-sm text-gray-700">
                    <div className="font-medium">{exhibition.name}</div>
                    <div className="text-xs text-gray-500 mt-1">{exhibition.address?.street}, {exhibition.address?.area}, {exhibition.address?.city}</div>

                    <div className="mt-3 p-3 bg-blue-50 rounded">
                      <div className="text-xs font-semibold text-blue-800">Selected Stall</div>
                      <div className="mt-1 space-y-1">
                        <div className="text-xs text-blue-600">#{selectedBooking.id} - {selectedBooking.size}</div>
                        <div className="text-xs text-gray-600">From: {selectedBooking.bookingMeta?.from || "-"}</div>
                        <div className="text-xs text-gray-600">To: {selectedBooking.bookingMeta?.to || "-"}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <div className="space-y-3 text-sm">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Business / Company Name</label>
                      <input
                        value={selectedBooking.bookingMeta?.company || ""}
                        onChange={(e) => setSelectedBooking({
                          ...selectedBooking,
                          bookingMeta: { ...(selectedBooking.bookingMeta || {}), company: e.target.value }
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-black "
                        placeholder="Your business name (optional)"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Your Name <span className="text-red-500">*</span></label>
                        <input
                          value={selectedBooking.bookedBy?.name || ""}
                          onChange={(e) => setSelectedBooking({
                            ...selectedBooking,
                            bookedBy: { ...(selectedBooking.bookedBy || {}), name: e.target.value }
                          })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md text-black "
                          placeholder="Full name"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email <span className="text-red-500">*</span></label>
                        <input
                          value={selectedBooking.bookedBy?.email || ""}
                          onChange={(e) => setSelectedBooking({
                            ...selectedBooking,
                            bookedBy: { ...(selectedBooking.bookedBy || {}), email: e.target.value }
                          })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md text-black"
                          placeholder="you@example.com"
                          type="email"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone <span className="text-red-500">*</span></label>
                      <input
                        value={selectedBooking.bookedBy?.phone || ""}
                        onChange={(e) => setSelectedBooking({
                          ...selectedBooking,
                          bookedBy: { ...(selectedBooking.bookedBy || {}), phone: e.target.value.replace(/\D/g, "").slice(0, 10) }
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-black"
                        placeholder="phone number"
                        type="tel"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Message / Requirements</label>
                      <textarea
                        value={selectedBooking.bookingMeta?.message || ""}
                        onChange={(e) => setSelectedBooking({
                          ...selectedBooking,
                          bookingMeta: { ...(selectedBooking.bookingMeta || {}), message: e.target.value }
                        })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md h-24 text-black"
                        placeholder="Any special requirements (electricity, furniture, etc.)"
                      />
                    </div>

                    
                   <div>
  <label className="block text-sm font-medium text-black mb-1">Attach Photos (optional)</label>
  <input
    type="file"
    accept="image/*"
    multiple
    onChange={(e) => handleImageFiles(e.target.files)}
    className="text-sm text-black file:bg-gray-200 file:text-black file:border file:border-gray-300 file:rounded-md file:px-3 file:py-1 file:cursor-pointer"
  />
  <p className="text-xs text-black mt-1">
    You can upload up to 6 images (JPEG/PNG). Thumbnails will be saved with your booking.
  </p>

  {bookingImages.length > 0 && (
    <div className="mt-2 grid grid-cols-6 gap-2">
      {bookingImages.map((src, i) => (
        <div
          key={i}
          className="w-full h-16 bg-gray-100 overflow-hidden text-black rounded relative"
        >
          <img
            src={src}
            alt={`img-${i}`}
            className="w-full h-full object-cover"
          />
          <button
            onClick={() =>
              setBookingImages((prev) => prev.filter((_, idx) => idx !== i))
            }
            type="button"
            className="absolute top-0 right-0 bg-black/30 px-1 text-white text-xs rounded-bl"
          >
            x
          </button>
        </div>
      ))}
    </div>
  )}
</div>


                    <div>
                      <h4 className="block text-sm font-medium text-gray-700 mb-1">Category Details</h4>
                      <div className="grid grid-cols-2 gap-2">
                        <select
                          value={selectedBooking.bookingMeta?.category || "Designer Stall"}
                          onChange={(e) => setSelectedBooking({
                            ...selectedBooking,
                            bookingMeta: { ...(selectedBooking.bookingMeta || {}), category: e.target.value }
                          })}
                          className="px-3 py-2 border rounded-md text-sm text-black"
                        >
                          <option>Designer Stall</option>
                          <option>Music</option>
                          <option>Food Court</option>
                          <option>Tech Demo</option>
                          <option>Artisan</option>
                        </select>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">Specify event type & category for the booking.</p>
                    </div>

                    <div>
                      <h4 className="block text-sm font-medium text-gray-700 mb-1">Booking Dates</h4>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-xs text-gray-700 mb-1">From</label>
                          <input
                            type="date"
                            value={selectedBooking.bookingMeta?.from || todayStr}
                            onChange={(e) => setSelectedBooking({
                              ...selectedBooking,
                              bookingMeta: { ...(selectedBooking.bookingMeta || {}), from: e.target.value }
                            })}
                            className="w-full px-3 py-2 border rounded-md text-black"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-700 mb-1">To</label>
                          <input
                            type="date"
                            value={selectedBooking.bookingMeta?.to || tomorrowStr}
                            onChange={(e) => setSelectedBooking({
                              ...selectedBooking,
                              bookingMeta: { ...(selectedBooking.bookingMeta || {}), to: e.target.value }
                            })}
                            className="w-full px-3 py-2 border rounded-md text-black"
                          />
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">Edit the booking From and To dates.</p>
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button onClick={() => setSelectedBooking(null)} className="px-4 py-2 rounded bg-gray-100 hover:bg-gray-200 text-black">Cancel</button>
                      <button onClick={saveEdit} className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">Save Changes</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Get E-Pass popup (uses selectedPassStall) */}
      {showPassPopup && selectedPassStall && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => { setShowPassPopup(false); setSelectedPassStall(null); }} />
          <div className="relative z-10 max-w-md w-full bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-black">Get E-Pass</h3>
              <button onClick={() => { setShowPassPopup(false); setSelectedPassStall(null); }} className="text-gray-500"><X /></button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-700 block mb-1 text-black">Name</label>
                <input value={passData.name} onChange={(e) => setPassData({ ...passData, name: e.target.value })} className="w-full px-3 py-2 border rounded text-black" />
              </div>

              <div>
                <label className="text-xs text-gray-700 block mb-1 text-black">Stall Name(s)</label>
                <input value={passData.stalls} onChange={(e) => setPassData({ ...passData, stalls: e.target.value })} className="w-full px-3 py-2 border rounded text-black" />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-xs text-gray-700 block mb-1">Quantity</label>
                  <input type="number" value={passData.qty} onChange={(e) => setPassData({ ...passData, qty: Number(e.target.value) || 1 })} className="w-full px-3 py-2 border rounded text-black" />
                </div>
                <div>
                  <label className="text-xs text-gray-700 block mb-1">From</label>
                  <input type="date" value={passData.from} onChange={(e) => setPassData({ ...passData, from: e.target.value })} className="w-full px-3 py-2 border rounded text-black" />
                </div>
                <div>
                  <label className="text-xs text-gray-700 block mb-1">To</label>
                  <input type="date" value={passData.to} onChange={(e) => setPassData({ ...passData, to: e.target.value })} className="w-full px-3 py-2 border rounded text-black" />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button onClick={() => { setShowPassPopup(false); setSelectedPassStall(null); }} className="px-4 py-2 rounded bg-gray-100 text-black">Cancel</button>
                <button onClick={confirmPass} className="px-4 py-2 rounded bg-green-600 text-white">Confirm & Generate</button>
              </div>
            </div>
          </div>
        </div>
      )}

    </>
  );
}
