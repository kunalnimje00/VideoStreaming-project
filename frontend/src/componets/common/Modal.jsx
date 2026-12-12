import React from "react";
import { X } from "lucide-react";

function Modal({
    isOpen=false,
    onClose,
    children,
    title="",
    className="",
    showCloseButton= true,
    ...props
})
{
    if(!isOpen) return null;
    return(
        
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={onClose}
        >
            <div
                className={`relative w-full max-w-md rounded-xl bg-white p-6 shadow-xl ${className}`}
                onClick={(e) => e.stopPropagation()}
                {...props}
            >
                <div className="mb-4 flex items-center justify-between">
                    {title && (
                        <h2 className="text-xl font-semibold text-slate-800">
                            {title}
                        </h2>
                    )}

                    {showCloseButton && (
                        <button
                            type="button"
                            onClick={onClose}
                            className="ml-auto rounded-lg p-1 text-slate-500 hover:bg-slate-100"
                        >
                            <X size={20} />
                        </button>
                    )}
                </div>

                {children}
            </div>
        </div>
    )
}
export default Modal;