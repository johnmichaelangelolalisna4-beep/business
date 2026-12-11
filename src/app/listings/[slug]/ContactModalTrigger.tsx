"use client";

import { useState } from "react";
import { Listing } from "@/lib/types";
import { PhoneCall } from "lucide-react";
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
        type="button"
        onClick={() => setOpen(true)}
        className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-brand-700 hover:bg-brand-800 text-white font-semibold text-sm transition-colors duration-150"
      >
        <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Kontakin ang Seller (Tawag / Chat)</span>
      </button>

      {open && <ContactModal listing={listing} onClose={() => setOpen(false)} />}
    </>
  );
}
