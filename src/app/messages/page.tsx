"use client";

import { useEffect, useState } from "react";
import { Message } from "@/lib/types";
import { MarketplaceService } from "@/lib/data/marketplace-service";
import { timeAgo } from "@/lib/utils";
import { Send, ArrowLeft, PhoneCall } from "lucide-react";
import Link from "next/link";

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [sending, setSending] = useState(false);

  const loadMessages = async () => {
    const list = await MarketplaceService.getMessages();
    setMessages(list);
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    setSending(true);
    try {
      await MarketplaceService.sendMessage(
        "b001",
        inputText.trim(),
        "seller-1",
        "buyer-1"
      );
      setInputText("");
      await loadMessages();
    } catch (err) {
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] py-6 sm:py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
        {/* Top Utility Row */}
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/dashboard"
            className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors duration-150"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Bumalik sa Dashboard</span>
          </Link>
          <span className="text-xs font-medium text-slate-500">
            Direktang Mensahe
          </span>
        </div>

        {/* Conversation Surface */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col h-[calc(100vh-13rem)] min-h-[520px] max-h-[720px]">
          {/* Thread Header */}
          <div className="px-5 py-4 bg-white border-b border-slate-200 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-800 shrink-0">
                R
              </div>
              <div className="min-w-0">
                <h1 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                  Rolando Reyes
                </h1>
                <p className="text-xs text-slate-500 truncate">
                  Inquiry ukol sa{" "}
                  <span className="font-medium text-slate-700">
                    Landrace Piglets (Lipa City)
                  </span>
                </p>
              </div>
            </div>

            <a
              href="tel:09157890123"
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white hover:bg-slate-50 border border-slate-300 text-xs sm:text-sm font-semibold text-slate-800 transition-colors duration-150 shrink-0"
            >
              <PhoneCall className="w-4 h-4 text-brand-700" aria-hidden="true" />
              <span className="hidden sm:inline">Tawagan</span>
            </a>
          </div>

          {/* Message Stream */}
          <div className="flex-1 p-5 sm:p-6 overflow-y-auto space-y-4 bg-[#FAFAFA]">
            {messages.map((m) => {
              const isMe = m.sender_id === "seller-1";
              return (
                <div
                  key={m.id}
                  className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-md px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      isMe
                        ? "bg-brand-700 text-white rounded-br-sm"
                        : "bg-white text-slate-900 border border-slate-200 rounded-bl-sm"
                    }`}
                  >
                    <p
                      className={`font-semibold text-[11px] mb-1 ${
                        isMe ? "text-emerald-100" : "text-slate-500"
                      }`}
                    >
                      {isMe ? "Ako (Mang Cardo)" : m.sender?.full_name || "Buyer"}
                    </p>
                    <p>{m.content}</p>
                  </div>
                  <span className="text-[11px] text-slate-400 mt-1 px-1 tabular-nums">
                    {timeAgo(m.created_at)}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Composer */}
          <form
            onSubmit={handleSend}
            className="p-4 bg-white border-t border-slate-200 flex items-center gap-2.5"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="I-type ang iyong tugon sa buyer..."
              aria-label="Mensahe"
              className="flex-1 h-11 text-sm px-4 bg-[#FAFAFA] focus:bg-white border border-slate-200 rounded-lg focus:border-brand-700 focus:ring-0 text-slate-900 placeholder:text-slate-400 transition-colors duration-150"
            />
            <button
              type="submit"
              disabled={sending || !inputText.trim()}
              className="min-h-[44px] px-5 bg-brand-700 hover:bg-brand-800 text-white font-semibold text-sm rounded-lg inline-flex items-center justify-center gap-2 transition-colors duration-150 disabled:opacity-50 shrink-0"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Ipadala</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
