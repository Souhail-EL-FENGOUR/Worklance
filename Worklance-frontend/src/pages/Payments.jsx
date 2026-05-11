import React from "react";
import { CreditCard, DollarSign } from "lucide-react";

function Payments() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Payments</h1>
          <p className="text-gray-500 mt-1">Monitor your earnings and transaction history.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-sm font-medium">Pending Payments</p>
          <h3 className="text-2xl font-bold text-gray-900 mt-1">$1,250.00</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-sm font-medium">Received this month</p>
          <h3 className="text-2xl font-bold text-gray-900 mt-1">$3,400.00</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-sm font-medium">Total Revenue</p>
          <h3 className="text-2xl font-bold text-gray-900 mt-1">$45,820.00</h3>
        </div>
      </div>
      <div className="bg-white p-12 rounded-2xl border border-gray-100 shadow-sm text-center">
        <CreditCard className="w-12 h-12 text-gray-300 mx-auto mb-4" />
        <h3 className="text-gray-900 font-bold">No transactions yet</h3>
        <p className="text-gray-500 text-sm mt-1">Payments from your clients will be listed here once processed.</p>
      </div>
    </div>
  );
}

export default Payments;
