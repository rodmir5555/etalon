import React from "react";

export default function Avatar({ name, size = 40, online = false }: { name: string; size?: number; online?: boolean }) {
  const initials = name?.trim()?.[0]?.toUpperCase() || "U";
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <div
        className="rounded-full grid place-items-center text-white font-semibold bg-gradient-to-br from-blue-500 to-purple-600"
        style={{ width: size, height: size }}
      >
        {initials}
      </div>
      {online && (
        <span className="absolute -bottom-0 -right-0 w-3 h-3 rounded-full bg-[#10B981] ring-2 ring-white" />
      )}
    </div>
  );
}
