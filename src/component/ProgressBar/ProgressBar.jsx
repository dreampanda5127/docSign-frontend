 import React from "react";

export default function ProgressBar({ progressClass }) {
  // Removed square brackets
  return (
    <div className="h-1 w-full bg-blue_c-500/10 rounded-[10px]">
      <div className={`h-1 progress_gradient ${progressClass}`}></div>
    </div>
  );
}
