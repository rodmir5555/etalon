import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
export default function PremiumModal({ open, onOpenChange, onAction }:{ open:boolean; onOpenChange:(v:boolean)=>void; onAction:()=>void; }){
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"/>
        <Dialog.Content className="z-50 fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl p-8 w-[400px] max-w-[calc(100%-24px)] shadow-[0_20px_60px_rgba(0,0,0,.3)]">
          <Dialog.Close className="absolute right-4 top-4 w-8 h-8 rounded-full hover:bg-black/5 grid place-items-center">
            <img src="/figma-assets/icons/close.svg" className="w-5 h-5 opacity-70"/>
          </Dialog.Close>
          <div className="w-16 h-16 mx-auto mb-6 rounded-full grid place-items-center"
              style={{ background: "linear-gradient(90deg,#8B5CF6,#7C3AED)" }}>
            <img src="/figma-assets/icons/heart.svg" className="w-7 h-7" style={{ filter: "brightness(0) invert(1)" }}/>
          </div>
          <h3 className="text-2xl font-medium text-[#030213] text-center mb-2">Premium Feature</h3>
          <p className="text-base text-[#717182] text-center mb-6 leading-6">Only premium users can create chat links</p>
          <ul className="list-none p-0 mb-6">
            {[
              "Custom chat links",
              "Unlimited pinned notes",
                          ].map((t)=> (
              <li key={t} className="flex items-center gap-2 mb-3">
                <img src="/figma-assets/icons/check.svg" className="w-5 h-5" style={{ color: '#10B981' }}/>
                <span className="text-sm text-[#030213]">{t}</span>
              </li>
            ))}
          </ul>
          <button className="btn-gradient w-full rounded-lg px-6 py-3 text-base" onClick={onAction}>Get premium</button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
