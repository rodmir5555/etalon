import * as Toast from "@radix-ui/react-toast";
import React from "react";

export default function AppToast({
  open,
  setOpen,
  title,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
  title: string;
}) {
  return (
    <Toast.Provider swipeDirection="right">
      <Toast.Root
        className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-white rounded-xl shadow px-4 py-3 border border-black/10"
        open={open}
        onOpenChange={setOpen}
      >
        <Toast.Title className="text-sm">{title}</Toast.Title>
      </Toast.Root>
      <Toast.Viewport />
    </Toast.Provider>
  );
}
