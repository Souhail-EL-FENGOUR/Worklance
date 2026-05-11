import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  MoreHorizontal, Plus, Search, Eye, Edit2, Trash2,
  LayoutDashboard, Flag, Receipt, CreditCard, ShieldCheck, Files,
  ChevronRight
} from "lucide-react";

// Mock data for the specific project
const projectInfo = {
  id: 1,
  name: "E-commerce Website",
  client: "Ahmed Ben",
  budget: "4,300 DH",
  deadline: "20 May, 2025",
  progress: 60,
  status: "In Progress",
  statusColor: "bg-emerald-50 text-emerald-600"
};

const tabs = [
  { id: "overview", name: "Overview", icon: LayoutDashboard },
  { id: "milestones", name: "Milestones", icon: Flag },
  { id: "invoices", name: "Invoices", icon: Receipt },
  { id: "payments", name: "Payments", icon: CreditCard },
  { id: "proofs", name: "Proofs", icon: ShieldCheck },
  { id: "files", name: "Files", icon: Files },
];

const milestonesData = [
  { id: 1, name: "Milestone 1", description: "UI/UX Design", amount: "2,000 DH", date: "10 May, 2025", status: "Paid", paid: "2,000 DH", statusColor: "bg-emerald-50 text-emerald-600" },
  { id: 2, name: "Milestone 2", description: "Frontend Development", amount: "2,000 DH", date: "20 May, 2025", status: "Paid", paid: "2,000 DH", statusColor: "bg-emerald-50 text-emerald-600" },
  { id: 3, name: "Milestone 3", description: "Backend Development", amount: "1,500 DH", date: "30 May, 2025", status: "Pending", paid: "0 DH", statusColor: "bg-orange-50 text-orange-400" },
  { id: 4, name: "Milestone 4", description: "Final Delivery", amount: "500 DH", date: "05 Jun, 2025", status: "Pending", paid: "0 DH", statusColor: "bg-orange-50 text-orange-400" },
];

function ProjectDetails() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("milestones");
  const [animated, setAnimated] = useState(false);
  const [openMenuId, setOpenMenuId] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const renderTabContent = () => {
    switch (activeTab) {
      case "milestones":
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Milestones Table */}
            <div className="bg-white rounded-[2rem] border border-gray-50 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-sm font-bold text-gray-400 border-b border-gray-50">
                      <th className="px-8 py-6 font-medium">Milestone</th>
                      <th className="px-6 py-6 font-medium">Description</th>
                      <th className="px-6 py-6 font-medium">Amount</th>
                      <th className="px-6 py-6 font-medium">Due Date</th>
                      <th className="px-6 py-6 font-medium text-center">Status</th>
                      <th className="px-6 py-6 font-medium text-center">Paid</th>
                      <th className="px-8 py-6 font-medium text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {milestonesData.map((m) => (
                      <tr key={m.id} className="hover:bg-gray-50/50 transition-all group">
                        <td className="px-8 py-6 font-bold text-gray-800 text-sm">{m.name}</td>
                        <td className="px-6 py-6 text-gray-500 text-sm font-medium">{m.description}</td>
                        <td className="px-6 py-6 font-bold text-gray-800 text-sm">{m.amount}</td>
                        <td className="px-6 py-6 text-gray-500 text-sm font-medium">{m.date}</td>
                        <td className="px-6 py-6 text-center">
                          <span className={`px-3 py-1 rounded-lg text-[11px] font-bold ${m.statusColor}`}>
                            {m.status}
                          </span>
                        </td>
                        <td className="px-6 py-6 font-bold text-gray-800 text-sm text-center">{m.paid}</td>
                        <td className="px-8 py-6 text-right relative">
                           <button className="p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 rounded-xl transition-all">
                              <MoreHorizontal className="w-5 h-5" />
                           </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Project Progress & Payment Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-[2rem] border border-gray-50 shadow-sm p-8 flex flex-col justify-center">
                <h3 className="font-bold text-gray-600 text-sm mb-6">Project Progress</h3>
                <div className="flex items-center gap-4">
                  <div className="flex-1 bg-gray-100 rounded-full h-3 overflow-hidden">
                    <div 
                      className="h-full bg-blue-600 rounded-full transition-all duration-1000 ease-out" 
                      style={{ width: animated ? "60%" : "0%" }}
                    />
                  </div>
                  <span className="font-bold text-gray-800 text-lg">60%</span>
                </div>
              </div>

              <div className="bg-white rounded-[2rem] border border-gray-50 shadow-sm p-8">
                <h3 className="font-bold text-gray-600 text-sm mb-6">Payment Summary</h3>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Paid</p>
                    <p className="text-xl font-bold text-gray-800">4,000 DH</p>
                  </div>
                  <div className="space-y-1 border-x border-gray-50">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Remaining</p>
                    <p className="text-xl font-bold text-gray-800">2,000 DH</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total</p>
                    <p className="text-xl font-bold text-gray-800">6,000 DH</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="bg-white rounded-[2rem] border border-gray-50 shadow-sm p-20 text-center animate-in fade-in duration-500">
            <p className="text-gray-400 font-medium">Content for {activeTab} will be displayed here.</p>
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Breadcrumbs & Tabs */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-gray-800">{projectInfo.name}</h1>
            <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
              <Link to="/projects" className="hover:text-blue-600 transition-colors">Projects</Link>
              <ChevronRight className="w-3 h-3" />
              <span className="text-blue-600">{projectInfo.name}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
              <Plus className="w-4 h-4" />
              Add Milestone
            </button>
            <button className="p-2.5 text-gray-400 bg-white border border-gray-100 rounded-xl hover:text-gray-600 transition-all">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-8 border-b border-gray-50 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-4 text-sm font-bold transition-all relative whitespace-nowrap ${
                activeTab === tab.id ? "text-blue-600" : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {tab.name}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Dynamic Tab Content */}
      <div className="min-h-[400px]">
        {renderTabContent()}
      </div>
    </div>
  );
}

export default ProjectDetails;
