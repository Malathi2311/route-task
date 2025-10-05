import React from "react";

function Toast({ message, onClose }) {
  if (!message) return null;
  return (
    <div className="fixed top-6 right-6 z-50 max-w-sm">
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative shadow">
        <strong className="font-bold">Notice: </strong>
        <span className="block sm:inline">{message}</span>
        <span
          className="absolute top-0 bottom-0 right-0 px-4 py-3 cursor-pointer"
          onClick={onClose}
        >
          ×
        </span>
      </div>
    </div>
  );
}

export default Toast;
