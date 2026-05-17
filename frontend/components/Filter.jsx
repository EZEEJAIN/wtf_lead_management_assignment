import React from "react";

const options = [
  "All",
  "New",
  "Contacted",
  "Visit Scheduled",
  "Closed",
  "Lost",
];

export default function StatusFilter({ status, setStatus }) {
  console.log('status',status)
  return (
    <select
      value={status}
      onChange={(e) => setStatus(e.target.value)}
      className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:border-gray-400 text-black"
    >
      {options &&
        options.length > 0 &&
        options.map((s) => <option key={s}>{s}</option>)}
    </select>
  );
}
