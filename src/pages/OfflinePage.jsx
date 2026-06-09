import React from "react";

const OfflinePage = () => {
  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gray-100">
      <h1 className="text-3xl font-bold text-red-600 mb-3">
        ⚠ No Internet Connection
      </h1>

      <p className="text-gray-600 text-center max-w-md">
        You are not connected to the internet.  
        Please check your network connection and try again.
      </p>

      <button
        onClick={() => window.location.reload()}
        className="mt-5 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Retry
      </button>
    </div>
  );
};

export default OfflinePage;
