import React from "react";


export default function ErrorBanner({ message }) {
  if (!message) return null;

  return (
    <div className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-800">
      <p className="font-medium">Error</p>
      <p className="text-sm mt-1">{message}</p>
    </div>
  );
}
