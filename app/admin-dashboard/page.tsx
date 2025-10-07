// app/organiser/dashboard/page.tsx
"use client";

import React, { useState } from "react";
import { useAuth } from "../Context/Authcontext"; // adjust path if needed
import {
  Users,
  Building2,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  Bell,
  Shield,
  TrendingUp,
  AlertCircle,
  Download,
} from "lucide-react";

/**
 * Admin Dashboard (Next.js app-router page)
 * - Client component so hooks & state work
 * - Replaced WiFi/Laundry/Coffee facility icons with stall names:
 *    Designer Stall, Food Court, Signing Counter
 */

type FilterState = {
  location: string;
  budget: string;
  gender: string;
  sharing: string;
  areas: string[];
  eventTypes: string[];
  categories: string[];
};

export default function Page() {
  const { user } = useAuth?.() ?? { user: { name: "Admin" } };

  const [activeTab, setActiveTab] = useState<
    "overview" | "applications" | "users" | "exhibitions" | "notifications"
  >("overview");

  // Modal states
  const [openApplication, setOpenApplication] = useState<any | null>(null);
  const [openNotification, setOpenNotification] = useState<any | null>(null);
  const [openApproveConfirm, setOpenApproveConfirm] = useState<any | null>(null);
  const [openRejectConfirm, setOpenRejectConfirm] = useState<any | null>(null);

  const [approveResultMessage, setApproveResultMessage] = useState<string | null>(null);
  const [rejectResultMessage, setRejectResultMessage] = useState<string | null>(null);

  const [rejectReason, setRejectReason] = useState<string>("");

  // Filters
  const [filtersPanelOpen, setFiltersPanelOpen] = useState<boolean>(false);
  const [filters, setFilters] = useState<FilterState>({
    location: "",
    budget: "",
    gender: "",
    sharing: "",
    areas: [],
    eventTypes: [],
    categories: [],
  });

  // Stats & mock data (adapted)
  const stats = {
    totalUsers: 1250,
    totalExhibitions: 485,
    pendingApprovals: 23,
    monthlyGrowth: 12.5,
  };

  // mock pending applications now using stall facility names
  const pendingApplications = [
    {
      id: "1",
      organizerName: "Rajesh Kumar",
      exhibitionName: "Green Valley Expo",
      location: "Mumbai",
      submittedAt: "2 hours ago",
      documents: ["business_license.pdf", "event_plan.pdf"],
      images: 5,
      description: "Modern exhibition with all facilities near IIT Mumbai",
      capacity: 50,
      facilities: ["Designer Stall", "Food Court", "Signing Counter", "Parking"],
      contact: { phone: "+91 98765 43210", email: "rajesh@greenexpo.com" },
    },
    {
      id: "2",
      organizerName: "Priya Sharma",
      exhibitionName: "City Center Expo",
      location: "Delhi",
      submittedAt: "5 hours ago",
      documents: ["registration.pdf", "id_proof.pdf"],
      images: 3,
      description: "Budget-friendly exhibition in prime location",
      capacity: 30,
      facilities: ["Designer Stall", "Security"],
      contact: { phone: "+91 91234 56789", email: "priya@cityexpo.com" },
    },
    {
      id: "3",
      organizerName: "Mohammed Ali",
      exhibitionName: "Art & Craft Paradise",
      location: "Bangalore",
      submittedAt: "1 day ago",
      documents: ["deletion_request.pdf"],
      reason: "Event canceled due to external reasons",
      facilities: ["Designer Stall", "Signing Counter"],
      contact: { phone: "+91 99887 66554", email: "mohammed@artparadise.com" },
    },
  ];

  const recentActions = [
    { action: "Approved Green Valley Expo", time: "2 hours ago", type: "approval" },
    { action: "Rejected City Expo application", time: "4 hours ago", type: "rejection" },
    { action: "New organizer registration: John Doe", time: "6 hours ago", type: "registration" },
    { action: "Exhibition deletion approved: Old Expo", time: "1 day ago", type: "deletion" },
  ];

  const notifications = [
    {
      id: "n1",
      title: "New organizer registration",
      message: "Rajesh Kumar submitted registration documents",
      time: "2 hours ago",
      read: false,
      contact: { phone: "+91 98765 43210", email: "rajesh@greenexpo.com" },
    },
    {
      id: "n2",
      title: "Exhibition approved successfully",
      message: "Green Valley Expo has been approved and is now live",
      time: "5 hours ago",
      read: false,
      contact: { phone: "+91 90000 11111", email: "support@platform.com" },
    },
    {
      id: "n3",
      title: "Delete request received",
      message: "Mohammed Ali requested to delete Art & Craft Paradise exhibition",
      time: "1 day ago",
      read: true,
      contact: { phone: "+91 99887 66554", email: "mohammed@artparadise.com" },
    },
  ];

  const tabs = [
    { id: "overview", label: "Overview", icon: Shield },
    { id: "applications", label: "Applications", icon: FileText },
    { id: "users", label: "User Management", icon: Users },
    { id: "exhibitions", label: "Exhibition Management", icon: Building2 },
    { id: "notifications", label: "Notifications", icon: Bell },
  ];

  // Close all modals
  const closeAllModals = () => {
    setOpenApplication(null);
    setOpenNotification(null);
    setOpenApproveConfirm(null);
    setOpenRejectConfirm(null);
    setApproveResultMessage(null);
    setRejectResultMessage(null);
    setRejectReason("");
  };

  // Approve / reject flow helpers
  const startApproveFlow = (application: any) => {
    setApproveResultMessage(null);
    setOpenApproveConfirm(application);
  };

  const confirmApprove = (application: any) => {
    const msg = `${application.exhibitionName} has been approved and uploaded. Organizer notification sent.`;
    setApproveResultMessage(msg);
  };

  const startRejectFlow = (application: any) => {
    setRejectResultMessage(null);
    setRejectReason("");
    setOpenRejectConfirm(application);
  };

  const confirmReject = (application: any) => {
    const reason = rejectReason?.trim() || "No reason provided";
    const msg = `Application rejected. Organizer has been notified with reason: ${reason}`;
    setRejectResultMessage(msg);
  };

  const openApplicationModal = (application: any) => {
    setApproveResultMessage(null);
    setRejectResultMessage(null);
    setOpenApplication(application);
  };

  const openNotificationModal = (notification: any) => {
    setOpenNotification(notification);
  };

  // Replace old facility icons with stall-type icons
  function FacilityIcon({ facility }: { facility: string }) {
    const base = "w-4 h-4 inline-block mr-1 align-middle";
    const f = (facility || "").toLowerCase();
    switch (f) {
      case "designer stall":
        return <Building2 className={base} />;
        case "Food court":
        return <Building2 className={base} />;
      case "Jewellery":
        return <Building2 className={base} />;
      
      // using Truck icon for food court (visual cue)
      case "signing counter":
        return <FileText className={base} />;
      
      default:
        return null;
    }
  }

  // filters helpers
  const cityOptions = ["Mumbai", "Delhi", "Bangalore", "Chennai", "Kolkata", "Hyderabad", "Pune", "Ahmedabad"];
  const toggleArrayItem = (arr: string[], value: string) => {
    if (arr.includes(value)) return arr.filter((a) => a !== value);
    return [...arr, value];
  };
  const onToggleArea = (city: string) => setFilters((p) => ({ ...p, areas: toggleArrayItem(p.areas, city) }));
  const onToggleEventType = (t: string) => setFilters((p) => ({ ...p, eventTypes: toggleArrayItem(p.eventTypes, t) }));
  const onToggleCategory = (c: string) => setFilters((p) => ({ ...p, categories: toggleArrayItem(p.categories, c) }));
  const applyFilters = () => setFiltersPanelOpen(false);
  const resetFilters = () =>
    setFilters({
      location: "",
      budget: "",
      gender: "",
      sharing: "",
      areas: [],
      eventTypes: [],
      categories: [],
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-pink-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-red-600 to-pink-600 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-gray-600">Welcome back, {user?.name}</p>
              </div>
            </div>

            <div>
              <button
                onClick={() => setFiltersPanelOpen(true)}
                className="inline-flex items-center px-4 py-2 rounded-xl bg-white/90 border border-white/30 shadow-sm text-sm text-black hover:shadow-md transition"
              >
                Filters
              </button>
            </div>
          </div>

          {pendingApplications.length > 0 && (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg">
              <div className="flex items-center">
                <AlertCircle className="w-5 h-5 text-yellow-400 mr-2" />
                <p className="text-yellow-800">You have {pendingApplications.length} pending exhibition applications requiring review.</p>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center px-4 py-3 rounded-xl transition-colors text-left ${
                    activeTab === tab.id ? "bg-red-50 text-red-700 border-r-2 border-red-700" : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <tab.icon className="w-5 h-5 mr-3" />
                  {tab.label}
                  {tab.id === "applications" && pendingApplications.length > 0 && (
                    <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded-full">{pendingApplications.length}</span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* Main */}
          <div className="lg:col-span-3">
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    <div className="flex items-center">
                      <div className="bg-blue-500 p-3 rounded-lg">
                        <Users className="w-6 h-6 text-white" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm text-gray-600">Total Users</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.totalUsers}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    <div className="flex items-center">
                      <div className="bg-green-500 p-3 rounded-lg">
                        <Building2 className="w-6 h-6 text-white" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm text-gray-600">Total Exhibitions</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.totalExhibitions}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    <div className="flex items-center">
                      <div className="bg-yellow-500 p-3 rounded-lg">
                        <Clock className="w-6 h-6 text-white" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm text-gray-600">Pending Approvals</p>
                        <p className="text-2xl font-bold text-black text-gray-900">{stats.pendingApprovals}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    <div className="flex items-center">
                      <div className="bg-purple-500 p-3 rounded-lg">
                        <TrendingUp className="w-6 h-6 text-white" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm text-gray-600">Growth Rate</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.monthlyGrowth}%</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Recent Actions</h3>
                  <div className="space-y-4">
                    {recentActions.map((activity, i) => (
                      <div key={i} className="flex items-center space-x-3">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            activity.type === "approval" ? "bg-green-500" : activity.type === "rejection" ? "bg-red-500" : activity.type === "registration" ? "bg-blue-500" : "bg-yellow-500"
                          }`}
                        />
                        <span className="text-gray-600 flex-1">{activity.action}</span>
                        <span className="text-sm text-gray-400">{activity.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "applications" && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-6">Pending Applications</h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {pendingApplications.map((application) => (
                      <div
                        key={application.id}
                        className="border border-gray-200 rounded-xl p-4 hover:border-red-300 text-black transition-colors cursor-pointer"
                        onClick={() => openApplicationModal(application)}
                      >
                        <div className="flex items-start justify-between text-black mb-3">
                          <div>
                            <h4 className="text-lg font-semibold text-gray-900">{application.exhibitionName}</h4>
                            <p className="text-gray-600 text-sm">Organizer: {application.organizerName}</p>
                            <p className="text-xs text-gray-500">{application.location} • {application.submittedAt}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                          <div>Capacity: <span className="text-gray-800 font-medium">{application.capacity ?? "-"}</span></div>
                          <div>Docs: <span className="text-gray-800 font-medium">{application.documents?.length ?? 0}</span></div>
                        </div>

                        <div className="flex flex-wrap gap-2 mt-2">
                          {(application.facilities || []).map((f: string) => (
                            <div key={f} className="bg-gray-50 border border-gray-100 rounded px-2 py-1 text-black text-xs flex items-center">
                              <FacilityIcon facility={f} />
                              <span className="align-middle">{f}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "users" && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">User Management</h3>
                <div className="text-center py-12">
                  <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">User management interface would go here</p>
                </div>
              </div>
            )}

            {activeTab === "exhibitions" && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Exhibition Management</h3>
                <div className="text-center py-12">
                  <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">Exhibition management interface would go here</p>
                </div>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Notification Center</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => openNotificationModal(n)}
                      className={`relative cursor-pointer rounded-lg p-4 border shadow-sm hover:shadow-md transition-all ${!n.read ? "bg-red-50 border-red-200" : "bg-gray-50 border-gray-200"}`}
                    >
                      {!n.read && <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full" />}
                      <h4 className="font-semibold text-gray-900 text-sm">{n.title}</h4>
                      <p className="text-xs text-gray-600 line-clamp-2">{n.message}</p>
                      <span className="text-[11px] text-gray-400">{n.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ----------------- APPLICATION DETAIL MODAL ----------------- */}
      {openApplication && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={closeAllModals} />

          <div className="relative bg-white rounded-xl shadow-2xl max-w-3xl w-full p-6 z-10">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{openApplication.exhibitionName}</h3>
                <p className="text-sm text-gray-600">Organizer: {openApplication.organizerName} • {openApplication.location}</p>
                <p className="text-xs text-gray-400 mt-1">{openApplication.submittedAt}</p>
              </div>
              <button className="p-2 text-gray-600 hover:text-gray-900" onClick={closeAllModals}>
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-black text-sm text-gray-700">
              <div>
                <p className="font-medium mb-1">Description</p>
                <p className="text-gray-600">{openApplication.description ?? "-"}</p>

                <div className="mt-3">
                  <p className="font-medium text-black mb-1">Facilities</p>
                  <div className="flex flex-wrap gap-2">
                    {(openApplication.facilities || []).map((f: string) => (
                      <div key={f} className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs flex items-center">
                        <FacilityIcon facility={f} />
                        <span className="align-middle">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-3">
                  <p className="font-medium mb-1">Documents</p>
                  <div className="flex flex-wrap gap-2">
                    {(openApplication.documents || []).map((doc: string, i: number) => (
                      <div key={i} className="flex items-center bg-gray-100 px-2 py-1 rounded text-xs">
                        <Download className="w-3 h-3 mr-1" />
                        {doc}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <p className="font-medium mb-1">Summary</p>
                <div className="bg-gray-50 rounded-lg p-3 mb-3">
                  <div className="text-sm text-gray-600">Capacity</div>
                  <div className="font-medium text-gray-900">{openApplication.capacity ?? "-"}</div>
                </div>

                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="font-medium mb-1">Organizer Contact</p>
                  <p className="text-sm text-gray-700">Phone: <span className="font-medium">{openApplication.contact?.phone ?? "-"}</span></p>
                  <p className="text-sm text-gray-700 mt-1">Email: <span className="font-medium">{openApplication.contact?.email ?? "-"}</span></p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center space-x-3 justify-end">
              <button
                onClick={() => startRejectFlow(openApplication)}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center"
              >
                <XCircle className="w-4 h-4 mr-2" /> Reject
              </button>

              <button
                onClick={() => startApproveFlow(openApplication)}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center"
              >
                <CheckCircle className="w-4 h-4 mr-2" /> Approve
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ----------------- APPROVE CONFIRM MODAL ----------------- */}
      {openApproveConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={() => setOpenApproveConfirm(null)} />

          <div className="relative bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 z-10">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Confirm Approve</h3>
                <p className="text-sm text-gray-600 mt-1">{openApproveConfirm.exhibitionName} by {openApproveConfirm.organizerName}</p>
              </div>
              <button className="p-2 text-gray-600 hover:text-gray-900" onClick={() => setOpenApproveConfirm(null)}>
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            {approveResultMessage ? (
              <div className="mt-4 p-4 rounded flex items-start gap-4" role="status">
                <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-full">
                  <CheckCircle className="w-6 h-6 text-green-700" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">Action Completed</h4>
                  <p className="text-sm text-gray-800 mt-2 whitespace-pre-wrap">{approveResultMessage}</p>
                  <div className="mt-4 flex justify-end">
                    <button onClick={closeAllModals} className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">OK</button>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="mt-4 text-sm text-gray-700">
                  <p className="font-medium">Organizer Contact</p>
                  <p className="mt-2">Phone: <span className="font-medium">{openApproveConfirm.contact?.phone ?? "-"}</span></p>
                  <p className="mt-1">Email: <span className="font-medium">{openApproveConfirm.contact?.email ?? "-"}</span></p>
                </div>

                <div className="mt-5 flex justify-end space-x-3">
                  <button onClick={() => setOpenApproveConfirm(null)} className="px-4 py-2 rounded-lg bg-gray-100  text-black hover:bg-gray-200">Cancel</button>
                  <button onClick={() => confirmApprove(openApproveConfirm)} className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700">Confirm Approve</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ----------------- REJECT CONFIRM MODAL ----------------- */}
      {openRejectConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={() => setOpenRejectConfirm(null)} />

          <div className="relative bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 z-10">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Reject Application</h3>
                <p className="text-sm text-gray-600 mt-1">{openRejectConfirm.exhibitionName} by {openRejectConfirm.organizerName}</p>
              </div>
              <button className="p-2 text-gray-600 hover:text-gray-900" onClick={() => setOpenRejectConfirm(null)}>
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            {rejectResultMessage ? (
              <div className="mt-4 p-4 rounded flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-full">
                  <CheckCircle className="w-6 h-6 text-green-700" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">Action Completed</h4>
                  <p className="text-sm text-gray-800 mt-2 whitespace-pre-wrap">{rejectResultMessage}</p>
                  <div className="mt-4 flex justify-end">
                    <button onClick={closeAllModals} className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700">OK</button>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="mt-4 text-sm text-gray-700">
                  <p className="font-medium">Organizer Contact</p>
                  <p className="mt-2">Phone: <span className="font-medium">{openRejectConfirm.contact?.phone ?? "-"}</span></p>
                  <p className="mt-1">Email: <span className="font-medium">{openRejectConfirm.contact?.email ?? "-"}</span></p>
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Reason for rejection</label>
                  <textarea rows={3} value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} className="w-full border rounded p-2 text-black text-sm" placeholder="Provide reason that will be sent to the organizer..." />
                </div>

                <div className="mt-5 flex justify-end space-x-3">
                  <button onClick={() => setOpenRejectConfirm(null)} className="px-4 py-2 rounded-lg bg-gray-100 text-black hover:bg-gray-200">Cancel</button>
                  <button onClick={() => confirmReject(openRejectConfirm)} className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700">Confirm Reject</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ----------------- NOTIFICATION DETAIL MODAL ----------------- */}
      {openNotification && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={closeAllModals} />

          <div className="relative bg-white rounded-xl shadow-2xl max-w-lg w-full p-5 z-10">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{openNotification.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{openNotification.message}</p>
                <p className="text-xs text-gray-400 mt-1">{openNotification.time}</p>
              </div>

              <button className="p-2 text-gray-600 hover:text-gray-900" onClick={closeAllModals}>
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            <div className="mt-4 text-sm text-gray-700">
              <p className="font-medium">Organizer Contact</p>
              <p className="mt-2">Phone: <span className="font-medium">{openNotification.contact?.phone ?? "-"}</span></p>
              <p className="mt-1">Email: <span className="font-medium">{openNotification.contact?.email ?? "-"}</span></p>
            </div>

            <div className="mt-5 flex justify-end space-x-3">
              <button onClick={closeAllModals} className="px-4 py-2 rounded-lg bg-gray-100 text-black hover:bg-gray-200">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* ----------------- FILTERS PANEL ----------------- */}
      {filtersPanelOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setFiltersPanelOpen(false)} />

          <div className="relative bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 z-10">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Filter Events / Exhibitions</h3>
                <p className="text-sm text-gray-600 mt-1">Use the controls below to narrow down applications.</p>
              </div>
              <button className="p-2 text-gray-600 hover:text-gray-900" onClick={() => setFiltersPanelOpen(false)}>
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Area (select one or more)</label>
                <div className="grid grid-cols-2 gap-2">
                  {cityOptions.map((city) => (
                    <label key={city} className="inline-flex items-center space-x-2 text-black text-sm">
                      <input type="checkbox" checked={filters.areas.includes(city)} onChange={() => onToggleArea(city)} className="rounded" />
                      <span>{city}</span>
                    </label>
                  ))}
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Event Type (checkboxes)</label>
                  <div className="flex flex-col gap-2 text-black">
                    <label className="inline-flex items-center space-x-2 text-sm">
                      <input type="checkbox" checked={filters.eventTypes.includes("Technology")} onChange={() => onToggleEventType("Technology")} className="rounded" />
                      <span>Technology</span>
                    </label>
                    <label className="inline-flex items-center space-x-2 text-sm">
                      <input type="checkbox" checked={filters.eventTypes.includes("Business")} onChange={() => onToggleEventType("Business")} className="rounded" />
                      <span>Business</span>
                    </label>
                    <label className="inline-flex items-center space-x-2 text-sm">
                      <input type="checkbox" checked={filters.eventTypes.includes("General")} onChange={() => onToggleEventType("General")} className="rounded" />
                      <span>General</span>
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex gap-3 text-black">
                  <div className="flex-1">
                    <label className="block text-sm text-gray-600 mb-1">Budget Range</label>
                    <select value={filters.budget} onChange={(e) => setFilters({ ...filters, budget: e.target.value })} className="w-full px-3 py-3 border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/50 text-sm bg-white/90 backdrop-blur-sm">
                      <option value="">Budget Range</option>
                      <option value="under-5k">Under ₹5,000</option>
                      <option value="5k-10k">₹5,000 - ₹10,000</option>
                      <option value="10k-15k">₹10,000 - ₹15,000</option>
                      <option value="above-15k">Above ₹15,000</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4 text-black">
                  <label className="block text-sm text-gray-600 mb-1">Category (multiple)</label>
                  <div className="flex flex-col gap-2">
                    <label className="inline-flex items-center space-x-2 text-sm">
                      <input type="checkbox" checked={filters.categories.includes("Startup")} onChange={() => onToggleCategory("Startup")} className="rounded" />
                      <span>Startup</span>
                    </label>
                    <label className="inline-flex items-center space-x-2 text-sm">
                      <input type="checkbox" checked={filters.categories.includes("Corporate")} onChange={() => onToggleCategory("Corporate")} className="rounded" />
                      <span>Corporate</span>
                    </label>
                    <label className="inline-flex items-center space-x-2 text-sm">
                      <input type="checkbox" checked={filters.categories.includes("Education")} onChange={() => onToggleCategory("Education")} className="rounded" />
                      <span>Education</span>
                    </label>
                    <label className="inline-flex items-center space-x-2 text-sm">
                      <input type="checkbox" checked={filters.categories.includes("Others")} onChange={() => onToggleCategory("Others")} className="rounded" />
                      <span>Others</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button onClick={() => { resetFilters(); }} className="px-4 py-2 rounded-lg bg-gray-100 text-black hover:bg-gray-200">Reset</button>
              <button onClick={() => setFiltersPanelOpen(false)} className="px-4 py-2 rounded-lg bg-gray-100 text-black hover:bg-gray-200">Cancel</button>
              <button onClick={applyFilters} className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700">Apply Filters</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
