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
        type="button"
        onClick={() => setOpen(true)}
        className="min-h-[44px] inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-white hover:bg-rose-50 text-slate-600 hover:text-rose-700 text-xs font-semibold border border-slate-200 hover:border-rose-200 transition-colors duration-150"
      >
        <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>I-report ang Ad</span>
      </button>

      {open && <ReportModal listing={listing} onClose={() => setOpen(false)} />}
    </>
  );
}
