import React from "react";
import { Settings as SettingsIcon, User, Bell, Shield, Wallet } from "lucide-react";

function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-500 mt-1">Manage your account preferences and application settings.</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="divide-y divide-gray-100">
          {[
            { icon: User, label: "Profile Information", desc: "Update your name, bio and profile picture" },
            { icon: Bell, label: "Notifications", desc: "Configure how you receive alerts and updates" },
            { icon: Shield, label: "Security & Password", desc: "Keep your account secure with MFA and strong passwords" },
            { icon: Wallet, label: "Billing & Plans", desc: "Manage your subscription and payment methods" },
          ].map((item, i) => (
            <div key={i} className="p-6 hover:bg-gray-50 cursor-pointer transition-colors flex items-center gap-4">
              <div className="p-3 bg-gray-100 rounded-xl text-gray-600">
                <item.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900">{item.label}</h4>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
              <button className="text-blue-600 font-semibold text-sm">Configure</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Settings;
