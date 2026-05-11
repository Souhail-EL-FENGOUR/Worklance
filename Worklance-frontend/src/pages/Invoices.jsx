import React from "react";
import { Receipt, Plus } from "lucide-react";

function Invoices() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Invoices</h1>
          <p className="text-gray-500 mt-1">Create and manage invoices for your clients.</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-sm">
          <Plus className="w-5 h-5" />
          Create Invoice
        </button>
      </div>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-20 text-center">
          <Receipt className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-gray-900 font-bold">Billing History</h3>
          <p className="text-gray-500 text-sm mt-1">Your generated invoices will appear here.</p>
        </div>
      </div>
    </div>
  );
}

export default Invoices;
