import React, { useState, useEffect } from "react";
import { MoreHorizontal, Eye, Edit2, Trash2, Plus, Search } from "lucide-react";

const milestonesData = [
  { id: 1, name: "Milestone 1", project: "E-commerce Website", client: "Ahmed Ben", amount: "1,400 DH", date: "10 May, 2025", status: "Paid", statusColor: "bg-emerald-50 text-emerald-600" },
  { id: 2, name: "Milestone 2", project: "E-commerce Website", client: "Ahmed Ben", amount: "1,400 DH", date: "20 May, 2025", status: "Paid", statusColor: "bg-emerald-50 text-emerald-600" },
  { id: 3, name: "Milestone 1", project: "Mobile App UI/UX", client: "Sophie Martin", amount: "1,000 DH", date: "01 May, 2025", status: "Paid", statusColor: "bg-emerald-50 text-emerald-600" },
  { id: 4, name: "Milestone 2", project: "Mobile App UI/UX", client: "Sophie Martin", amount: "1,000 DH", date: "15 May, 2025", status: "Paid", statusColor: "bg-emerald-50 text-emerald-600" },
  { id: 5, name: "Milestone 3", project: "Mobile App UI/UX", client: "Sophie Martin", amount: "1,000 DH", date: "30 May, 2025", status: "Pending", statusColor: "bg-orange-50 text-orange-400" },
];

function Milestones() {
  const [openMenuId, setOpenMenuId] = useState(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const toggleMenu = (id) => {
    setOpenMenuId(openMenuId === id ? null : id);
  };

  return (
    <div className="space-y-6">
      {/* Header: Search & Add Button */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative w-80">
          <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </span>
          <input
            type="text"
            className="block w-full pl-11 pr-4 py-2.5 bg-white border border-gray-100 rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/5 focus:border-blue-500 transition-all"
            placeholder="Search milestones..."
          />
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
          <Plus className="w-4 h-4" />
          New Milestone
        </button>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-[2rem] border border-gray-50 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-sm font-bold text-gray-400 border-b border-gray-50">
                <th className="px-8 py-6 font-medium">Milestone</th>
                <th className="px-6 py-6 font-medium">Project</th>
                <th className="px-6 py-6 font-medium text-center">Amount</th>
                <th className="px-6 py-6 font-medium">Due Date</th>
                <th className="px-6 py-6 font-medium text-center">Status</th>
                <th className="px-8 py-6 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {milestonesData.map((m, index) => {
                const isLastItems = index >= milestonesData.length - 2;
                return (
                  <tr key={m.id} className="hover:bg-gray-50/50 transition-all group">
                    <td className="px-8 py-6">
                      <span className="font-bold text-gray-800 text-sm">{m.name}</span>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex flex-col">
                        <span className="text-gray-800 text-sm font-bold">{m.project}</span>
                        <span className="text-gray-400 text-[11px] font-medium">{m.client}</span>
                      </div>
                    </td>
                    <td className="px-6 py-6 font-bold text-gray-800 text-sm text-center">
                      {m.amount}
                    </td>
                    <td className="px-6 py-6 text-gray-500 text-sm font-medium">
                      {m.date}
                    </td>
                    <td className="px-6 py-6 text-center">
                      <span className={`px-3 py-1 rounded-lg text-[11px] font-bold ${m.statusColor}`}>
                        {m.status}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="relative inline-block">
                        <button 
                          onClick={() => toggleMenu(m.id)}
                          className="p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 rounded-xl transition-all"
                        >
                          <MoreHorizontal className="w-5 h-5" />
                        </button>
                        {openMenuId === m.id && (
                          <>
                            <div className="fixed inset-0 z-20" onClick={() => setOpenMenuId(null)} />
                            <div className={`absolute right-0 w-40 bg-white border border-gray-100 rounded-xl shadow-2xl py-1.5 z-30 animate-in fade-in zoom-in duration-200 ${isLastItems ? "bottom-full mb-1" : "top-full mt-1"}`}>
                              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                <Eye className="w-4 h-4" /> View Details
                              </button>
                              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-gray-600 hover:bg-emerald-50 hover:text-emerald-600 transition-colors">
                                <Edit2 className="w-4 h-4" /> Edit
                              </button>
                              <div className="h-px bg-gray-50 my-1 mx-2" />
                              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-red-500 hover:bg-red-50 transition-colors">
                                <Trash2 className="w-4 h-4" /> Delete
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Section */}
      <div className="flex flex-col md:flex-row gap-6 items-stretch">
        {/* Overall Progress Card */}
        <div className="flex-[2] bg-white rounded-[2rem] border border-gray-50 shadow-sm p-8 flex flex-col justify-center">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-600 text-xs uppercase tracking-wider">Overall Progress</h3>
            <span className="font-bold text-gray-800 text-lg">68%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
            <div 
              className="h-full bg-blue-600 rounded-full transition-all duration-1000 ease-out" 
              style={{ width: animated ? "68%" : "0%" }}
            />
          </div>
        </div>

        {/* Stats Card */}
        <div className="flex-1 bg-white rounded-[2rem] border border-gray-50 shadow-sm p-8 flex items-center justify-center">
           <div className="grid grid-cols-3 gap-8 w-full text-center">
              <div className="flex flex-col gap-1.5">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Total Milestones</p>
                <p className="text-3xl font-bold text-gray-800">5</p>
              </div>
              <div className="flex flex-col gap-1.5 border-x border-gray-50 px-4">
                <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest whitespace-nowrap">Paid</p>
                <p className="text-3xl font-bold text-blue-600">4</p>
              </div>
              <div className="flex flex-col gap-1.5">
                <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest whitespace-nowrap">Pending</p>
                <p className="text-3xl font-bold text-blue-800">1</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

export default Milestones;
