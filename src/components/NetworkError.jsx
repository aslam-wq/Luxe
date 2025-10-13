// components/NetworkError.jsx
import React from "react";

export default function NetworkError({ onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white">
      <h1 className="text-3xl font-semibold mb-4">Network Error</h1>
      <p className="text-gray-400 mb-6">
        Unable to connect to the server. Please check your internet connection.
      </p>
      <button
        onClick={onRetry}
        className="px-6 py-2 bg-red-500 rounded-md hover:bg-red-600 transition"
      >
        Retry
      </button>
    </div>
  );
}
