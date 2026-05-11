import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  Plus, Search, MoreHorizontal, Eye, Edit2, Trash2, 
  ChevronLeft, ChevronRight 
} from "lucide-react";

const projectsData = [
  { id: 1, name: "E-commerce Website", client: "Ahmed Ben", status: "In Progress", budget: "4,300 DH", deadline: "20 May, 2025", progress: 60, statusColor: "bg-emerald-50 text-emerald-600", barColor: "bg-blue-600", textColor: "text-blue-600" },
  { id: 2, name: "Mobile App UI/UX", client: "Sophie Martin", status: "Review", budget: "3,000 DH", deadline: "15 May, 2025", progress: 80, statusColor: "bg-orange-50 text-orange-500", barColor: "bg-blue-600", textColor: "text-blue-600" },
  { id: 3, name: "Branding Design", client: "Youssef El", status: "Completed", budget: "800 DH", deadline: "05 May, 2025", progress: 100, statusColor: "bg-emerald-50 text-emerald-600", barColor: "bg-emerald-500", textColor: "text-emerald-500" },
  { id: 4, name: "Dashboard Development", client: "TechCorp", status: "In Progress", budget: "5,000 DH", deadline: "30 May, 2025", progress: 70, statusColor: "bg-orange-50 text-orange-400", barColor: "bg-blue-600", textColor: "text-blue-600" },
  { id: 5, name: "Landing Page Design", client: "Omar Khalid", status: "Pending", budget: "1,200 DH", deadline: "10 Jun, 2025", progress: 10, statusColor: "bg-orange-50 text-orange-400", barColor: "bg-red-500", textColor: "text-red-500" },
];

function Projects() {
  const [openMenuId, setOpenMenuId] = useState(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    // Trigger animation after a small delay to ensure mounting is complete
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
            placeholder="Search projects..."
          />
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
          <Plus className="w-4 h-4" />
          New Project
        </button>
      </div>

      {/* Projects Table Card */}
      <div className="bg-white rounded-[2rem] border border-gray-50 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-sm font-bold text-gray-400 border-b border-gray-50">
                <th className="px-8 py-6 font-medium">Project</th>
                <th className="px-6 py-6 font-medium">Client</th>
                <th className="px-6 py-6 font-medium">Status</th>
                <th className="px-6 py-6 font-medium text-center">Budget</th>
                <th className="px-6 py-6 font-medium">Deadline</th>
                <th className="px-6 py-6 font-medium">Progress</th>
                <th className="px-8 py-6 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {projectsData.map((project, index) => {
                const isLastItems = index >= projectsData.length - 2;
                return (
                  <tr key={project.id} className="hover:bg-gray-50/50 transition-all group">
                    <td className="px-8 py-6">
                      <Link 
                        to={`/projects/${project.id}`}
                        className="font-bold text-gray-800 text-sm hover:text-blue-600 transition-colors"
                      >
                        {project.name}
                      </Link>
                    </td>
                    <td className="px-6 py-6">
                      <span className="text-gray-500 text-sm font-medium">{project.client}</span>
                    </td>
                    <td className="px-6 py-6">
                      <span className={`px-3 py-1 rounded-lg text-[11px] font-bold ${project.statusColor}`}>
                        {project.status}
                      </span>
                    </td>
                    <td className="px-6 py-6 text-center">
                      <span className="text-gray-800 font-bold text-sm">{project.budget}</span>
                    </td>
                    <td className="px-6 py-6">
                      <span className="text-gray-500 text-sm font-medium">{project.deadline}</span>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-3 w-32">
                        <div className="flex-1 bg-gray-100 rounded-full h-1.5 overflow-hidden">
                          <div 
                            className={`h-full ${project.barColor} rounded-full transition-all duration-1000 ease-out`} 
                            style={{ width: animated ? `${project.progress}%` : "0%" }} 
                          />
                        </div>
                        <span className={`text-[11px] font-bold ${project.textColor} w-8`}>
                          {animated ? project.progress : 0}%
                        </span>
                      </div>
                    </td>
                  <td className="px-8 py-6 text-right">
                    <div className="relative inline-block">
                      <button 
                        onClick={() => toggleMenu(project.id)}
                        className="p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 rounded-xl transition-all"
                      >
                        <MoreHorizontal className="w-5 h-5" />
                      </button>

                      {/* Action Dropdown */}
                      {openMenuId === project.id && (
                        <>
                          <div className="fixed inset-0 z-20" onClick={() => setOpenMenuId(null)} />
                          <div className={`absolute right-0 w-40 bg-white border border-gray-100 rounded-xl shadow-2xl py-1.5 z-30 animate-in fade-in zoom-in duration-200 ${isLastItems ? "bottom-full mb-1" : "top-full mt-1"}`}>
                            <button className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                              <Eye className="w-4 h-4" /> View Details
                            </button>
                            <button className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-gray-600 hover:bg-emerald-50 hover:text-emerald-600 transition-colors">
                              <Edit2 className="w-4 h-4" /> Edit Project
                            </button>
                            <div className="h-px bg-gray-50 my-1 mx-2" />
                            <button className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-red-500 hover:bg-red-50 transition-colors">
                              <Trash2 className="w-4 h-4" /> Delete Project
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

export default Projects;
