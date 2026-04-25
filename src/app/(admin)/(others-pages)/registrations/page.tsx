"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  LuFileText,
  LuEye,
  LuPencil,
  LuDownload,
  LuPlus,
  LuSearch,
  LuChevronDown,
  LuCheck,
  LuX,
} from "react-icons/lu";

interface Document {
  name: string;
  url: string;
}

interface Registration {
  id: string;
  clientName: string;
  clientEmail: string;
  phone: string;
  type: string;
  status: "pending" | "in-progress" | "completed";
  assignedTo: string;
  submittedDate: string;
  lastUpdated: string;
  documents: number;
  documentList: Document[];
}

const registrationsData: Registration[] = [
  {
    id: "REG-001",
    clientName: "John Doe",
    clientEmail: "john.doe@example.com",
    phone: "+1-555-0001",
    type: "Business Registration",
    status: "pending",
    assignedTo: "Sarah Johnson",
    submittedDate: "2026-01-25",
    lastUpdated: "2026-01-27",
    documents: 3,
    documentList: [
      { name: "Document 1.pdf", url: "#" },
      { name: "Document 2.pdf", url: "#" },
      { name: "Document 3.pdf", url: "#" },
    ],
  },
  {
    id: "REG-002",
    clientName: "Jane Smith",
    clientEmail: "jane.smith@example.com",
    phone: "+1-555-0002",
    type: "LLC Formation",
    status: "in-progress",
    assignedTo: "Michael Chen",
    submittedDate: "2026-01-20",
    lastUpdated: "2026-01-26",
    documents: 5,
    documentList: [
      { name: "Articles of Organization.pdf", url: "#" },
      { name: "Operating Agreement.pdf", url: "#" },
      { name: "EIN Application.pdf", url: "#" },
      { name: "Business License.pdf", url: "#" },
      { name: "Tax Forms.pdf", url: "#" },
    ],
  },
  {
    id: "REG-003",
    clientName: "Tech Innovations Inc",
    clientEmail: "contact@techinnovations.com",
    phone: "+1-555-0003",
    type: "Corporation Setup",
    status: "completed",
    assignedTo: "Sarah Johnson",
    submittedDate: "2026-01-15",
    lastUpdated: "2026-01-22",
    documents: 8,
    documentList: [
      { name: "Articles of Incorporation.pdf", url: "#" },
      { name: "Bylaws.pdf", url: "#" },
      { name: "Stock Certificates.pdf", url: "#" },
      { name: "Board Resolutions.pdf", url: "#" },
      { name: "EIN Confirmation.pdf", url: "#" },
      { name: "S-Corp Election.pdf", url: "#" },
      { name: "Shareholder Agreement.pdf", url: "#" },
      { name: "Initial Report.pdf", url: "#" },
    ],
  },
  {
    id: "REG-004",
    clientName: "Green Solutions",
    clientEmail: "info@greensolutions.com",
    phone: "+1-555-0004",
    type: "Non-Profit Registration",
    status: "completed",
    assignedTo: "Michael Chen",
    submittedDate: "2026-01-10",
    lastUpdated: "2026-01-18",
    documents: 4,
    documentList: [
      { name: "501(c)(3) Application.pdf", url: "#" },
      { name: "Mission Statement.pdf", url: "#" },
      { name: "Board Member List.pdf", url: "#" },
      { name: "Financial Projections.pdf", url: "#" },
    ],
  },
];

const statusOptions = [
  { value: "All Status", label: "All Status", color: "gray" },
  { value: "Pending", label: "Pending", color: "orange" },
  { value: "In Progress", label: "In Progress", color: "brand" },
  { value: "Completed", label: "Completed", color: "success" },
];

export default function Registrations() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedRegistration, setSelectedRegistration] =
    useState<Registration | null>(null);
  const [editFormData, setEditFormData] = useState<Registration | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getStatusColor = (status: Registration["status"]) => {
    switch (status) {
      case "completed":
        return "bg-success-50 text-success-700 dark:bg-success-500/10 dark:text-success-400";
      case "pending":
        return "bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400";
      case "in-progress":
        return "bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-400";
      default:
        return "bg-gray-50 text-gray-700 dark:bg-gray-500/10 dark:text-gray-400";
    }
  };

  const formatStatus = (status: string) => {
    return status
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const filteredData = registrationsData.filter((reg) => {
    const matchesSearch =
      reg.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reg.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reg.clientEmail.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      selectedStatus === "All Status" ||
      formatStatus(reg.status) === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const handleViewDetails = (registration: Registration) => {
    setSelectedRegistration(registration);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedRegistration(null);
  };

  const handleEditClick = (registration: Registration) => {
    setEditFormData({ ...registration });
    setIsEditModalOpen(true);
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
    setEditFormData(null);
  };

  const handleSaveChanges = () => {
    // Handle save logic here
    console.log("Saving changes:", editFormData);
    setIsEditModalOpen(false);
    setEditFormData(null);
  };

  const handleInputChange = (
    field: keyof Registration,
    value: string | number
  ) => {
    if (editFormData) {
      setEditFormData({
        ...editFormData,
        [field]: value,
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Registrations
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Manage all registration cases
          </p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium rounded-lg transition-colors">
          <LuPlus className="w-5 h-5" />
          Register a New Company
        </button>
      </div>

      {/* Table Card */}
      <div className="relative max-w-[720px] lg:max-w-[680px] xl:max-w-full rounded-xl bg-white dark:bg-gray-900 shadow-theme-sm border border-gray-200 dark:border-gray-800">
        {/* Search and Filter Bar */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-800">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <LuSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, ID, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Status Filter and Export */}
            <div className="flex items-center gap-3">
              {/* Custom Status Dropdown */}
              <div ref={dropdownRef} className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center justify-between gap-3 pl-4 pr-3 py-2.5 min-w-[160px] bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                >
                  <span>{selectedStatus}</span>
                  <LuChevronDown
                    className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                      isDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Dropdown Menu */}
                {isDropdownOpen && (
                  <div className="absolute z-50 mt-2 w-full min-w-[200px] bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-theme-lg overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="py-1">
                      {statusOptions.map((option) => (
                        <button
                          key={option.value}
                          onClick={() => {
                            setSelectedStatus(option.value);
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-4 py-2.5 text-sm font-medium transition-colors ${
                            selectedStatus === option.value
                              ? "bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400"
                              : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50"
                          }`}
                        >
                          <span>{option.label}</span>
                          {selectedStatus === option.value && (
                            <LuCheck className="w-4 h-4 text-brand-500 dark:text-brand-400" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-lg transition-colors">
                <LuDownload className="w-4 h-4" />
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="max-w-[720px] lg:max-w-[700px] xl:max-w-full overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800">
                <th className="px-4 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-4 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Client Name
                </th>
                <th className="px-4 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-4 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Assigned To
                </th>
                <th className="px-4 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Submitted Date
                </th>
                <th className="px-4 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Documents
                </th>
                <th className="px-4 py-4 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {filteredData.map((registration) => (
                <tr
                  key={registration.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                >
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {registration.id}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {registration.clientName}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {registration.clientEmail}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {registration.type}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${getStatusColor(
                        registration.status
                      )}`}
                    >
                      {formatStatus(registration.status)}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {registration.assignedTo}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {registration.submittedDate}
                    </span>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <LuFileText className="w-4 h-4" />
                      <span>{registration.documents}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewDetails(registration)}
                        className="p-2 text-gray-600 hover:text-brand-500 dark:text-gray-400 dark:hover:text-brand-400 transition-colors"
                        title="View"
                      >
                        <LuEye className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleEditClick(registration)}
                        className="p-2 text-gray-600 hover:text-brand-500 dark:text-gray-400 dark:hover:text-brand-400 transition-colors"
                        title="Edit"
                      >
                        <LuPencil className="w-5 h-5" />
                      </button>
                      <button
                        className="p-2 text-gray-600 hover:text-brand-500 dark:text-gray-400 dark:hover:text-brand-400 transition-colors"
                        title="Download"
                      >
                        <LuDownload className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredData.length === 0 && (
          <div className="p-12 text-center">
            <LuFileText className="w-12 h-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              No registrations found
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </div>

      {/* Edit Registration Modal */}
      {isEditModalOpen && editFormData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div
            className="relative w-full max-w-lg bg-white dark:bg-gray-900 dark:border dark:border-gray-600 rounded-xl shadow-theme-xl max-h-[85vh] overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-4 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between p-5 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
              <div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                  Edit Registration
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  Update the details of this registration case
                </p>
              </div>
              <button
                onClick={handleCloseEditModal}
                className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              >
                <LuX className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-5 pr-4 overflow-y-auto max-h-[calc(85vh-160px)] [&::-webkit-scrollbar]:w-3 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-track]:mr-1 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-solid [&::-webkit-scrollbar-thumb]:border-transparent [&::-webkit-scrollbar-thumb]:bg-clip-padding dark:[&::-webkit-scrollbar-thumb]:bg-gray-600">
              <div className="grid grid-cols-2 gap-x-4 gap-y-4">
                {/* Client Name */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Client Name
                  </label>
                  <input
                    type="text"
                    value={editFormData.clientName}
                    onChange={(e) =>
                      handleInputChange("clientName", e.target.value)
                    }
                    className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    value={editFormData.clientEmail}
                    onChange={(e) =>
                      handleInputChange("clientEmail", e.target.value)
                    }
                    className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={editFormData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  />
                </div>

                {/* Type */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Type
                  </label>
                  <input
                    type="text"
                    value={editFormData.type}
                    onChange={(e) => handleInputChange("type", e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  />
                </div>

                {/* Status */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Status
                  </label>
                  <select
                    value={editFormData.status}
                    onChange={(e) =>
                      handleInputChange(
                        "status",
                        e.target.value as Registration["status"]
                      )
                    }
                    className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>

                {/* Assigned To */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Assigned To
                  </label>
                  <input
                    type="text"
                    value={editFormData.assignedTo}
                    onChange={(e) =>
                      handleInputChange("assignedTo", e.target.value)
                    }
                    className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  />
                </div>

                {/* Submitted Date */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Submitted Date
                  </label>
                  <input
                    type="date"
                    value={editFormData.submittedDate}
                    onChange={(e) =>
                      handleInputChange("submittedDate", e.target.value)
                    }
                    className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  />
                </div>

                {/* Last Updated */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Last Updated
                  </label>
                  <input
                    type="date"
                    value={editFormData.lastUpdated}
                    onChange={(e) =>
                      handleInputChange("lastUpdated", e.target.value)
                    }
                    className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Documents Section */}
              <div className="mt-5">
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Documents
                </label>
                <div className="space-y-2">
                  {editFormData.documentList.map((doc, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                    >
                      <div className="flex items-center gap-2.5">
                        <LuFileText className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {doc.name}
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          console.log("Download", doc.name);
                        }}
                        className="p-1.5 text-gray-500 hover:text-brand-500 dark:text-gray-400 dark:hover:text-brand-400 hover:bg-white dark:hover:bg-gray-800 rounded-lg transition-colors"
                        title="Download"
                      >
                        <LuDownload className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-3 p-5 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
              <button
                onClick={handleCloseEditModal}
                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveChanges}
                className="px-4 py-2 text-sm font-medium text-white bg-brand-500 hover:bg-brand-600 rounded-lg transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Registration Details Modal */}
      {isModalOpen && selectedRegistration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div
            className="relative w-full max-w-lg bg-white dark:bg-gray-900 dark:border dark:border-gray-600 rounded-xl shadow-theme-xl max-h-[85vh] overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-4 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between p-5 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
              <div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                  Registration Details - {selectedRegistration.id}
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  Complete information about this registration case
                </p>
              </div>
              <button
                onClick={handleCloseModal}
                className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              >
                <LuX className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-5 pr-4 overflow-y-auto max-h-[calc(85vh-80px)] [&::-webkit-scrollbar]:w-3 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-track]:mr-1 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-solid [&::-webkit-scrollbar-thumb]:border-transparent [&::-webkit-scrollbar-thumb]:bg-clip-padding dark:[&::-webkit-scrollbar-thumb]:bg-gray-600">
              <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                {/* Client Name */}
                <div>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Client Name
                  </label>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    {selectedRegistration.clientName}
                  </p>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Email
                  </label>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    {selectedRegistration.clientEmail}
                  </p>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Phone
                  </label>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    {selectedRegistration.phone}
                  </p>
                </div>

                {/* Type */}
                <div>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Type
                  </label>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    {selectedRegistration.type}
                  </p>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Status
                  </label>
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold ${getStatusColor(
                      selectedRegistration.status
                    )}`}
                  >
                    {formatStatus(selectedRegistration.status)}
                  </span>
                </div>

                {/* Assigned To */}
                <div>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Assigned To
                  </label>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    {selectedRegistration.assignedTo}
                  </p>
                </div>

                {/* Submitted Date */}
                <div>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Submitted Date
                  </label>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    {selectedRegistration.submittedDate}
                  </p>
                </div>

                {/* Last Updated */}
                <div>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Last Updated
                  </label>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    {selectedRegistration.lastUpdated}
                  </p>
                </div>
              </div>

              {/* Documents Section */}
              <div className="mt-5">
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-3">
                  Documents
                </label>
                <div className="space-y-2">
                  {selectedRegistration.documentList.map((doc, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <LuFileText className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {doc.name}
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          // Handle download
                          console.log("Download", doc.name);
                        }}
                        className="p-1.5 text-gray-500 hover:text-brand-500 dark:text-gray-400 dark:hover:text-brand-400 hover:bg-white dark:hover:bg-gray-800 rounded-lg transition-colors"
                        title="Download"
                      >
                        <LuDownload className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
