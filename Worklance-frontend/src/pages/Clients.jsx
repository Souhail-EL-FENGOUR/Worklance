import React, { useState } from "react";
import { 
  Plus, MoreHorizontal, Search, ChevronLeft, ChevronRight, 
  Eye, Edit2, Trash2 
} from "lucide-react";

const clientsData = [
  { id: 1, name: "Ahmed Ben", email: "ahmed@gmail.com", phone: "+212 6 12 34 56 78", projects: 3, totalPaid: "6,200 DH", img: "https://i.pravatar.cc/150?u=1" },
  { id: 2, name: "Sophie Martin", email: "sophie@gmail.com", phone: "+33 6 12 34 56 78", projects: 2, totalPaid: "3,150 DH", img: "https://i.pravatar.cc/150?u=2" },
  { id: 3, name: "Youssef El", email: "youssef@gmail.com", phone: "+212 6 98 76 54 32", projects: 1, totalPaid: "800 DH", img: "https://i.pravatar.cc/150?u=3" },
  { id: 4, name: "TechCorp", email: "contact@techcorp.com", phone: "+212 5 22 33 44 55", projects: 4, totalPaid: "12,400 DH", img: "https://i.pravatar.cc/150?u=4" },
  { id: 5, name: "Omar Khalid", email: "omar@gmail.com", phone: "+212 6 55 66 77 88", projects: 2, totalPaid: "2,010 DH", img: "https://i.pravatar.cc/150?u=5" },
];

function Clients() {
  const [openMenuId, setOpenMenuId] = useState(null);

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
            placeholder="Search clients..."
          />
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
          <Plus className="w-4 h-4" />
          Add Client
        </button>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-[2rem] border border-gray-50 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-sm font-bold text-gray-400 border-b border-gray-50">
                <th className="px-8 py-6 font-medium uppercase tracking-wider">Client</th>
                <th className="px-6 py-6 font-medium uppercase tracking-wider">Email</th>
                <th className="px-6 py-6 font-medium uppercase tracking-wider">Phone</th>
                <th className="px-6 py-6 font-medium uppercase tracking-wider text-center">Projects</th>
                <th className="px-6 py-6 font-medium uppercase tracking-wider text-center">Total Paid</th>
                <th className="px-8 py-6 font-medium uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {clientsData.map((client, index) => {
                const isLastItems = index >= clientsData.length - 2;
                return (
                  <tr key={client.id} className="hover:bg-gray-50/50 transition-all group">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <img 
                          src={client.img} 
                          alt={client.name} 
                          className="w-11 h-11 rounded-full object-cover ring-2 ring-gray-50 shadow-sm" 
                        />
                        <span className="font-bold text-gray-800">{client.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-gray-500 text-sm">{client.email}</span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-gray-500 text-sm font-medium">{client.phone}</span>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <span className="text-gray-600 font-bold text-sm bg-gray-50 px-3 py-1 rounded-lg">{client.projects}</span>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <span className="text-gray-800 font-bold text-sm">{client.totalPaid}</span>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="relative inline-block">
                        <button 
                          onClick={() => toggleMenu(client.id)}
                          className="p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 rounded-xl transition-all"
                        >
                          <MoreHorizontal className="w-5 h-5" />
                        </button>

                        {/* Action Dropdown Menu */}
                        {openMenuId === client.id && (
                          <>
                            <div className="fixed inset-0 z-20" onClick={() => setOpenMenuId(null)} />
                            <div className={`absolute right-0 w-40 bg-white border border-gray-100 rounded-xl shadow-2xl py-1.5 z-30 animate-in fade-in zoom-in duration-200 ${isLastItems ? "bottom-full mb-1" : "top-full mt-1"}`}>
                              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                <Eye className="w-4 h-4" /> View Details
                              </button>
                              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-gray-600 hover:bg-emerald-50 hover:text-emerald-600 transition-colors">
                                <Edit2 className="w-4 h-4" /> Edit Client
                              </button>
                              <div className="h-px bg-gray-50 my-1 mx-2" />
                              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-red-500 hover:bg-red-50 transition-colors">
                                <Trash2 className="w-4 h-4" /> Delete Client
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

        {/* Footer: Pagination */}
        <div className="px-8 py-6 bg-gray-50/10 border-t border-gray-50 flex items-center justify-center gap-8">
          <button className="p-2 text-gray-400 hover:text-blue-600 transition-all">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold text-sm shadow-xl shadow-blue-200">1</button>
            <button className="w-10 h-10 rounded-xl text-gray-400 hover:bg-gray-100 hover:text-gray-600 font-bold text-sm transition-all">2</button>
            <button className="w-10 h-10 rounded-xl text-gray-400 hover:bg-gray-100 hover:text-gray-600 font-bold text-sm transition-all">3</button>
          </div>
          <button className="p-2 text-gray-400 hover:text-blue-600 transition-all">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Clients;