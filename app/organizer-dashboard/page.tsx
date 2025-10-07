// app/owner/dashboard/page.tsx
'use client';

import React, { useState } from 'react';
import {
  Plus, Eye, Edit, Trash2, Users, IndianRupee, Star,
  Building2, Upload, X, Phone, User, Bell, CheckCircle, XCircle,
  Clock, Mail
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { mockExhibitions as mockHostels } from '../components/data/mockExhibition'; // <- use your fixtures file (renamed to mockExhibitions)
import { useAuth } from '../Context/Authcontext'; // adjust if your auth context path differs

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from 'recharts';

// -----------------------------
// Types (kept inline to avoid missing imports)
// You can remove/replace with imports from your central types if preferred
// -----------------------------
type EventType = 'public' | 'private';

type TicketType = {
  occupancy: number;
  price: string;
};

type Exhibition = {
  id: string;
  name: string;
  description: string;
  images: string[];
  address: { area: string; city: string };
  rating: number | string;
  pricing: { single: number; double: number; triple: number; fourPlus: number };
  availability: { single: number; double: number; triple: number; fourPlus: number };
  amenities: string[];
  contactInfo: { phone: string; email: string };
  status?: 'upcoming' | 'ongoing' | 'completed' | string;
};

type NotificationItem = {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
  time: string;
  read: boolean;
};

// New: booked stall type
type BookedStall = {
  id: string;
  stallName: string;
  image: string;
  bookedBy: { name: string; email: string; phone: string };
  dimensions: { width: number; length: number };
  bookingDate: string;
  notes?: string;
};

// New: e-pass type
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

// -----------------------------
// Component
// -----------------------------
export default function OwnerDashboard(): JSX.Element {
  const { user } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'overview' | 'events' | 'notifications' | 'settings'>('overview');

  // UI modals / screens
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [showEventDetails, setShowEventDetails] = useState(false);
  const [showEventEdit, setShowEventEdit] = useState(false);
  const [showDeleteForm, setShowDeleteForm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Selected items
  const [selectedEventForView, setSelectedEventForView] = useState<Exhibition | null>(null);
  const [selectedEventForEdit, setSelectedEventForEdit] = useState<Exhibition | null>(null);
  const [selectedEventIdToDelete, setSelectedEventIdToDelete] = useState<string | null>(null);

  // Success message
  const [successMessage, setSuccessMessage] = useState<string>('');

  // Delete form data
  const [deleteFormData, setDeleteFormData] = useState<{ reason: string; documents: File[] }>({ reason: '', documents: [] });

  // Add exhibition form (compact fields)
  const [eventFormData, setEventFormData] = useState<any>({
    name: '',
    email: '',
    phone: '',
    venueAddress: '',
    description: '',
    stalls: '',
    images: [] as File[],
    documents: [] as File[],
    facilities: [] as string[],
    startingPrice: '',
    eventType: 'public'
  });

  // Edit form (for exhibitions)
  const [editFormData, setEditFormData] = useState<{
    description: string;
    phone: string;
    email: string;
    facilities: string[];
    ticketTypes: TicketType[];
  }>({
    description: '',
    phone: '',
    email: '',
    facilities: [],
    ticketTypes: [{ occupancy: 1, price: '' }]
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Mocked data (owner-specific slice) - using mockHostels fixtures as exhibitions
  // NOTE: if your fixture variable is mockHostels, we mapped mockExhibitions to that name above
  const ownerEvents: Exhibition[] = (mockHostels as any[]).slice(0, 6).map(ev => ({
    id: ev.id,
    name: ev.name,
    description: ev.description,
    images: ev.images || [],
    address: ev.address || { area: '', city: '' },
    rating: ev.rating || 0,
    pricing: ev.pricing || { single: 0, double: 0, triple: 0, fourPlus: 0 },
    availability: ev.availability || { single: 0, double: 0, triple: 0, fourPlus: 0 },
    amenities: ev.amenities || [],
    contactInfo: ev.contactInfo || { phone: '', email: '' },
    status: ev.status || 'upcoming'
  }));

  // Booked stalls mock
  const [bookedStalls, setBookedStalls] = useState<BookedStall[]>([
    {
      id: 'bs1',
      stallName: 'Stall A - Food Corner',
      image: '/11.jpeg',
      bookedBy: { name: 'Ravi Kumar', email: 'ravi@example.com', phone: '9876501234' },
      dimensions: { width: 3, length: 2 },
      bookingDate: '2025-09-01',
      notes: 'Needs power connection'
    },
    {
      id: 'bs2',
      stallName: 'Stall D - Tech Demo',
      image: '/22.jpeg',
      bookedBy: { name: 'Asha Singh', email: 'asha@example.com', phone: '9876512345' },
      dimensions: { width: 4, length: 3 },
      bookingDate: '2025-09-05',
      notes: 'Bring table and screen'
    },
    {
      id: 'bs3',
      stallName: 'Stall G - Artisan',
      image: '/33.jpeg',
      bookedBy: { name: 'Karan Patel', email: 'karan@example.com', phone: '9876523456' },
      dimensions: { width: 2, length: 2 },
      bookingDate: '2025-09-07',
      notes: 'Corner stall'
    }
  ]);

  // Booked E-Passes
  const initialEpasses: EPass[] = [
    {
      id: 'ep1',
      eventId: ownerEvents[0]?.id ?? 'ev1',
      holderName: 'Rahul Sharma',
      email: 'rahul.sharma@example.com',
      phone: '9876000001',
      passType: 'Single Pass',
      seatOrStall: 'Stall A',
      bookedDate: '2025-09-01',
      used: false,
      qrCode: 'QR-EP1'
    },
    {
      id: 'ep2',
      eventId: ownerEvents[0]?.id ?? 'ev1',
      holderName: 'Meera Iyer',
      email: 'meera.iyer@example.com',
      phone: '9876000002',
      passType: 'Couple Pass',
      seatOrStall: 'Stall D',
      bookedDate: '2025-09-02',
      used: true,
      qrCode: 'QR-EP2'
    },
    {
      id: 'ep3',
      eventId: ownerEvents[1]?.id ?? 'ev2',
      holderName: 'Sanjay Rao',
      email: 'sanjay.rao@example.com',
      phone: '9876000003',
      passType: 'Group (4+)',
      seatOrStall: 'Stall G',
      bookedDate: '2025-09-03',
      used: false,
      qrCode: 'QR-EP3'
    }
  ];
  const [bookedEpasses, setBookedEpasses] = useState<EPass[]>(initialEpasses);

  // Split events into ongoing/upcoming/completed
  const ongoingEvents = ownerEvents.filter(e => (e.status ?? '').toString().toLowerCase() === 'ongoing');
  const upcomingEvents = ownerEvents.filter(e => (e.status ?? '').toString().toLowerCase() === 'upcoming');
  const completedEvents = ownerEvents.filter(e => (e.status ?? '').toString().toLowerCase() === 'completed');

  // Stalls / occupancy calculations
  const rawTotalStalls = ownerEvents.reduce((sum: number, ev: Exhibition) =>
    sum + (ev.availability?.single || 0) + (ev.availability?.double || 0) + (ev.availability?.triple || 0) + (ev.availability?.fourPlus || 0),
    0
  );
  const decreasedTotalStalls = Math.max(0, Math.round(rawTotalStalls * 0.95));
  const occupancyRate = 75;
  const occupied = Math.round((decreasedTotalStalls * occupancyRate) / 100);
  const available = Math.max(0, decreasedTotalStalls - occupied);

  const stats = {
    totalEvents: ownerEvents.length,
    totalStalls: decreasedTotalStalls,
    occupancyRate,
    monthlyRevenue: 125000
  };

  // Notifications - local state
  const [ownerNotifications, setOwnerNotifications] = useState<NotificationItem[]>([
    { id: '1', title: 'Application Approved', message: 'Your exhibition "Green Valley Expo" has been approved and is now visible!', type: 'success', time: '2 hours ago', read: false },
    { id: '2', title: 'Application Under Review', message: 'Your new exhibition application "City Center Expo" is currently under review.', type: 'info', time: '1 day ago', read: false },
    { id: '3', title: 'Document Required', message: 'Additional registration documents needed for "Student Bazaar". Please upload the missing documents.', type: 'warning', time: '3 days ago', read: true },
    { id: '4', title: 'Application Rejected', message: 'Your application for "Old Expo" was rejected. Reason: Incomplete documentation. You can resubmit with proper documents.', type: 'error', time: '1 week ago', read: true }
  ]);

  const [selectedNotification, setSelectedNotification] = useState<NotificationItem | null>(null);

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'events', label: 'My Exhibitions' },
    { id: 'notifications', label: 'Notifications' },
    { id: 'settings', label: 'Settings' }
  ];

  // facility options
  const facilityOptions = ['Designer Stall', 'Music', 'Food Court','Runway Shows','Habdloom Pavilion','Craft Workshops','Jewellery'];

  const ticketOptions = [
    { key: 'starting', occupancy: 1, label: 'starting rate', icon: User }
  ];

  // Handlers (kept same as original)
  const handleViewEvent = (ev: Exhibition) => { setSelectedEventForView(ev); setShowEventDetails(true); };

  const handleEditEvent = (ev: Exhibition) => {
    setSelectedEventForEdit(ev);
    setEditFormData({
      description: ev.description ?? '',
      phone: ev.contactInfo?.phone ?? '',
      email: ev.contactInfo?.email ?? '',
      facilities: ev.amenities ?? [],
      ticketTypes: [
        { occupancy: 1, price: ev.pricing?.single?.toString() ?? '' }
      ]
    });
    setShowEventEdit(true);
  };

  const handleDeleteEvent = (eventId: string) => { setSelectedEventIdToDelete(eventId); setShowDeleteForm(true); };

  const pieData = [
    { name: 'Occupied', value: occupied },
    { name: 'Available', value: available }
  ];
  const COLORS = ['#7c3aed', '#10b981'];

  const resetContactForm = () => { /* noop here for reuse */ };
  const handleAuthSuccess = () => { /* noop for reuse */ };
  const confirmEpassRequest = () => { alert('E-pass request simulated'); };

  // Add / edit helpers (kept identical)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, field: 'images' | 'documents') => {
    const files = Array.from(e.target.files || []);
    setEventFormData((prev: any) => ({
      ...prev,
      [field]: [...(prev[field] || []), ...files]
    }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const target = e.target as HTMLInputElement | HTMLTextAreaElement;
    const name = target.name;
    const value = (target as HTMLInputElement).type === 'checkbox'
      ? (target as HTMLInputElement).checked
      : target.value;

    const facility = (target as any).dataset?.facility;
    if (name === 'facilities' && facility) {
      setEventFormData((prev: any) => ({
        ...prev,
        facilities: prev.facilities.includes(facility) ? prev.facilities.filter((f: string) => f !== facility) : [...prev.facilities, facility]
      }));
      return;
    }

    if (name === 'propertyType') {
      const val = (target as HTMLInputElement).value;
      const et: EventType = val === 'private' ? 'private' : 'public';
      setEventFormData((prev: any) => ({ ...prev, eventType: et }));
      return;
    }

    setEventFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const validateAddForm = (): boolean => {
    const errs: Record<string, string> = {};
    if (!eventFormData.name || eventFormData.name.trim() === '') errs.name = 'Name is required';
    if (!eventFormData.phone || eventFormData.phone.trim() === '') errs.phone = 'Phone is required';
    if (!eventFormData.venueAddress || eventFormData.venueAddress.trim() === '') errs.venueAddress = 'Venue address required';
    if (!eventFormData.images || eventFormData.images.length < 2) errs.images = 'Please upload at least 2 images';
    if (!eventFormData.documents || eventFormData.documents.length < 1) errs.documents = 'Please upload required documents';
    if (!eventFormData.startingPrice || Number(eventFormData.startingPrice) <= 0) errs.startingPrice = 'Starting price required';
    if (!eventFormData.description || eventFormData.description.trim() === '') errs.description = 'Description is required';
    if (!eventFormData.stalls || Number(eventFormData.stalls) <= 0) errs.stalls = 'Total number of stalls required';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleAddEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAddForm()) return;

    setShowSuccess(true);
    setSuccessMessage('Exhibition added successfully');
    setTimeout(() => {
      setShowSuccess(false);
      setShowAddEvent(false);
      setEventFormData({
        name: '',
        email: '',
        phone: '',
        venueAddress: '',
        description: '',
        stalls: '',
        images: [],
        documents: [],
        facilities: [],
        startingPrice: '',
        eventType: 'public'
      });
      setErrors({});
    }, 1200);
  };

  const handleEditInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target as any;
    setEditFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleEditFacility = (facility: string) => {
    setEditFormData(prev => ({
      ...prev,
      facilities: prev.facilities.includes(facility) ? prev.facilities.filter(f => f !== facility) : [...prev.facilities, facility]
    }));
  };

  const addEditTicketType = () => {
    setEditFormData(prev => ({ ...prev, ticketTypes: [...prev.ticketTypes, { occupancy: 1, price: '' }] }));
  };

  const removeEditTicketType = (index: number) => {
    setEditFormData(prev => ({ ...prev, ticketTypes: prev.ticketTypes.filter((_, i) => i !== index) }));
  };

  const updateEditTicketType = (index: number, field: 'occupancy' | 'price', value: any) => {
    setEditFormData(prev => ({
      ...prev,
      ticketTypes: prev.ticketTypes.map((t, i) => i === index ? { ...t, [field]: value } : t)
    }));
  };

  const handleEditSave = () => {
    if (!selectedEventForEdit) return;
    setShowEventEdit(false);
    setShowSuccess(true);
    setSuccessMessage('Exhibition updated successfully');
    setTimeout(() => {
      setShowSuccess(false);
    }, 1400);
  };

  // ---------- Render flows ----------
  if (showSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Success!</h2>
          <p className="text-gray-600 mb-6">{successMessage}</p>
        </div>
      </div>
    );
  }

  // VIEW details modal
  if (showEventDetails && selectedEventForView) {
    return (
      <>
        <div className="fixed inset-0 bg-white/60 z-40" onClick={() => { setShowEventDetails(false); setSelectedEventForView(null); }} />
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full mx-auto overflow-hidden text-black">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-3 flex items-center justify-between">
              <div>
                <h1 className="text-lg font-bold text-white">{selectedEventForView.name}</h1>
                <p className="text-purple-100 text-xs">{selectedEventForView.address.area}, {selectedEventForView.address.city}</p>
              </div>
              <div className="flex items-center space-x-2">
                <div className="bg-yellow-400 px-2 py-0.5 rounded-full flex items-center">
                  <Star className="w-4 h-4 text-yellow-800 mr-1 fill-current" />
                  <span className="text-yellow-800 font-medium text-sm">{selectedEventForView.rating}</span>
                </div>
                <button onClick={() => { setShowEventDetails(false); setSelectedEventForView(null); }} className="text-white p-2 rounded-md"><X className="w-4 h-4" /></button>
              </div>
            </div>

            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <img src={selectedEventForView.images[0]} alt={selectedEventForView.name} className="w-full h-40 object-cover rounded-lg" />
                <div className="bg-gray-50 rounded-lg p-3">
                  <h3 className="text-sm font-semibold mb-1">Description</h3>
                  <p className="text-xs text-gray-600">{selectedEventForView.description}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-gray-50 rounded-lg p-3">
                  <h3 className="text-sm font-semibold mb-2">Ticket Types & Pricing</h3>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between"><span>Starting Price</span><span className="font-medium">₹{(selectedEventForView.pricing && selectedEventForView.pricing.single) ?? '—'}</span></div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-3">
                  <h3 className="text-sm font-semibold mb-2">Amenities</h3>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {selectedEventForView.amenities.map((amenity: string, index: number) => (
                      <div key={index} className="flex items-center text-xs"><div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div><span>{amenity}</span></div>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-3">
                  <h3 className="text-sm font-semibold mb-2">Contact</h3>
                  <div className="text-xs space-y-1">
                    <div className="flex items-center"><Phone className="w-3 h-3 mr-2 text-gray-500" />{selectedEventForView.contactInfo.phone}</div>
                    <div className="flex items-center"><Mail className="w-3 h-3 mr-2 text-gray-500" />{selectedEventForView.contactInfo.email}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 p-3 border-t">
              <button onClick={() => { setShowEventDetails(false); setSelectedEventForView(null); }} className="bg-gray-200 text-gray-700 px-3 py-1 rounded-md text-sm">Close</button>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Add new exhibition screen
  if (showAddEvent) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 pt-16">
        <div className="max-w-3xl mx-auto px-4 py-8 text-black">
          <div className="bg-white/95 backdrop-blur rounded-2xl shadow-lg p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Add New Exhibition</h1>
              </div>
              <button onClick={() => setShowAddEvent(false)} className="p-1 hover:bg-gray-100 rounded-lg transition-colors"><X className="w-5 h-5" /></button>
            </div>

            <form onSubmit={handleAddEventSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <div className="relative">
                    <label className="block text-xs font-medium text-gray-700 mb-1">Name*</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Exhibition name"
                      value={eventFormData.name}
                      onChange={handleInputChange}
                      className="w-full pl-2 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
                      required
                    />
                  </div>
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>

                <div>
                  <div className="relative">
                    <label className="block text-xs font-medium text-gray-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone number"
                      value={eventFormData.phone}
                      onChange={handleInputChange}
                      className="w-full pl-2 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
                      required
                    />
                  </div>
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div className="space-y-3">
                {/* Address + Images */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Venue Address *</label>
                    <textarea
                      name="venueAddress"
                      placeholder="Complete address of the venue"
                      value={eventFormData.venueAddress}
                      onChange={handleInputChange}
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all resize-none text-sm"
                      required
                    />
                    {errors.venueAddress && <p className="text-red-500 text-xs mt-1">{errors.venueAddress}</p>}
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
                    {(eventFormData.images || []).length > 0 && <p className="text-xs text-gray-600 mt-1">{(eventFormData.images || []).length} image(s) selected</p>}
                    {errors.images && <p className="text-red-500 text-xs mt-1">{errors.images}</p>}
                  </div>
                </div>

                {/* Documents + Type */}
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
                    {(eventFormData.documents || []).length > 0 && <p className="text-xs text-gray-600 mt-1">{(eventFormData.documents || []).length} document(s) selected</p>}
                    {errors.documents && <p className="text-red-500 text-xs mt-1">{errors.documents}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Event Type *</label>
                    <div className="flex space-x-3 text-xs">
                      {(['public', 'private'] as EventType[]).map((type) => (
                        <label key={type} className="flex items-center space-x-2">
                          <input type="radio" name="propertyType" value={type} checked={eventFormData.eventType === type} onChange={handleInputChange} className="text-purple-600 focus:ring-purple-500" />
                          <span className="text-gray-700 capitalize">{type}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Starting price + amenities */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Starting Ticket Price (₹) *</label>
                    <input
                      type="number"
                      name="startingPrice"
                      placeholder="Starting price (e.g. 100)"
                      value={eventFormData.startingPrice}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-sm"
                      required
                    />
                    {errors.startingPrice && <p className="text-red-500 text-xs mt-1">{errors.startingPrice}</p>}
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
                            checked={eventFormData.facilities.includes(facility)}
                            onChange={handleInputChange}
                            className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                          />
                          <span className="text-gray-700">{facility}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Description + stalls */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Event Description *</label>
                    <textarea
                      name="description"
                      placeholder="Describe your exhibition"
                      value={eventFormData.description}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-sm resize-none"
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
                      value={eventFormData.stalls}
                      onChange={handleInputChange}
                      min="1"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-sm"
                      required
                    />
                    {errors.stalls && <p className="text-red-500 text-xs mt-1">{errors.stalls}</p>}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 mt-2">
                <button type="button" onClick={() => setShowAddEvent(false)} className="bg-gray-200 text-gray-800 px-4 py-2 rounded text-sm">Cancel</button>
                <button type="submit" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded text-sm">Submit</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Edit modal
  if (showEventEdit && selectedEventForEdit) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 pt-20">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden text-black">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-4">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-white">Edit {selectedEventForEdit.name}</h1>
                <button onClick={() => setShowEventEdit(false)} className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"><X className="w-5 h-5" /></button>
              </div>
            </div>

            <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    name="description"
                    value={editFormData.description}
                    onChange={(e) => setEditFormData(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none text-sm"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Contact Information</label>
                  <div className="space-y-2">
                    <input
                      type="tel"
                      name="phone"
                      value={editFormData.phone}
                      onChange={(e) => setEditFormData(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm"
                      placeholder="Phone Number"
                    />
                    <input
                      type="email"
                      name="email"
                      value={editFormData.email}
                      onChange={(e) => setEditFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm"
                      placeholder="Email Address"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Facilities</label>
                  <div className="grid grid-cols-2 gap-2">
                    {facilityOptions.map((facility) => (
                      <label key={facility} className="flex items-center space-x-2 text-sm">
                        <input
                          type="checkbox"
                          checked={editFormData.facilities?.includes(facility)}
                          onChange={() => toggleEditFacility(facility)}
                          className="rounded border-gray-300 text-purple-600 focus:ring-purple-500 w-4 h-4"
                        />
                        <span className="text-gray-700">{facility}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Ticket Types & Pricing</label>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {editFormData.ticketTypes?.map((ticket, index) => (
                    <div key={index} className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
                      <select
                        value={ticket.occupancy}
                        onChange={(e) => updateEditTicketType(index, 'occupancy', parseInt(e.target.value))}
                        className="px-2 py-1 border border-gray-300 rounded text-xs"
                      >
                        <option value={1}>Single</option>
                        <option value={2}>Double</option>
                        <option value={3}>Triple</option>
                        <option value={4}>Group</option>
                      </select>
                      <input
                        type="number"
                        placeholder="Price (₹)"
                        value={ticket.price}
                        onChange={(e) => updateEditTicketType(index, 'price', e.target.value)}
                        className="flex-1 px-2 py-1 border border-gray-300 rounded text-xs"
                      />
                      {editFormData.ticketTypes.length > 1 && (
                        <button type="button" onClick={() => removeEditTicketType(index)} className="text-red-600 hover:text-red-800 px-1 text-xs">Remove</button>
                      )}
                    </div>
                  ))}
                  <button type="button" onClick={addEditTicketType} className="text-purple-600 hover:text-purple-800 font-medium text-sm">+ Add Ticket Type</button>
                </div>
              </div>
            </div>

            {/* Buttons aligned to the right */}
            <div className="flex space-x-3 p-6 pt-0 justify-end">
              <button onClick={handleEditSave} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all font-medium text-sm">Save Changes</button>
              <button onClick={() => setShowEventEdit(false)} className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition-all font-medium text-sm">Cancel</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Delete form
  if (showDeleteForm) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 pt-20">
        <div className="max-w-xl mx-auto px-4 py-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Delete Exhibition Request</h2>
              <button onClick={() => setShowDeleteForm(false)} className="p-1 hover:bg-gray-100 rounded transition-colors"><X className="w-4 h-4" /></button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Reason for Deletion *</label>
                <textarea value={deleteFormData.reason} onChange={(e) => setDeleteFormData(prev => ({ ...prev, reason: e.target.value }))} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Supporting Documents (Optional)</label>
                <label className="flex flex-col items-center justify-center w-full h-20 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 text-sm">
                  <div className="flex flex-col items-center justify-center pt-2 pb-2">
                    <Upload className="w-5 h-5 mb-2 text-gray-500" />
                    <p className="text-xs text-gray-500"><span className="font-medium">Click to upload</span></p>
                  </div>
                  <input type="file" className="hidden" multiple accept=".pdf" onChange={(e) => setDeleteFormData(prev => ({ ...prev, documents: [...prev.documents, ...(Array.from(e.target.files || []))] }))} />
                </label>
                {deleteFormData.documents.length > 0 && <p className="text-xs text-gray-600 mt-1">{deleteFormData.documents.length} document(s) selected</p>}
              </div>

              <div className="flex items-center justify-end gap-3">
                <button onClick={() => setShowDeleteForm(false)} className="bg-gray-200 text-gray-800 px-4 py-2 rounded text-sm">Cancel</button>
                <button onClick={() => { alert('Delete request submitted'); setShowDeleteForm(false); }} className="bg-red-600 text-white px-4 py-2 rounded text-sm">Confirm Delete</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- Main dashboard layout ---
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-6">
        <div className="flex space-x-6">
          {/* Sidebar */}
          <aside className="w-64 hidden md:block">
            <div className="bg-white rounded-2xl shadow-2xl p-6 sticky top-6">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-400 flex items-center justify-center text-white font-semibold text-lg">
                  {user?.name?.[0] ?? 'O'}
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">{user?.name ?? 'Event Owner'}</div>
                  <div className="text-xs text-gray-400">Organizer</div>
                </div>
              </div>

              <nav className="space-y-2">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`w-full text-left flex items-center gap-3 px-4 py-3 rounded-lg transition ${activeTab === tab.id ? 'bg-blue-50 ring-1 ring-blue-200 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}
                  >
                    <span className="text-sm">{tab.label}</span>
                    {tab.id === 'notifications' && ownerNotifications.filter(n => !n.read).length > 0 && (
                      <span className="ml-auto inline-flex items-center justify-center w-6 h-6 text-xs font-semibold text-white bg-red-500 rounded-full">{ownerNotifications.filter(n => !n.read).length}</span>
                    )}
                  </button>
                ))}
              </nav>

              <div className="mt-4 text-xs text-gray-400">Tip: use the left menu to switch between sections</div>
            </div>
          </aside>

          {/* Main */}
          <main className="flex-1">
            {/* Header row */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Organizer Dashboard</h1>
                <p className="text-sm text-gray-500 mt-1">Welcome back, {user?.name}</p>
              </div>

              <div className="hidden md:flex items-center gap-3">
                <button onClick={() => setShowAddEvent(true)} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow">
                  <Plus className="w-4 h-4" /> Add New Exhibition
                </button>

                {/* Button now uses next/router push */}
                <button
                  onClick={() => router.push('/owner/booked-stalls')}
                  className="relative inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-gray-200 text-gray-700 shadow-sm hover:shadow-md ml-6"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M3 7h18M3 12h18M3 17h18" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                  Booked Stalls
                  {bookedStalls.length > 0 && (
                    <span className="absolute -top-2 -right-2 inline-flex items-center justify-center w-6 h-6 text-xs font-semibold text-white bg-red-500 rounded-full">
                      {bookedStalls.length}
                    </span>
                  )}
                </button>
             </div>
            </div>

            {/* OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Card 1: Occupancy summary (chart on top) */}
                <div className="bg-white rounded-2xl shadow-lg p-4 flex flex-col">
                  <h3 className="text-sm font-semibold text-gray-800">Stalls Occupancy</h3>
                  <p className="text-[11px] text-gray-500 mb-3">Occupied vs available</p>

                  {/* Bigger chart on top */}
                  <div className="h-52 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieData}
                          innerRadius={40}
                          outerRadius={80}
                          paddingAngle={3}
                          dataKey="value"
                          nameKey="name"
                          labelLine={false}
                        >
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value: number) => `${value}`} />
                        <Legend verticalAlign="bottom" height={28} wrapperStyle={{ fontSize: 12 }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Numbers below */}
                  <div className="mt-4 flex items-center justify-between text-xs">
                    <div>
                      <div className="text-gray-500 text-[11px]">Total Stalls</div>
                      <div className="font-semibold text-gray-900 text-sm">{stats.totalStalls}</div>
                    </div>
                    <div>
                      <div className="text-gray-500 text-[11px]">Occupied</div>
                      <div className="font-semibold text-purple-600 text-sm">{occupied}</div>
                    </div>
                    <div>
                      <div className="text-gray-500 text-[11px]">Available</div>
                      <div className="font-semibold text-green-600 text-sm">{available}</div>
                    </div>
                  </div>

                  {/* Occupancy progress bar */}
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-[11px] text-gray-500 mb-1">
                      <div>Occupancy Rate</div>
                      <div className="font-semibold text-gray-900">{stats.occupancyRate}%</div>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                      <div
                        className="h-2 rounded-full"
                        style={{
                          width: `${Math.min(100, Math.max(0, stats.occupancyRate))}%`,
                          background: 'linear-gradient(90deg,#7c3aed,#10b981)'
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Two placeholder cards (kept as original) */}
                <div className="bg-white rounded-2xl shadow-lg p-4 flex flex-col">
                  <h3 className="text-sm font-semibold text-gray-800">Stalls Occupancy</h3>
                  <p className="text-[11px] text-gray-500 mb-3">Occupied vs available</p>

                  <div className="h-52 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={pieData} innerRadius={40} outerRadius={80} paddingAngle={3} dataKey="value" nameKey="name" labelLine={false}>
                          {pieData.map((entry, index) => (<Cell key={`cell2-${index}`} fill={COLORS[index % COLORS.length]} />))}
                        </Pie>
                        <Tooltip formatter={(value: number) => `${value}`} />
                        <Legend verticalAlign="bottom" height={28} wrapperStyle={{ fontSize: 12 }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs">
                    <div>
                      <div className="text-gray-500 text-[11px]">Total Stalls</div>
                      <div className="font-semibold text-gray-900 text-sm">{stats.totalStalls}</div>
                    </div>
                    <div>
                      <div className="text-gray-500 text-[11px]">Occupied</div>
                      <div className="font-semibold text-purple-600 text-sm">{occupied}</div>
                    </div>
                    <div>
                      <div className="text-gray-500 text-[11px]">Available</div>
                      <div className="font-semibold text-green-600 text-sm">{available}</div>
                    </div>
                  </div>

                  <div className="mt-3">
                    <div className="flex items-center justify-between text-[11px] text-gray-500 mb-1">
                      <div>Occupancy Rate</div>
                      <div className="font-semibold text-gray-900">{stats.occupancyRate}%</div>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                      <div className="h-2 rounded-full" style={{ width: `${Math.min(100, Math.max(0, stats.occupancyRate))}%`, background: 'linear-gradient(90deg,#7c3aed,#10b981)' }} />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-4 flex flex-col">
                  <h3 className="text-sm font-semibold text-gray-800">Stalls Occupancy</h3>
                  <p className="text-[11px] text-gray-500 mb-3">Occupied vs available</p>

                  <div className="h-52 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={pieData} innerRadius={40} outerRadius={80} paddingAngle={3} dataKey="value" nameKey="name" labelLine={false}>
                          {pieData.map((entry, index) => (<Cell key={`cell3-${index}`} fill={COLORS[index % COLORS.length]} />))}
                        </Pie>
                        <Tooltip formatter={(value: number) => `${value}`} />
                        <Legend verticalAlign="bottom" height={28} wrapperStyle={{ fontSize: 12 }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs">
                    <div>
                      <div className="text-gray-500 text-[11px]">Total Stalls</div>
                      <div className="font-semibold text-gray-900 text-sm">{stats.totalStalls}</div>
                    </div>
                    <div>
                      <div className="text-gray-500 text-[11px]">Occupied</div>
                      <div className="font-semibold text-purple-600 text-sm">{occupied}</div>
                    </div>
                    <div>
                      <div className="text-gray-500 text-[11px]">Available</div>
                      <div className="font-semibold text-green-600 text-sm">{available}</div>
                    </div>
                  </div>

                  <div className="mt-3">
                    <div className="flex items-center justify-between text-[11px] text-gray-500 mb-1">
                      <div>Occupancy Rate</div>
                      <div className="font-semibold text-gray-900">{stats.occupancyRate}%</div>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                      <div className="h-2 rounded-full" style={{ width: `${Math.min(100, Math.max(0, stats.occupancyRate))}%`, background: 'linear-gradient(90deg,#7c3aed,#10b981)' }} />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* My Exhibitions */}
            {activeTab === 'events' && (
              <div className="space-y-8">
                {/* Ongoing */}
                <section>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-lg font-semibold text-gray-900">Ongoing</h2>
                    <span className="text-sm text-gray-500">{ongoingEvents.length} event(s)</span>
                  </div>

                  {/* 3-column equal grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {ongoingEvents.length === 0 && (
                      <div className="col-span-1 sm:col-span-2 md:col-span-3 bg-white rounded-lg shadow p-6 text-center">
                        <div className="text-sm text-gray-500">No ongoing events</div>
                      </div>
                    )}

                    {ongoingEvents.map(ev => (
                      <div key={ev.id} className="bg-white rounded-lg shadow hover:shadow-md transition-shadow overflow-hidden flex flex-col">
                        <div className="h-36 w-full flex-shrink-0">
                          <img src={ev.images[0]} alt={ev.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-4 flex-1 flex flex-col">
                          <div className="flex items-start justify-between mb-2">
                            <div className="pr-2">
                              <h3 className="text-sm font-semibold text-gray-900 line-clamp-2">{ev.name}</h3>
                              <p className="text-xs text-gray-500 mt-1">{ev.address.area}, {ev.address.city}</p>
                            </div>
                            <div className="flex items-center bg-yellow-50 px-2 py-0.5 rounded">
                              <Star className="w-3 h-3 text-yellow-500 mr-1" />
                              <span className="text-xs font-medium text-yellow-700">{ev.rating}</span>
                            </div>
                            <div>
                              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-black text-white">Ongoing</span>
                            </div>
                          </div>

                          <div className="mt-2 grid grid-cols-3 gap-2 text-xs mb-4">
                            <div className="bg-gray-50 rounded p-2 text-center">
                              <div className="text-gray-500">Single</div>
                              <div className="font-semibold text-gray-900">{ev.availability.single}</div>
                            </div>
                            <div className="bg-gray-50 rounded p-2 text-center">
                              <div className="text-gray-500">Double</div>
                              <div className="font-semibold text-gray-900">{ev.availability.double}</div>
                            </div>
                            <div className="bg-gray-50 rounded p-2 text-center">
                              <div className="text-gray-500">Triple</div>
                              <div className="font-semibold text-gray-900">{ev.availability.triple}</div>
                            </div>
                          </div>

                          <div className="mt-auto flex items-center gap-2">
                            <button onClick={() => handleViewEvent(ev)} className="flex-1 bg-blue-600 text-white text-xs py-2 rounded hover:bg-blue-700 flex items-center justify-center gap-1"><Eye className="w-3 h-3" />View</button>
                            <button onClick={() => handleEditEvent(ev)} className="flex-1 bg-green-600 text-white text-xs py-2 rounded hover:bg-green-700 flex items-center justify-center gap-1"><Edit className="w-3 h-3" />Edit</button>
                            <button onClick={() => handleDeleteEvent(ev.id)} className="w-10 h-10 flex items-center justify-center border border-red-200 text-red-600 rounded hover:bg-red-50"><Trash2 className="w-4 h-4" /></button>
                            {/* Booked E-Pass button uses router.push */}
                            <button
                              onClick={() => router.push('/owner/epasses')}
                              aria-label="Booked E-Passes"
                              title="Booked E-Passes"
                              className="w-10 h-10 bg-indigo-600 text-white rounded hover:bg-indigo-700 flex items-center justify-center"
                            >
                              <User className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Upcoming */}
                <section>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-lg font-semibold text-gray-900">Upcoming</h2>
                    <span className="text-sm text-gray-500">{upcomingEvents.length} event(s)</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {upcomingEvents.length === 0 && (
                      <div className="col-span-1 sm:col-span-2 md:col-span-3 bg-white rounded-lg shadow p-6 text-center">
                        <div className="text-sm text-gray-500">No upcoming events</div>
                      </div>
                    )}

                    {upcomingEvents.map(ev => (
                      <div key={ev.id} className="bg-white rounded-lg shadow hover:shadow-md transition-shadow overflow-hidden flex flex-col">
                        <div className="h-36 w-full flex-shrink-0">
                          <img src={ev.images[0]} alt={ev.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-4 flex-1 flex flex-col">
                          <div className="flex items-start justify-between mb-2">
                            <div className="pr-2">
                              <h3 className="text-sm font-semibold text-gray-900 line-clamp-2">{ev.name}</h3>
                              <p className="text-xs text-gray-500 mt-1">{ev.address.area}, {ev.address.city}</p>
                            </div>

                            <div className="flex items-center bg-blue-50 px-2 py-0.5 rounded">
                              <Star className="w-3 h-3 text-yellow-500 mr-1" />
                              <span className="text-xs font-medium text-yellow-700">{ev.rating}</span>
                            </div>
                            <div>
                              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-black text-white">Upcoming</span>
                            </div>
                          </div>

                          <div className="mt-2 grid grid-cols-3 gap-2 text-xs mb-4">
                            <div className="bg-gray-50 rounded p-2 text-center">
                              <div className="text-gray-500">Single</div>
                              <div className="font-semibold text-gray-900">{ev.availability.single}</div>
                            </div>
                            <div className="bg-gray-50 rounded p-2 text-center">
                              <div className="text-gray-500">Double</div>
                              <div className="font-semibold text-gray-900">{ev.availability.double}</div>
                            </div>
                            <div className="bg-gray-50 rounded p-2 text-center">
                              <div className="text-gray-500">Triple</div>
                              <div className="font-semibold text-gray-900">{ev.availability.triple}</div>
                            </div>
                          </div>

                          <div className="mt-auto flex items-center gap-2">
                            <button onClick={() => handleViewEvent(ev)} className="flex-1 bg-blue-600 text-white text-xs py-2 rounded hover:bg-blue-700 flex items-center justify-center gap-1"><Eye className="w-3 h-3" />View</button>
                            <button onClick={() => handleEditEvent(ev)} className="flex-1 bg-green-600 text-white text-xs py-2 rounded hover:bg-green-700 flex items-center justify-center gap-1"><Edit className="w-3 h-3" />Edit</button>
                            <button onClick={() => handleDeleteEvent(ev.id)} className="w-10 h-10 flex items-center justify-center border border-red-200 text-red-600 rounded hover:bg-red-50"><Trash2 className="w-4 h-4" /></button>
                            <button
                              onClick={() => router.push('/owner/epasses')}
                              aria-label="Booked E-Passes"
                              title="Booked E-Passes"
                              className="w-10 h-10 bg-indigo-600 text-white rounded hover:bg-indigo-700 flex items-center justify-center"
                            >
                              <User className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Completed */}
                <section>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-lg font-semibold text-gray-900">Completed</h2>
                    <span className="text-sm text-gray-500">{completedEvents.length} event(s)</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {completedEvents.length === 0 && (
                      <div className="col-span-1 sm:col-span-2 md:col-span-3 bg-white rounded-lg shadow p-6 text-center">
                        <div className="text-sm text-gray-500">No completed events</div>
                      </div>
                    )}

                    {completedEvents.map(ev => (
                      <div key={ev.id} className="bg-white rounded-lg shadow overflow-hidden flex flex-col">
                        <div className="h-36 w-full flex-shrink-0">
                          <img src={ev.images[0]} alt={ev.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-4 flex-1 flex flex-col">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="text-sm font-semibold text-gray-900 line-clamp-2">{ev.name}</h3>
                              <p className="text-xs text-gray-500">{ev.address.area}, {ev.address.city}</p>
                            </div>

                            {/* Completed badge */}
                            <div>
                              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-black text-white">Completed</span>
                            </div>
                          </div>

                          <div className="mt-2 grid grid-cols-3 gap-2 mb-4 text-xs">
                            <div className="bg-gray-50 rounded p-2 text-center">
                              <div className="text-gray-500">Single</div>
                              <div className="font-semibold text-gray-900">{ev.availability.single}</div>
                            </div>
                            <div className="bg-gray-50 rounded p-2 text-center">
                              <div className="text-gray-500">Double</div>
                              <div className="font-semibold text-gray-900">{ev.availability.double}</div>
                            </div>
                            <div className="bg-gray-50 rounded p-2 text-center">
                              <div className="text-gray-500">Triple</div>
                              <div className="font-semibold text-gray-900">{ev.availability.triple}</div>
                            </div>
                          </div>

                          <div className="mt-auto text-xs text-gray-500">This event is completed and no further management actions are available.</div>

                          <div className="mt-3 flex items-center gap-2">
                            <button onClick={() => handleViewEvent(ev)} className="flex-1 bg-blue-600 text-white text-xs py-2 rounded hover:bg-blue-700 flex items-center justify-center gap-1"><Eye className="w-3 h-3" />View</button>
                            <button
                              onClick={() => router.push('/owner/epasses')}
                              aria-label="Booked E-Passes"
                              title="Booked E-Passes"
                              className="w-10 h-10 bg-indigo-600 text-white rounded hover:bg-indigo-700 flex items-center justify-center"
                            >
                              <User className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}

                  </div>
                </section>
              </div>
            )}

            {/* Notifications */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  {ownerNotifications.map((n) => (
                    <button
                      key={n.id}
                      onClick={() => { setSelectedNotification(n); setOwnerNotifications(prev => prev.map(x => x.id === n.id ? { ...x, read: true } : x)); }}
                      className={`rounded-lg p-2 text-xs text-left transition ${!n.read ? 'bg-purple-50 border border-purple-200' : 'bg-white border border-gray-200 hover:shadow-sm'}`}
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 flex items-center justify-center">
                          {n.type === 'success' && <CheckCircle className="w-4 h-4 text-green-600" />}
                          {n.type === 'error' && <XCircle className="w-4 h-4 text-red-600" />}
                          {n.type === 'warning' && <Clock className="w-4 h-4 text-yellow-600" />}
                          {n.type === 'info' && <Bell className="w-4 h-4 text-blue-600" />}
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 truncate">{n.title}</div>
                          <div className="text-gray-400 text-[11px] mt-1">{n.time}</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                {ownerNotifications.filter(n => !n.read).length > 0 && (
                  <div className="pt-3">
                    <button onClick={() => setOwnerNotifications(prev => prev.map(n => ({ ...n, read: true })))} className="bg-purple-600 text-white px-4 py-2 rounded">Mark All as Read</button>
                  </div>
                )}
              </div>
            )}

            {/* Settings */}
            {activeTab === 'settings' && (
              <div className="space-y-6 text-black">
                <div className="bg-white rounded-2xl shadow p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Settings</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
                      <input type="text" defaultValue="My Exhibition Business" className="w-full px-3 py-2 border border-gray-300 rounded text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Contact Email</label>
                      <input type="email" defaultValue={user?.email} className="w-full px-3 py-2 border border-gray-300 rounded text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                      <input type="tel" defaultValue={user?.phone} className="w-full px-3 py-2 border border-gray-300 rounded text-sm" />
                    </div>
                  </div>

                  <div className="mt-4">
                    <button className="bg-purple-600 text-white px-4 py-2 rounded">Save Changes</button>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Notification modal popup (full content) */}
      {selectedNotification && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 relative">
            <button onClick={() => setSelectedNotification(null)} className="absolute top-3 right-3 text-gray-500 hover:text-gray-700">
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 flex items-center justify-center">
                {selectedNotification.type === 'success' && <CheckCircle className="w-6 h-6 text-green-600" />}
                {selectedNotification.type === 'error' && <XCircle className="w-6 h-6 text-red-600" />}
                {selectedNotification.type === 'warning' && <Clock className="w-6 h-6 text-yellow-600" />}
                {selectedNotification.type === 'info' && <Bell className="w-6 h-6 text-blue-600" />}
              </div>
              <h2 className="font-semibold text-lg text-gray-900">{selectedNotification.title}</h2>
            </div>

            <p className="text-sm text-gray-700 mb-4">{selectedNotification.message}</p>
            <div className="text-xs text-gray-400 mb-4">{selectedNotification.time}</div>

            <div className="flex items-center justify-end gap-3">
              {!selectedNotification.read && (
                <button
                  onClick={() => {
                    setOwnerNotifications(prev => prev.map(n => n.id === selectedNotification.id ? { ...n, read: true } : n));
                    setSelectedNotification(prev => prev ? { ...prev, read: true } : prev);
                  }}
                  className="bg-green-600 text-white px-3 py-1 rounded text-sm"
                >
                  Mark as Read
                </button>
              )}
              <button onClick={() => setSelectedNotification(null)} className="bg-gray-200 text-gray-700 px-3 py-1 rounded text-sm">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
