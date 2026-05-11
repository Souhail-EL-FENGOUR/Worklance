import React, { useState } from "react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";
import { Users, FolderKanban, TrendingUp, TrendingDown, CreditCard, ChevronDown } from "lucide-react";

// --- Data ---
const revenueData = [
  { date: "1 May",  value: 8000 },
  { date: "8 May",  value: 10000 },
  { date: "15 May", value: 16200 },
  { date: "22 May", value: 14000 },
  { date: "29 May", value: 18500 },
];

const projectsDonut = [
  { name: "Completed", value: 6,  color: "#22d3ee" },
  { name: "In Progress", value: 7, color: "#6366f1" },
  { name: "Review",     value: 2,  color: "#a78bfa" },
  { name: "Pending",    value: 2,  color: "#fbbf24" },
];

const recentProjects = [
  { name: "E-commerce Website",    client: "Ahmed Ben",   status: "In Progress", deadline: "20 May, 2025", statusColor: "text-blue-500 bg-blue-50" },
  { name: "Mobile App UI/UX",      client: "Sophie Martin", status: "Review",   deadline: "15 May, 2025", statusColor: "text-orange-500 bg-orange-50" },
  { name: "Branding Design",       client: "Youssef El",  status: "Completed",  deadline: "05 May, 2025", statusColor: "text-emerald-500 bg-emerald-50" },
  { name: "Dashboard Development", client: "TechCorp",    status: "In Progress", deadline: "30 May, 2025", statusColor: "text-blue-500 bg-blue-50" },
];

const recentPayments = [
  { name: "Ahmed Ben",    sub: "Milestone 2 Payment", amount: "+2,000 DH", date: "May 10, 2025", status: "Paid",    statusColor: "text-emerald-500" },
  { name: "Sophie Martin", sub: "Milestone 2 Payment", amount: "+1,500 DH", date: "May 06, 2025", status: "Paid",   statusColor: "text-emerald-500" },
  { name: "Youssef El",   sub: "Final Payment",        amount: "+800 DH",   date: "May 06, 2025", status: "Pending", statusColor: "text-orange-500" },
  { name: "Fatima Zahra",  sub: "Logo Design",         amount: "+1,200 DH", date: "May 04, 2025", status: "Paid",    statusColor: "text-emerald-500" },
];

// --- Custom Tooltip for Area Chart ---
const RevenueTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900 text-white text-xs rounded-xl px-3 py-2 shadow-lg">
        <p className="font-bold text-sm">{payload[0].value.toLocaleString()} DH</p>
        <p className="text-gray-400">{label}</p>
      </div>
    );
  }
  return null;
};

// --- Stat Card ---
function StatCard({ label, value, icon: Icon, iconBg, iconColor, change, changeUp }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-gray-400 font-medium mb-1">{label}</p>
          <h2 className="text-2xl font-bold text-gray-800">{value}</h2>
        </div>
        <div className={`w-11 h-11 ${iconBg} rounded-xl flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
      </div>
      <div className={`flex items-center gap-1 text-xs font-medium ${changeUp ? "text-emerald-500" : "text-red-500"}`}>
        {changeUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
        <span>{change} from last month</span>
      </div>
    </div>
  );
}

// --- Main Dashboard ---
function Dashboard() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filter, setFilter] = useState("This Month");
  const total = projectsDonut.reduce((s, d) => s + d.value, 0);

  return (
    <div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Clients"    value="23"         icon={Users}        iconBg="bg-orange-50"  iconColor="text-orange-500"  change="+12%" changeUp />
        <StatCard label="Total Projects"   value="17"         icon={FolderKanban} iconBg="bg-cyan-50"    iconColor="text-cyan-500"    change="+8%"  changeUp />
        <StatCard label="Total Revenue"    value="24,560 DH"  icon={CreditCard}   iconBg="bg-teal-50"    iconColor="text-teal-500"    change="+15%" changeUp />
        <StatCard label="Pending Payments" value="6,240 DH"   icon={CreditCard}   iconBg="bg-red-50"     iconColor="text-red-400"     change="-7%"  changeUp={false} />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">

        {/* Revenue Area Chart */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-gray-900">Revenue Overview</h3>
            <div className="relative">
              <button 
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="flex items-center gap-1 text-xs text-gray-500 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition-colors"
              >
                {filter} <ChevronDown className={`w-3 h-3 transition-transform ${isFilterOpen ? "rotate-180" : ""}`} />
              </button>
              
              {isFilterOpen && (
                <div className="absolute right-0 mt-1 w-32 bg-white border border-gray-100 rounded-lg shadow-lg py-1 z-10">
                  {["This Week", "This Month", "This Year"].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => {
                        setFilter(opt);
                        setIsFilterOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false}
                tickFormatter={v => `${v / 1000}k`} />
              <Tooltip content={<RevenueTooltip />} cursor={{ stroke: "#6366f1", strokeWidth: 1, strokeDasharray: "4 4" }} />
              <Area
                type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={2.5}
                fill="url(#revenueGrad)" dot={{ r: 4, fill: "#fbbf24", stroke: "#fff", strokeWidth: 2 }}
                activeDot={{ r: 6, fill: "#6366f1" }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Projects Donut Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="font-bold text-gray-900 mb-4">Projects Overview</h3>
          <div className="flex items-center gap-4">
            <div className="relative flex-shrink-0">
              <PieChart width={140} height={140}>
                <Pie
                  data={projectsDonut} cx={65} cy={65}
                  innerRadius={46} outerRadius={66}
                  paddingAngle={3} dataKey="value" startAngle={90} endAngle={-270}
                >
                  {projectsDonut.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-bold text-gray-900">{total}</span>
                <span className="text-xs text-gray-400">Projects</span>
              </div>
            </div>
            <div className="space-y-2.5 flex-1">
              {projectsDonut.map((d, i) => {
                const pct = Math.round((d.value / total) * 100);
                return (
                  <div key={i} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: d.color }} />
                      <span className="text-gray-600">{d.name}</span>
                    </div>
                    <span className="text-gray-500 font-medium">{d.value} ({pct}%)</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* New filled space section */}
          <div className="mt-8 pt-6 border-t border-gray-50 grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Next Milestone</p>
              <p className="text-sm font-bold text-gray-800 truncate">UI Design Review</p>
              <p className="text-xs text-blue-500 font-medium">Tomorrow, 10:00 AM</p>
            </div>
            <div className="space-y-1 text-right">
              <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Success Rate</p>
              <p className="text-sm font-bold text-gray-800">94.2%</p>
              <p className="text-xs text-emerald-500 font-medium">+2.4% this week</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">

        {/* Recent Projects */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900">Recent Projects</h3>
            <button className="text-blue-500 text-xs font-semibold hover:underline">View all</button>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-gray-400 border-b border-gray-100">
                <th className="pb-3 font-medium text-left">Project</th>
                <th className="pb-3 font-medium text-left">Client</th>
                <th className="pb-3 font-medium text-left">Status</th>
                <th className="pb-3 font-medium text-left">Deadline</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentProjects.map((p, i) => (
                <tr key={i}>
                  <td className="py-3 font-medium text-gray-700">{p.name}</td>
                  <td className="py-3 text-gray-500">{p.client}</td>
                  <td className="py-3">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${p.statusColor}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="py-3 text-gray-400 text-xs">{p.deadline}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recent Payments */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900">Recent Payments</h3>
            <button className="text-blue-500 text-xs font-semibold hover:underline">View all</button>
          </div>
          <div className="space-y-4">
            {recentPayments.map((p, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold text-sm flex-shrink-0">
                  {p.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">{p.name}</p>
                  <p className="text-xs text-gray-400 truncate">{p.sub}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-bold text-emerald-500">{p.amount}</p>
                  <div className="flex items-center justify-end gap-1.5 mt-0.5">
                    <span className={`text-xs font-medium ${p.statusColor}`}>{p.status}</span>
                    <span className="text-xs text-gray-400">{p.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;