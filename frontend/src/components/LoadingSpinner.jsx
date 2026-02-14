import React from "react";



export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-6">
      {/* Spinner */}
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />

      {/* Text */}
      <p className="text-sm text-gray-600">
        Analyzing document, please wait...
      </p>
    </div>
  );
}
