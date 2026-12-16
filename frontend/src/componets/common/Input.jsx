import React from "react";

function Input(
  { label = "", type = "text", placeholder = "", className = "", ...props },
  ref,
) {
  return (
    <div className="w-full">
      {label && (
        <label className="mb-2 block text-sm font-medium text-[#284B63]">
          {label}
        </label>
      )}

      <input
        type={type}
        placeholder={placeholder}
        ref={ref}
        className={`w-full rounded-lg border border-[#B8DBD9] px-4 py-2.5
            text-slate-800 placeholder:text-slate-400
            focus:border-[#6B9080] focus:outline-none focus:ring-2 focus:ring-[#6B9080]/30
            disabled:cursor-not-allowed disabled:bg-slate-100
            ${className}`}
        {...props}
      />
    </div>
  );
}

export default Input;
