import React from "react";
import { LoaderCircle } from "lucide-react";

function Loader({
    size=24,
    color="text-indigo-600",
    text="",
    fullScreen= false,
    className=""
})

{
    return(
        <div className={`flex items-center justify-center gap-2
            ${fullScreen ? "min-h-screen" : ""}
            ${className}`}>
            <LoaderCircle size={size} className={`animate-spin ${color}`}/>
            {text && (
                <span className="text-slate-600 text-sm">
                    {text}
                </span>
            )}
        </div>
    )
}

export default Loader;