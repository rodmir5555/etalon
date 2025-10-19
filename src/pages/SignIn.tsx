import React from "react";
import { useNavigate } from "react-router-dom";
import logoUrl from "../assets/logo.png";
import "../styles/index.css";


export default function SignIn() {
  const nav = useNavigate();
  const [phone, setPhone] = React.useState("");

  return (
    <div className="min-h-screen w-full flex flex-col font-inter" style={{ background: "#f0e1fe" }}>
<main className="flex-1 w-full flex flex-col items-center justify-center">
      {/* Logo */}
      <div className="mb-8">
        <img src={logoUrl} alt="tg.go logo" className="w-[112px] h-[112px] rounded-3xl glow" />
      </div>

      {/* Title & subtitle */}
      <div className="text-center mb-4">
        <div className="text-[24px] font-medium text-[#030213]">Sign in</div>
        <div className="text-[16px] text-[#717182]">Enter your phone number to continue</div>
      </div>

      {/* Panel */}
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow">
        <label className="block text-[12px] text-[#717182] uppercase mb-2">Phone number</label>
        <input
          type="tel"
          placeholder="Phone number"
          className="w-full bg-[#F3F3F5] rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-purple-400 border border-transparent"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <button
          className="mt-4 w-full rounded-lg py-3 text-white font-medium shadow"
          style={{ background: "#2baaee" }}
          onClick={() => nav("/inbox")}
        >
          Continue
        </button>
      </div>

      {/* Footer copyright */}
</main>
<footer className="mt-auto w-full px-4 pb-6 text-center">
        <div className="text-[16px] text-[#717182]">Copyright tg-go.com 2025. All rights reserved</div>
      </footer>
    </div>
  );
}