"use client";

import { useState } from "react";
import { Listing } from "@/lib/types";
import { MessageSquare } from "lucide-react";
import dynamic from "next/dynamic";
import { ModalLoadingFallback } from "@/components/marketplace/ListingSkeletons";

const ContactModal = dynamic(
  () => import("@/components/marketplace/ContactModal").then((mod) => mod.ContactModal),
  {
    ssr: false,
    loading: () => <ModalLoadingFallback />,
  }
);

interface Props {
  listing: Listing;
}

export function ContactModalTrigger({ listing }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 active:scale-98 text-white font-bold text-sm shadow-md shadow-brand-600/25 transition"
      >
        <MessageSquare className="w-4 h-4" />
        Kontakin ang Seller (Chat / Tawag)
      </button>

      {open && <ContactModal listing={listing} onClose={() => setOpen(false)} />}
    </>
  );
}
