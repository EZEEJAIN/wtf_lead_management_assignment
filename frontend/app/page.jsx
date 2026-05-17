"use client";
import { useEffect, useState, useCallback, useMemo } from "react";
import { handleGetApiCall, handlePostApiCall } from "../utils/apiCalls";
import LeadTable from "../components/Table";
import DashboardCard from "../components/DashboardCard";
import SearchBar from "../components/SearchBar";
import StatusFilter from "../components/Filter";
import CreateLeadModal from "../components/CreateLeadModal";
import Pagination from "../components/Pagination";

function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

export default function Home() {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
console.log('leads', leads)
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    handleGetApiCall("/api/leads")
      .then((res) => {
        setLeads(res?.data ?? []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    let result = leads;

    if (status !== "All") {
      result = result.filter((elem) => elem.status === status);
    }

    if (search.trim()) {
      const query = search.toLowerCase();
      result = result.filter(
        (elem) =>
          elem.full_name?.toLowerCase().includes(query) ||
          elem.email?.toLowerCase().includes(query) ||
          elem.phone?.includes(query)||
          elem.assigned_to?.includes(query)||
          elem.source?.includes(query)
      );
    }

    return result;
  }, [search, status, leads]);

  const debouncedSearch = useMemo(() => {
    return debounce((value) => {
      setSearch(value);
      setCurrentPage(1);
    }, 200);
  }, []);

  const handleCreateLead = async (formData) => {
    try {
      const res = await handlePostApiCall("/api/leads", formData);
      if (res.status) {
        setLeads((prev) => [res.data, ...prev]);
      }
    } catch (error) {
      console.error("Failed to create lead:", error);
    }
  };

  // Pagination logic
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedLeads = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filtered.slice(start, start + itemsPerPage);
  }, [filtered, currentPage, itemsPerPage]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">
      <div className="flex items-center justify-between border-b pb-5">
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-1">
            WTF Gyms
          </p>
          <h1 className="text-2xl font-bold text-black">Lead Management</h1>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-black cursor-pointer text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-black/90 flex items-center gap-2"
        >
          Add Lead
        </button>
      </div>

      <DashboardCard leads={leads} loading={loading} />

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold text-black">All Leads</h2>
          </div>
          <div className="flex items-center gap-2">
            <SearchBar onSearch={debouncedSearch} />
            <StatusFilter status={status} setStatus={setStatus} />
          </div>
        </div>

        <LeadTable leads={paginatedLeads} loading={loading} />

        {!loading && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </div>

      <CreateLeadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateLead}
      />
    </div>
  );
}
