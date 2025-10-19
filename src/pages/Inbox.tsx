// src/pages/Inbox.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Avatar from "../components/Avatar";
import AppToast from "../components/Toast";
import PremiumModal from "../components/PremiumModal";

type Contact = {
  id: string;
  name: string;
  preview: string;
  time: string;
  unread: number;
  color?: "purple" | "blue";
};

export default function Inbox() {
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(false);

  const me = {
    name: "Alex Johnson",
    phone: "+1 (202) 555-0199",
    username: "@alex",
  };

  const contacts: Contact[] = [
    { id: "1", name: "Emily Carter", preview: "See you at 5?", time: "09:24", unread: 3, color: "purple" },
    { id: "2", name: "Michael Wong", preview: "Got it, thanks!", time: "Yesterday", unread: 0, color: "blue" },
    { id: "3", name: "Julia", preview: "Photo looks great 📸", time: "Mon", unread: 1, color: "purple" },
  ];

  const openChat = (id: string) => nav(`/chat/${id}`);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Верхняя часть */}
      <header className="w-full border-b border-black/10 bg-[#F0FFFB]">
        <div className="mx-auto w-full max-w-3xl px-6 py-6">
          <div className="flex items-center gap-4">
            <Avatar name={me.name} size={64} />
            <div className="min-w-0">
              <div className="text-[18px] font-medium text-[#030213]">{me.name}</div>
              <div className="text-[14px] text-[#717182]">{me.phone}</div>
              <div className="text-[12px] text-[#717182]">{me.username}</div>
            </div>
          </div>
        </div>
      </header>

      {/* Лейбл секции */}
      <div className="w-full bg-[#F9FAFB]">
        <div className="mx-auto w-full max-w-3xl px-6 py-3 text-[12px] font-semibold text-[#717182] uppercase tracking-wider">
          Contacts
        </div>
      </div>

      {/* Контакты (занимают всё оставшееся место) */}
      <div className="flex-1 w-full overflow-y-auto">
        <ul className="mx-auto w-full max-w-3xl">
          {contacts.map((c) => (
            <li key={c.id} className="w-full">
              <button
                type="button"
                onClick={() => openChat(c.id)}
                className="w-full px-6 py-4 flex items-center justify-between gap-4 border-b border-[#E5E7EB] hover:bg-[#F9FAFB] transition"
              >
                {/* Слева: аватар + имя + превью */}
                <div className="flex items-center gap-4 min-w-0">
                  <Avatar name={c.name} size={48} />
                  <div className="min-w-0">
                    <div className="text-[16px] font-medium text-[#030213] truncate">{c.name}</div>
                    <div className="text-[14px] text-[#717182] truncate">{c.preview}</div>
                  </div>
                </div>

                {/* Справа: время + непрочитанные */}
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <div className="text-[12px] text-[#717182]">{c.time}</div>
                  {c.unread > 0 && (
                    <span className="min-w-[20px] h-5 px-2 grid place-items-center rounded-full text-white text-[12px] font-semibold bg-gradient-to-br from-[#2baaee] to-[#2baaee]">
                      {c.unread}
                    </span>
                  )}
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Низ страницы: разделитель + кнопка (прижаты вниз) */}
      <footer className="w-full">
        <div className="mx-auto w-full max-w-3xl px-6 py-4">
          <div className="h-px w-full bg-gray-200 shadow-[0_-1px_0_rgba(0,0,0,0.06)]" />
          <button
            type="button"
            className="w-full mt-4 rounded-full border border-gray-200 bg-white text-gray-900 px-4 py-3 shadow-none"
            onClick={() => setOpen(true)}
          >
            Create chat link
          </button>
        </div>
      </footer>

      {/* Модалка премиума + тост */}
      <PremiumModal
        open={open}
        onOpenChange={setOpen}
        onAction={() => {
          setOpen(false);
          setToast(true);
        }}
      />
      <AppToast open={toast} setOpen={setToast} title="Error, please try later" />
    </div>
  );
}
