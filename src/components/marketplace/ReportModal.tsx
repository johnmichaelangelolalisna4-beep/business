"use client";

import { useState } from "react";
import { Listing } from "@/lib/types";
import { MarketplaceService } from "@/lib/data/marketplace-service";
import { X, AlertTriangle, CheckCircle2 } from "lucide-react";

interface ReportModalProps {
  listing: Listing;
  onClose: () => void;
}

export function ReportModal({ listing, onClose }: ReportModalProps) {
  const [reason, setReason] = useState("Sold already / Hindi na available");
  const [details, setDetails] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const reasons = [
    "Nabenta na (Sold already) pero nakapost pa rin",
    "Maling presyo o hinalang scam / bogus seller",
    "Maling lokasyon o hindi totoo ang kulungan",
    "May sakit ang baboy o lumalabag sa biosecurity (ASF)",
    "Iba pang kadahilanan",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await MarketplaceService.submitReport(listing.id, reason, details);
      setSubmitted(true);
      setTimeout(() => {
        onClose();
      }, 1800);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-100 overflow-hidden relative animate-in zoom-in-95 duration-200">
        <div className="bg-amber-600 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-200" />
            <h3 className="text-base font-bold">I-report ang Listing na Ito</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-amber-200 hover:text-white rounded-full hover:bg-amber-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="py-6 text-center space-y-2">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h4 className="text-base font-bold text-slate-900">Salamat sa iyong ulat!</h4>
              <p className="text-xs text-slate-600">
                Susuriin ito ng aming moderation team upang mapanatiling ligtas at malinis ang BaboyHub.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs text-slate-600">
                Pakipili ang dahilan kung bakit mo nais i-report ang: <br />
                <strong className="text-slate-900">{listing.title}</strong>
              </p>

              <div className="space-y-2">
                {reasons.map((r) => (
                  <label
                    key={r}
                    className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs cursor-pointer transition ${
                      reason === r
                        ? "border-amber-500 bg-amber-50/50 text-amber-950 font-semibold"
                        : "border-slate-200 hover:bg-slate-50 text-slate-700"
                    }`}
                  >
                    <input
                      type="radio"
                      name="report_reason"
                      value={r}
                      checked={reason === r}
                      onChange={(e) => setReason(e.target.value)}
                      className="text-amber-600 focus:ring-amber-500"
                    />
                    <span>{r}</span>
                  </label>
                ))}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Karagdagang Paliwanag (Opsyonal):
                </label>
                <textarea
                  rows={2}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Magbigay ng dagdag na detalye..."
                  className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-amber-500 outline-none resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Kanselahin
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl transition shadow-sm disabled:opacity-50"
                >
                  {isSubmitting ? "Ipinapadala..." : "Isumite ang Ulat"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
