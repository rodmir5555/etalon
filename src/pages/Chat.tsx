import React from "react";
import Avatar from "../components/Avatar";
import { useNavigate } from 'react-router-dom';

type Msg = { text: string; out?: boolean; time: string; status?: "clock" | "check" | "double" };

export default function Chat() {
  const navigate = useNavigate();
  const [value, setValue] = React.useState("");
  const [messages, setMessages] = React.useState<Msg[]>([
    { text: "Hello!", time: "14:01" },
    { text: "Hi! How is it going?", out: true, time: "14:03", status: "double" }
  ]);

  return (
    <div className="min-h-screen w-full flex flex-col" style={{ background: "#f0e1fe" }}>
      {/* Header */}
      <header className="w-full" style={{ background: "#2baaee" }}>
        <div className="w-full px-4 py-3 flex items-center gap-3 border-b border-black/10 shadow-sm">
          <button className="rounded-full w-10 h-10 hover:bg-black/10 grid place-items-center" aria-label="Back" onClick={() => navigate(-1)}>
            <img src="/figma-assets/icons/back.svg" className="w-5 h-5 icon-white" />
          </button>
          <Avatar name="John Smith" size={40} online />
          <div className="flex-1">
            <div className="text-[16px] font-medium text-white">John Smith</div>
            <div className="text-[14px] text-white/80">online</div>
          </div>
          <button className="rounded-full w-10 h-10 hover:bg-black/10 grid place-items-center" aria-label="More">
            <img src="/figma-assets/icons/more.svg" className="w-5 h-5 icon-white" />
          </button>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 w-full overflow-y-auto px-4 py-4">
        <div className="divider">Today</div>
        {messages.map((m, i) => (
          <div key={i} className={`flex items-end gap-2 my-1 ${m.out ? "justify-end" : "justify-start"}`}>
            {!m.out && <Avatar name="John Smith" size={32} online />}
            <div className={`${m.out ? "bubble-out" : "bubble-in"} max-w-[70%] px-4 py-3`}>
              <div className="text-[16px] leading-6">{m.text}</div>
              <div className={`${m.out ? "timestamp-out" : "timestamp"} flex items-center gap-1`}>
                <span>{m.time}</span>
                {m.out && (
                  <img src={`/figma-assets/icons/${m.status === "clock" ? "clock" : m.status === "check" ? "check" : "check-double"}.svg`} className="w-3.5 h-3.5 status-white" />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Composer */}
      <footer className="w-full bg-white border-t border-black/10">
        <div className="w-full px-4 py-2 flex items-center gap-2">
          <button className="rounded-full w-10 h-10 hover:bg-black/5 grid place-items-center shrink-0" aria-label="Attach">
            <img src="/figma-assets/icons/attach.svg" className="w-5 h-5 opacity-80" />
          </button>
          <div className="flex-1 min-w-[160px]">
            <div className="bg-[#F3F3F5] border border-[#D1D5DB] rounded-full h-10 px-3 flex items-center gap-2">
              <input
                placeholder="Message"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="flex-1 bg-transparent outline-none text-[16px] placeholder-[#717182]"
              />
            </div>
          </div>
          <div className="ml-auto flex items-center gap-2 shrink-0">
            <button className="rounded-full w-10 h-10 hover:bg-black/5 grid place-items-center" aria-label="Emoji">
              <img src="/figma-assets/icons/emoji.svg" className="w-5 h-5 opacity-80" />
            </button>
            <button
              className="grid place-items-center w-10 h-10 rounded-full text-white shadow disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: "#2baaee" }}
              disabled={!value.trim()}
              onClick={() => {
                const t = value.trim();
                if (!t) return;
                const now = new Date();
                const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
                setMessages([...messages, { text: t, out: true, time, status: "double" }]);
                setValue("");
              }}
              aria-label="Send"
            >
              <img src="/figma-assets/icons/send.svg" className="w-5 h-5 icon-white" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}