"use client";

import { useEffect, useState } from "react";
import { Message, Listing } from "@/lib/types";
import { MarketplaceService } from "@/lib/data/marketplace-service";
import { timeAgo } from "@/lib/utils";
import { Send, MessageSquare, User, ArrowLeft, PhoneCall } from "lucide-react";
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
    <div className="min-h-screen bg-slate-50 py-6 sm:py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-4 flex items-center justify-between">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-brand-700"
          >
            <ArrowLeft className="w-4 h-4" /> Bumalik sa Dashboard
          </Link>
          <span className="text-xs text-slate-400">Live Inquiries (Mensahe)</span>
        </div>

        {/* Chat Card */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-card overflow-hidden flex flex-col h-[650px]">
          {/* Top Chat Header */}
          <div className="p-4 sm:p-5 bg-brand-900 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-brand-700 flex items-center justify-center font-bold text-white shadow-inner">
                R
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Rolando Reyes (Buyer)</h3>
                <p className="text-[11px] text-brand-200">
                  Nagtatanong ukol sa: <em>Landrace Piglets (Lipa City)</em>
                </p>
              </div>
            </div>

            <a
              href="tel:09157890123"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-700 hover:bg-brand-600 text-xs font-bold text-white transition"
            >
              <PhoneCall className="w-3.5 h-3.5" /> Tawagan
            </a>
          </div>

          {/* Message Stream */}
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-slate-50/50">
            {messages.map((m) => {
              const isMe = m.sender_id === "seller-1";
              return (
                <div
                  key={m.id}
                  className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-md p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-xs ${
                      isMe
                        ? "bg-brand-700 text-white rounded-tr-xs"
                        : "bg-white text-slate-900 border border-slate-200 rounded-tl-xs"
                    }`}
                  >
                    <p className="font-semibold text-[10px] opacity-75 mb-1">
                      {isMe ? "Ako (Mang Cardo)" : m.sender?.full_name || "Buyer"}
                    </p>
                    <p>{m.content}</p>
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 px-1">
                    {timeAgo(m.created_at)}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Input Box */}
          <form onSubmit={handleSend} className="p-4 bg-white border-t border-slate-200 flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="I-type ang iyong tugon sa buyer..."
              className="flex-1 text-xs sm:text-sm p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-brand-500 outline-none"
            />
            <button
              type="submit"
              disabled={sending || !inputText.trim()}
              className="px-5 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>Ipadala</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
