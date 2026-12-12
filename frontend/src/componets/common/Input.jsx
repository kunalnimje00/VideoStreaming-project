import React from "react";

function Input({
    label="",
    type="text",
    placeholder="",
    className="",
    ...props
    },
    ref
){
    return(
        <div className="w-full">
            {label && (<label className="block mb-2 text-sm font-medium text-slate-700">
                {label}
                </label>
            )}
            <input type={type} 
            placeholder={placeholder}
            ref={ref}
            className={`w-full px-4 py-2.5 rounded-lg border border-slate-300
                focus:outline-none focus:ring-2 focus:ring-indigo-500
                focus:border-indigo-500 disabled:bg-slate-100
                disabled:cursor-not-allowed ${className}`}
                {...props}
            />
        </div>
    )
}

export default Input;