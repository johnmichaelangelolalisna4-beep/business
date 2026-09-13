"use client";

import { useState } from "react";
import { Listing } from "@/lib/types";
import { AlertTriangle } from "lucide-react";
import dynamic from "next/dynamic";
import { ModalLoadingFallback } from "@/components/marketplace/ListingSkeletons";

const ReportModal = dynamic(
  () => import("@/components/marketplace/ReportModal").then((mod) => mod.ReportModal),
  {
    ssr: false,
    loading: () => <ModalLoadingFallback />,
  }
);

interface Props {
  listing: Listing;
}

export function ReportModalTrigger({ listing }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-700 font-semibold transition"
      >
        <AlertTriangle className="w-3.5 h-3.5 text-slate-400 group-hover:text-rose-600" />
        I-report ang Ad
      </button>

      {open && <ReportModal listing={listing} onClose={() => setOpen(false)} />}
    </>
  );
}
