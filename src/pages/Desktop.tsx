import React from "react";
import Avatar from "../components/Avatar";

type Contact = {
 id: string;
 name: string;
 note: string;
 status: "online" | "last seen recently";
 color?: "purple" | "blue";
 pwa?: boolean;
 push?: boolean;
 rowColor?: string | null;
 note1?: string;
 note2?: string;
 unread?: number;
};

const INITIAL_CONTACTS: Contact[] = [
 { id: "john", name: "John Smith", note: "Met at conference 2024", status: "online", color: "purple", pwa: true, push: true, rowColor: null, note1: "", note2: "", unread: 0 },
 { id: "emma", name: "Emma Wilson", note: "When can we meet?", status: "last seen recently", color: "blue", pwa: false, push: false, rowColor: null, note1: "", note2: "", unread: 2 },
];

type Msg = { text: string; out?: boolean; time: string; status?: "clock" | "check" | "double" };

export default function Desktop() {
 const [contacts, setContacts] = React.useState<Contact[]>(INITIAL_CONTACTS);
 const [selectedId, setSelectedId] = React.useState<string>(contacts[0]?.id ?? "");
 const selected = contacts.find(c => c.id === selectedId) ?? contacts[0];

 const [value, setValue] = React.useState("");
 const [messages, setMessages] = React.useState<Msg[]>([
  { text: "Hey! How are you doing?", time: "14:23" },
  { text: "I'm doing great! Just finished a project I've been working on 🧑‍💻", out: true, time: "14:25", status: "double" },
 ]);

 const [note1, setNote1] = React.useState<string>(selected?.note1 ?? "");
 const [note2, setNote2] = React.useState<string>(selected?.note2 ?? "");

 React.useEffect(() => {
  setNote1(selected?.note1 ?? "");
  setNote2(selected?.note2 ?? "");
  setContacts(prev => prev.map(c => c.id === selected.id ? { ...c, unread: 0 } : c));
 }, [selectedId]);

 const [menuOpen, setMenuOpen] = React.useState(false);

 const handleSaveNotes = () => {
  setContacts(prev => prev.map(c => c.id === selected.id ? { ...c, note1, note2 } : c));
 };

 const handleDeleteChat = () => {
  setMenuOpen(false);
  setContacts(prev => prev.filter(c => c.id !== selected.id));
  setTimeout(() => {
   const remaining = contacts.filter(c => c.id !== selected.id);
   setSelectedId(remaining[0]?.id ?? "");
  }, 0);
 };

 const handleMarkUnread = () => {
  setMenuOpen(false);
  setContacts(prev => prev.map(c => c.id === selected.id ? { ...c, unread: Math.max(1, c.unread ?? 1) } : c));
 };

 const setRowColor = (hex: string) => {
  setMenuOpen(false);
  setContacts(prev => prev.map(c => c.id === selected.id ? { ...c, rowColor: hex } : c));
 };

 return (
  <div className="min-h-screen w-full flex bg-white">
   {/* Left column: contacts */}
   <aside className="basis-[390px] min-w-[360px] max-w-[420px] shrink-0 border-r border-black/10 flex flex-col">
    {/* Header */}
    <header className="w-full border-b border-black/10 bg-[#F0FFFB]">
     <div className="w-full px-6 py-6 flex items-center gap-4">
      <div className="grid place-items-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold">D</div>
      <div className="flex flex-col gap-1">
       <div className="text-[18px] font-medium text-[#030213]">Dosiya</div>
       <div className="text-[14px] text-[#717182]">9998889991111</div>
       <div className="text-[12px] text-[#717182]">@dosiya</div>
      </div>
     </div>
    </header>

    {/* Label */}
    <div className="w-full bg-[#F9FAFB]">
     <div className="w-full px-6 py-3 text-[#717182] text-[12px] font-semibold uppercase tracking-wider">
      Contacts
     </div>
    </div>

    {/* List */}
    <div className="flex-1 overflow-y-auto">
     {contacts.map((c) => {
      const sel = selected?.id === c.id;
      const bgStyle = (c.rowColor ? { backgroundColor: c.rowColor } : {});
      return (
       <button key={c.id} onClick={() => setSelectedId(c.id)} className="w-full text-left">
        <div
         className={`relative after:content-[''] after:absolute after:right-0 after:top-0 after:h-full after:w-1.5 after:bg-[var(--row-bg)] w-full px-6 py-4 flex items-center justify-between gap-4 border-b ${sel ? "before:content-[''] before:absolute before:left-0 before:top-0 before:h-full before:w-1.5 before:bg-[#0000FF] before:content-[''] before:absolute before:left-0 before:top-0 before:h-full before:w-1.5 before:bg-[#0000FF]" : "hover:bg-[#F9FAFB]"} border-[#E5E7EB] shadow-[0_1px_0_rgba(0,0,0,0.06)] transition`}
        
style={{ ...(bgStyle as any), ['--row-bg' as any]: (c.rowColor || 'transparent') }}
>
         {/* tiny PWA/Push icons top-right (4x smaller) */}
         <div className="absolute right-2 top-2 flex items-center gap-1">
          {c.pwa && <img src="/figma-assets/icons/pwa-add.svg" className="w-[12.6px] h-[12.6px] opacity-70" />}
          {c.push && <img src="/figma-assets/icons/bell.svg" className="w-[12.6px] h-[12.6px] opacity-70" />}
         </div>

         {/* Left content */}
         <div className="flex items-center gap-4 min-w-0">
          <div className={`w-12 h-12 rounded-full grid place-items-center text-white font-bold ${c.color === "purple" ? "bg-gradient-to-br from-purple-400 to-purple-600" : "bg-gradient-to-br from-blue-400 to-blue-600"}`}>
           {c.name[0]}
          </div>
          <div className="min-w-0">
           <div className="text-[16px] font-medium text-[#030213]">{c.name}</div>
           {/* Notes preview instead of last message */}
           <div className="text-[14px] text-[#717182] truncate">
            {c.note1 || c.note2 ? (
             <>
              <strong>[{c.note1 ?? ""}]</strong>
              <span>[{c.note2 ?? ""}]</span>
             </>
            ) : (
             <span className="truncate">{c.note}</span>
            )}
           </div>
          </div>
         </div>

         {/* Right meta */}
         <div className="flex flex-col items-end gap-1 shrink-0">
          <div className="text-[12px] text-[#717182]">{c.id === "emma" ? "14:23" : "14:25"}</div>
          {(c.unread ?? 0) > 0 && <div className="unread-pill">{c.unread}</div>}
         </div>
        </div>
       </button>
      );
     })}
    </div>
   </aside>

   {/* Right column: chat */}
   <section className="flex-1 min-w-0 flex flex-col" style={{ background: "#f0e1fe" }}>
    {/* Chat header (blue) */}
    <header className="relative w-full border-b border-black/10 shadow-sm" style={{ background: "#2baaee" }}>
     <div className="w-full px-4 py-3 flex items-center gap-3">
      <div className="rounded-full w-10 h-10 hover:bg-black/10 grid place-items-center" aria-label="Back">
       <img src="/figma-assets/icons/back.svg" className="w-5 h-5 icon-white" />
      </div>
      <Avatar name={selected?.name ?? ""} size={40} online={selected?.status === "online"} />
      <div className="flex-1">
       <div className="text-[16px] font-medium text-white">{selected?.name}</div>
       <div className="text-[14px] text-white/80">{selected?.status}</div>
      </div>

      {/* More menu */}
      <div className="relative">
       <button className="rounded-full w-10 h-10 hover:bg-black/10 grid place-items-center" aria-label="More" onClick={() => setMenuOpen(v => !v)}>
        <img src="/figma-assets/icons/more.svg" className="w-5 h-5 icon-white" />
       </button>
       {menuOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white border border-black/10 rounded-lg shadow-lg z-50 py-2">
         <button className="w-full px-3 py-2 text-left hover:bg-gray-50 flex items-center gap-2" onClick={handleDeleteChat}>
          <img src="/figma-assets/icons/trash.svg" className="w-4 h-4" /> Удалить чат
         </button>
         <button className="w-full px-3 py-2 text-left hover:bg-gray-50 flex items-center gap-2" onClick={handleMarkUnread}>
          <span className="inline-block w-3 h-3 rounded-full bg-gray-900" /> Пометить непрочитанным
         </button>
         <div className="h-px bg-gray-200 my-1" />
         {["#FFFFFF","#C0C0C0","#FFE4E1","#4169E1","#00FF7F","#9932CC","#B22222"].map((hex) => (
          <button key={hex} className="w-full px-3 py-2 text-left hover:bg-gray-50 flex items-center gap-2" onClick={() => setRowColor(hex)}>
           <span className="inline-block w-4 h-3 rounded-sm" style={{ backgroundColor: hex }} /> {hex}
          </button>
         ))}
        </div>
       )}
      </div>
     </div>
    </header>

    {/* Notes bar */}
    <div className="w-full bg-white border-b border-black/10 px-4 py-2 flex items-center gap-2">
     <input
      maxLength={8}
      placeholder="note 1"
      value={note1}
      onChange={(e) => setNote1(e.target.value)}
      className="w-28 bg-[#F3F3F5] border border-[#D1D5DB] rounded-md px-2 py-2 text-[14px]"
     />
     <input
      placeholder="note 2"
      value={note2}
      onChange={(e) => setNote2(e.target.value)}
      className="flex-1 bg-[#F3F3F5] border border-[#D1D5DB] rounded-md px-2 py-2 text-[14px]"
     />
     <button onClick={handleSaveNotes} className="rounded-md w-9 h-9 grid place-items-center text-white" style={{ background: "#2baaee" }} aria-label="Save notes">
      <img src="/figma-assets/icons/check.svg" className="w-4 h-4 icon-white" />
     </button>
    </div>

    {/* Messages */}
    <div className="flex-1 w-full overflow-y-auto px-4 py-4">
     <div className="divider">Today</div>
     {messages.map((m, i) => (
      <div key={i} className={`flex items-end gap-2 my-1 ${m.out ? "justify-end" : "justify-start"}`}>
       {!m.out && <Avatar name={selected?.name ?? ""} size={32} online={selected?.status === "online"} />}
       <div className={`${m.out ? "bubble-out" : "bubble-in"} max-w-[70%] px-4 py-3`}>
        <div className="text-[16px] leading-6">{m.text}</div>
        <div className={`${m.out ? "timestamp-out" : "timestamp"} flex items-center gap-1`}>
         <span>{m.time}</span>
         {m.out && (
          <img
           src={`/figma-assets/icons/${m.status === "clock" ? "clock" : m.status === "check" ? "check" : "check-double"}.svg`}
           className="w-3.5 h-3.5 status-white"
          />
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
   </section>
  </div>
 );
}
