import React, { useState } from "react";

export default function CreateLeadModal({ isOpen, onClose, onCreate }) {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    source: "",
    status: "New",
    assigned_to: "",
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreate(formData);
    onClose();
    setFormData({
      full_name: "",
      email: "",
      phone: "",
      source: "",
      status: "New",
      assigned_to: "",
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-black">Create New Lead</h2>
          <button onClick={onClose} className="text-black hover:text-black">
            
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-black tracking-wider mb-1">Full Name</label>
            <input
              type="text"
              name="full_name"
              required
              value={formData.full_name}
              onChange={handleChange}
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-3 text-black focus:outline-none focus:border-black"
              placeholder="Eg. Ezee"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-black tracking-wider mb-1">Email</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-3 text-black focus:outline-none focus:border-black"
                placeholder="ezee@example.com"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-black tracking-wider mb-1">Phone</label>
              <input
                type="text"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-3 text-black focus:outline-none focus:border-black"
                placeholder="9876543210"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-black tracking-wider mb-1">Source</label>
            <input
              type="text"
              name="source"
              required
              value={formData.source}
              onChange={handleChange}
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-3 text-black focus:outline-none focus:border-black"
              placeholder="Eg. Google, Referral"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-black tracking-wider mb-1">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-3 text-black focus:outline-none focus:border-black"
              >
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Visit Scheduled">Visit Scheduled</option>
                <option value="Closed">Closed</option>
                <option value="Lost">Lost</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-black tracking-wider mb-1">Assigned To</label>
              <input
                type="text"
                name="assigned_to"
                required
                value={formData.assigned_to}
                onChange={handleChange}
                className="w-full text-sm border border-gray-200 rounded-lg px-3 py-3 text-black focus:outline-none focus:border-black"
                placeholder="Staff name"
              />
            </div>
          </div>
          <div className="pt-4 flex gap-3">
            
            <button
              type="submit"
              className="flex-1 cursor-pointer px-4 py-3 bg-black text-white rounded-lg text-sm font-semibold hover:bg-black/90"
            >
              Create Lead
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
