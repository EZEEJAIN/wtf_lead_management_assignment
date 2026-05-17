import React from "react";

function todayCount(leads) {
  const today = new Date().toDateString();
  return leads.filter((l) => new Date(l.created_at).toDateString() === today)
    .length;
}

function bySource(leads) {
  return new Set(leads.map((l) => l.source)).size;
}

export default function DashboardCard({ leads, loading }) {
  if (loading) return null;

  const stats = [
    { label: "Total leads", value: leads.length },
    { label: "Today's leads", value: todayCount(leads) },
    { label: "Leads by status", value: leads.length },
    { label: "Leads by source", value: bySource(leads) },
  ];

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
      {stats &&
        stats.length > 0 &&
        stats.map(({ label, value }) => (
          <div
            key={label}
            className="border border-gray-200 rounded-xl px-5 py-4"
          >
            <p className="text-2xl font-bold text-black">{value}</p>
            <p className="text-xs text-gray-400 mt-1">{label}</p>
          </div>
        ))}
    </div>
  );
}
