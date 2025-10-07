"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { X, Mail, Lock, Eye, EyeOff, Upload } from "lucide-react";
import { useAuth } from "../../Context/Authcontext"; 
import LoadingSpinner from "./LoadSpinner";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

type RegisterPayload = {
  email: string;
  password: string;
  name?: string;
  phone?: string;
  exhibitionVenue?: string;
  description?: string;
  capacity?: string;
  images?: File[];
  documents?: File[];
  eventType?: "public" | "private";
  startingPrice?: string;
  facilities?: string[];
  stalls?: string;
};

export default function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const router = useRouter();
  const { login, register, loading, resetPassword } = useAuth();

  const [isLogin, setIsLogin] = useState(true);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState<RegisterPayload>({
    email: "",
    password: "",
    name: "",
    phone: "",
    exhibitionVenue: "",
    description: "",
    capacity: "",
    images: [],
    documents: [],
    eventType: "public",
    startingPrice: "",
    facilities: [],
    stalls: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");

  const facilityOptions = [
    "Stage & Audio",
    "Live Demo Zones",
    "Stalls & Booths",
    "Food Court",
    "Restrooms",
    "Security & Safety",
    "Shuttle Service",
    "On-Spot Registration",
  ];

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, field: "images" | "documents") => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    if (!files.length) return;
    setFormData((prev) => ({
      ...prev,
      [field]: [...(prev[field] ?? []), ...files],
    }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const redirectAfterAuth = () => {
    router.push("/organizer-dashboard");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setMessage("");

    try {
      if (isForgotPassword) {
        if (!formData.email) {
          setErrors({ email: "Please enter your email" });
          return;
        }
        await resetPassword(formData.email); 
        setMessage("Password reset email sent! Check your inbox.");
        return;
      }

      if (isLogin) {
        await login(formData.email, formData.password, "organizer");
        onSuccess?.();
        onClose();
        redirectAfterAuth();
      } else {
        await register({ ...formData, userType: "owner" } as any);
        onSuccess?.();
        onClose();
        redirectAfterAuth();
      }
    } catch {
      setErrors({ general: "Authentication failed. Please try again." });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-2">
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white rounded-t-xl p-3 border-b border-gray-200 z-10">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-semibold text-gray-900">
              {isForgotPassword
                ? "Reset Password"
                : isLogin
                ? "Welcome Back, Organizer!"
                : "Register Organizer Account"}
            </h1>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1 rounded">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Form */}
        <div className="p-4">
          <form onSubmit={handleSubmit} className="space-y-3 text-sm">
            {/* Forgot Password */}
            {isForgotPassword ? (
              <>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-3 py-2 border rounded-lg text-sm text-black"
                    required
                  />
                </div>
                {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
                {message && <p className="text-green-600 text-xs">{message}</p>}
              </>
            ) : (
              <>
                {/* Login Fields */}
                {/* Email + Password always show */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
  <div>
    <div className="relative">
      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
      <input
        type="email"
        name="email"
        placeholder="Email address"
        value={formData.email}
        onChange={handleInputChange}
        className="w-full pl-10 pr-3 py-2 border rounded-lg text-sm text-black"
        required
      />
    </div>
  </div>

  {/* ✅ Show password in both login & signup */}
  <div>
    <div className="relative">
      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
      <input
        type={showPassword ? "text" : "password"}
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleInputChange}
        className="w-full pl-10 pr-3 py-2 border rounded-lg text-sm text-black"
        required
      />
      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400"
      >
        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
      </button>
    </div>
  </div>
</div>

                {/* Signup Extra Fields */}
                {!isLogin && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                  <div>
                    <input
                      type="text"
                      name="name"
                      placeholder="Full name"
                      value={formData.name}
                      readOnly
                       className="w-full px-3 py-2 border rounded-lg text-sm bg-gray-100 cursor-not-allowed text-black"
                      required
                    />
                  </div>
                  </div>
                  <div>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone number"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border rounded-lg text-sm text-black placeholder-gray-500"
                      required
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                  </div>
                </div>

                {/* Add Exhibition-style fields */}
                 {/* Row 1: Address + Images */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Venue Address *</label>
                        <textarea
                          name="exhibitionVenue"
                          placeholder="Complete address of the venue"
                          value={formData.exhibitionVenue}
                          onChange={handleInputChange}
                          rows={2}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-black resize-none text-sm"
                          required
                        />
                        {errors.exhibitionVenue && <p className="text-red-500 text-xs mt-1">{errors.exhibitionVenue}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Event Images (Min 2) *</label>
                        <label className="flex flex-col items-center justify-center w-full h-20 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 text-sm">
                          <div className="flex flex-col items-center justify-center pt-2 pb-2">
                            <Upload className="w-5 h-5 mb-2 text-gray-500" />
                            <p className="text-xs text-gray-500"><span className="font-medium">Click to upload</span></p>
                          </div>
                          <input type="file" className="hidden" multiple accept="image/*" onChange={(e) => handleFileUpload(e, "images")} />
                        </label>
                        {(formData.images || []).length > 0 && <p className="text-xs text-gray-600 mt-1">{(formData.images || []).length} image(s) selected</p>}
                        {errors.images && <p className="text-red-500 text-xs mt-1">{errors.images}</p>}
                      </div>
                    </div>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Registration Documents (PDF) *</label>
                        <label className="flex flex-col items-center justify-center w-full h-20 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 text-sm">
                          <div className="flex flex-col items-center justify-center pt-2 pb-2">
                            <Upload className="w-5 h-5 mb-2 text-gray-500" />
                            <p className="text-xs text-gray-500"><span className="font-medium">Click to upload</span></p>
                          </div>
                          <input type="file" className="hidden" multiple accept=".pdf" onChange={(e) => handleFileUpload(e, "documents")} />
                        </label>
                        {(formData.documents || []).length > 0 && <p className="text-xs text-gray-600 mt-1">{(formData.documents || []).length} document(s) selected</p>}
                        {errors.documents && <p className="text-red-500 text-xs mt-1">{errors.documents}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Event Type *</label>
                        <div className="flex space-x-3 text-xs">
                          {(['public', 'private'] as ("public" | "private")[]).map((type) => (
                            <label key={type} className="flex items-center space-x-2">
                              <input type="radio" name="eventType" value={type} checked={formData.eventType === type} onChange={handleInputChange} className="text-purple-600 focus:ring-purple-500" />
                              <span className="text-gray-700 capitalize">{type}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Row 3: Starting Price + Facilities */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Starting Ticket Price (₹) *</label>
                        <input
                          type="number"
                          name="startingPrice"
                          placeholder="Starting price (e.g. 100)"
                          value={formData.startingPrice}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-black text-sm"
                          required
                        />
                        {errors.startingPrice && <p className="text-red-500 text-xs mt-1">{errors.startingPrice}</p>}
                      </div>
                     
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Event Description *</label>
                        <textarea
                          name="description"
                          placeholder="Describe your exhibition"
                          value={formData.description}
                          onChange={handleInputChange}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-sm text-black resize-none"
                          required
                        />
                        {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Total Number of Stalls *</label>
                        <input
                          type="number"
                          name="stalls"
                          placeholder="Total stalls"
                          value={formData.stalls}
                          onChange={handleInputChange}
                          min={1}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-black text-sm"
                          required
                        />
                        {errors.stalls && <p className="text-red-500 text-xs mt-1">{errors.stalls}</p>}
                    
                    </div>
                  
                     </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Event Amenities *</label>
                        <div className="grid grid-cols-2 md:grid-cols-2 gap-2 text-sm">
                          {facilityOptions.map((facility) => (
                            <label key={facility} className="flex items-center space-x-2 text-xs border rounded p-2 cursor-pointer">
                              <input
                                type="checkbox"
                                name="facilities"
                                data-facility={facility}
                                checked={(formData.facilities || []).includes(facility)}
                                onChange={handleInputChange}
                                className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                              />
                              <span className="text-gray-700">{facility}</span>
                            </label>
                          ))}
                        </div>
                        {errors.facilities && <p className="text-red-500 text-xs mt-1">{errors.facilities}</p>}
                      </div>
                      
                    </div>

                    {/* Row 4: Description + Total Stalls */}
                    
                {/* Copy/paste your textarea, file upload, radio, facilities, stalls, description here (same as React version) */}
              </>
            )}
              </>
            )}

            {/* Error */}
            {errors.general && <div className="text-red-500 text-xs text-center">{errors.general}</div>}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-purple-700"
            >
              {loading ? (
                <LoadingSpinner size="sm" />
              ) : isForgotPassword ? (
                "Reset Password"
              ) : isLogin ? (
                "Sign In"
              ) : (
                "Create Organizer Account"
              )}
            </button>
          </form>

          {/* Links */}
          <div className="text-center mt-3 text-xs">
            {isForgotPassword ? (
              <button onClick={() => setIsForgotPassword(false)} className="text-purple-600 font-medium">
                Back to Sign In
              </button>
            ) : isLogin ? (
              <>
                <button onClick={() => setIsForgotPassword(true)} className="text-purple-600 font-medium mr-2">
                  Forgot Password?
                </button>
                <p className="text-gray-600 mt-2">
                  Don&apos;t have an account?{" "}
                  <button onClick={() => setIsLogin(false)} className="font-medium text-purple-600">
                    Sign up
                  </button>
                </p>
              </>
            ) : (
              <p className="text-gray-600">
                Already registered?{" "}
                <button onClick={() => setIsLogin(true)} className="font-medium text-purple-600">
                  Sign in
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
