import React from "react";
import { Files as FilesIcon, Upload } from "lucide-react";

function Files() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Files</h1>
          <p className="text-gray-500 mt-1">Access and manage all project-related documents.</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-sm">
          <Upload className="w-5 h-5" />
          Upload File
        </button>
      </div>
      <div className="bg-white p-12 rounded-2xl border border-gray-100 shadow-sm text-center">
        <FilesIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
        <h3 className="text-gray-900 font-bold">Empty Vault</h3>
        <p className="text-gray-500 text-sm mt-1">Securely store your project assets and client documents.</p>
      </div>
    </div>
  );
}

export default Files;
