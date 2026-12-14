import React from "react";

const variants = {
  primary: "bg-blue-500 text-white hover:bg-blue-900",
  secondary: "bg-gray-200 text-black hover:bg-gray-300",
};

function Button({ variant = "primary", onClick, children }) {
  return (
    <div className="px-2">
      <button
        type="button"
        onClick={onClick}
        className={`px-2 py-2 rounded-lg cursor-pointer ${variants[variant]}`}
      >
        {children}
      </button>
    </div>
  );
}

export default Button;
