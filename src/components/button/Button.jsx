import React from "react";

const variants = {
  primary: "bg-blue-500 text-white font-medium hover:bg-blue-900 w-30",
  secondary: "bg-gray-200 text-black hover:bg-gray-300",
  success: "bg-green-600 text-white hover:bg-green-400 hover:text-black",
  remove: "bg-red-600 hover:bg-red-400",
};

function Button({ variant = "primary", className = "", onClick, children }) {
  return (
    <div className="px-2">
      <button
        type="button"
        onClick={onClick}
        className={`px-2 py-2 rounded-lg cursor-pointer ${variants[variant] ?? variants.primary} ${className}`}
      >
        {children}
      </button>
    </div>
  );
}

export default Button;
