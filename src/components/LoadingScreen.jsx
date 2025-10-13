import React from "react";

export default function LoadingScreen() {
  return (
    <div className="flex items-center justify-center h-screen w-full bg-[#f5b700]">
      <div className="relative flex items-center justify-center">
        {/* Rotating circle */}
        <div className="absolute w-28 h-28 border-4 border-white/40 border-t-white rounded-full animate-spin"></div>

        {/* Center logo */}
        <p className="text-white text-2xl font-bold">LUXE</p>
        {/* <img
          src="/images/logo.png" // <-- update your logo path
          alt="logo"
          className="w-10 h-10 object-contain invert brightness-0"
        /> */}
      </div>
    </div>
  );
}
