import React from "react";

export default function LeadTable({ leads, loading }) {
  if (loading) {
    return (
      <div className="space-y-2">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-10 bg-gray-50 rounded animate-pulse" />
        ))}
      </div>
    );
  }

  if (leads.length === 0) {
    return <p className="text-sm text-gray-400 py-12 text-center">No record found.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-black">
        <thead>
          <tr className="">
            {["Name", "Email", "Phone", "Source", "Status", "Assigned to", "Created At"].map(col => (
              <th key={col} className="text-left text-xs font-bold text-black pb-3 pr-6 whitespace-nowrap">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="">
          {leads && leads.length && leads.map((elem, i) => (
            <tr key={elem.id || i} className="group">
              <td className="py-3 pr-6 font-medium text-black whitespace-nowrap">{elem.full_name}</td>
              <td className="py-3 pr-6 text-black">{elem.email}</td>
              <td className="py-3 pr-6 text-black whitespace-nowrap">{elem.phone}</td>
              <td className="py-3 pr-6 text-black whitespace-nowrap">{elem.source}</td>
              <td className="py-3 pr-6">
                <span className="text-xs font-medium text-black">
                  {elem.status}
                </span>
              </td>
              <td className="py-3 pr-6 text-black whitespace-nowrap">{elem.assigned_to}</td>
              <td className="py-3 text-black whitespace-nowrap">
                {elem.created_at ? elem.created_at : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
