
import React, { useState } from "react";

function Avatar({
    src = "",
    alt = "Avatar",
    size = "md",
    className = "",
    ...props
}) {
    const [imageError, setImageError] = useState(false);

    const sizeClasses = {
        sm: "w-8 h-8",
        md: "w-10 h-10",
        lg: "w-12 h-12",
        xl: "w-16 h-16"
    };

    return (
        <div className="inline-flex">
            {src && !imageError ? (
                <img
                    src={src}
                    alt={alt}
                    onError={() => setImageError(true)}
                    className={`rounded-full object-cover ${sizeClasses[size] || sizeClasses.md} ${className}`}
                    {...props}
                />
            ) : (
                <div
                    className={`rounded-full bg-slate-200 ${sizeClasses[size] || sizeClasses.md} ${className}`}
                    {...props}
                />
            )}
        </div>
    );
}

export default Avatar;
