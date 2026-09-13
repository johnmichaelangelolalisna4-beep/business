"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MarketplaceService } from "@/lib/data/marketplace-service";
import {
  POPULAR_BREEDS,
  MAJOR_PROVINCES,
  HOG_CATEGORIES,
  HogCategory,
} from "@/lib/types";
import { slugify, compressImage } from "@/lib/utils";
import {
  Upload,
  X,
  PlusCircle,
  Image as ImageIcon,
  CheckCircle,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export default function CreateListingPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [breed, setBreed] = useState<string>("Landrace");
  const [category, setCategory] = useState<HogCategory>("piglet");
  const [weightKg, setWeightKg] = useState<number>(14);
  const [ageWeeks, setAgeWeeks] = useState<number>(6);
  const [price, setPrice] = useState<number>(3200);
  const [negotiable, setNegotiable] = useState<boolean>(true);
  const [quantity, setQuantity] = useState<number>(10);
  const [province, setProvince] = useState<string>("Batangas");
  const [city, setCity] = useState<string>("Lipa City");
  const [barangay, setBarangay] = useState<string>("Sabang");
  const [description, setDescription] = useState("");
  const [isVaccinated, setIsVaccinated] = useState<boolean>(true);
  const [vaccineDetails, setVaccineDetails] = useState("Iron shots, Hog Cholera, Dewormed");

  const [images, setImages] = useState<string[]>([
    "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=1000&q=80",
  ]);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Client-side image upload with compression
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      const newImages: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        // Client-side compression before storing / upload
        const compressedBase64 = await compressImage(file, 1200, 0.82);
        newImages.push(compressedBase64);
      }
      setImages((prev) => [...prev, ...newImages]);
    } catch (err) {
      console.error("Compression error:", err);
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      alert("Pakipunan ang pamagat at paliwanag ng iyong baboy.");
      return;
    }

    setSubmitting(true);
    try {
      const slug = `${slugify(title)}-${Date.now().toString().slice(-4)}`;
      const location = `${city}, ${province}`;

      const created = await MarketplaceService.createListing({
        seller_id: "seller-1",
        title: title.trim(),
        slug,
        description: description.trim(),
        breed,
        category,
        weight_kg: Number(weightKg),
        age_weeks: Number(ageWeeks),
        price: Number(price),
        negotiable,
        quantity: Number(quantity),
        province,
        city,
        barangay,
        location,
        is_vaccinated: isVaccinated,
        vaccine_details: vaccineDetails,
        status: "available",
        images: images.length > 0 ? images : [
          "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=1000&q=80"
        ],
      });

      router.push(`/listings/${created.slug}`);
    } catch (err) {
      console.error(err);
      alert("Nagka-aberya sa pag-post. Pakisubukan muli.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-brand-700"
          >
            <ArrowLeft className="w-4 h-4" /> Bumalik sa Dashboard
          </Link>
          <span className="text-xs text-brand-700 bg-brand-50 px-3 py-1 rounded-full font-bold border border-brand-200">
            Libreng Mag-post
          </span>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-card">
          <div className="mb-8">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Magbenta ng Baboy o Biik (Post an Ad)
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              I-fill up ang impormasyon sa ibaba upang makita agad ng libu-libong buyers sa buong Pilipinas.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 text-xs sm:text-sm">
            {/* Title */}
            <div>
              <label className="block font-bold text-slate-800 mb-1.5">
                Pamagat ng Post (Title) *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Hal. High Grade Landrace Piglets (Biik) - Malalakas Kumain"
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none text-slate-900 font-medium"
              />
            </div>

            {/* Photos Upload with Compression */}
            <div>
              <label className="block font-bold text-slate-800 mb-1.5">
                Mga Litrato ng Baboy / Kulungan (Photos)
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {images.map((img, idx) => (
                  <div
                    key={idx}
                    className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 group"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img} alt="Uploaded preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center transition"
                      aria-label="Tanggalin ang litrato"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}

                <label className="border-2 border-dashed border-slate-300 hover:border-brand-500 rounded-2xl aspect-square flex flex-col items-center justify-center cursor-pointer hover:bg-brand-50/50 transition p-2 text-center text-slate-500">
                  <Upload className="w-6 h-6 text-brand-600 mb-1" />
                  <span className="text-[11px] font-bold text-slate-700">Magdagdag</span>
                  <span className="text-[9px] text-slate-400">Auto-compressed</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
              {uploading && (
                <p className="text-xs text-brand-600 mt-2 animate-pulse">
                  Kasalukuyang kino-compress ang litrato para sa mabilis na pag-load...
                </p>
              )}
            </div>

            {/* Category & Breed */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-800 mb-1.5">
                  Uri ng Baboy (Category) *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as HogCategory)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-brand-500 outline-none text-slate-800 font-medium"
                >
                  {HOG_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.tagalog} ({cat.label})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1.5">
                  Lahi (Breed) *
                </label>
                <select
                  value={breed}
                  onChange={(e) => setBreed(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-brand-500 outline-none text-slate-800 font-medium"
                >
                  {POPULAR_BREEDS.filter((b) => b !== "All Breeds").map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Weight, Age, Quantity */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-bold text-slate-800 mb-1.5">
                  Timbang (kilos/kg) *
                </label>
                <input
                  type="number"
                  step="0.5"
                  required
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  placeholder="Hal. 14"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-brand-500 outline-none text-slate-800"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1.5">
                  Edad (linggo / weeks) *
                </label>
                <input
                  type="number"
                  required
                  value={ageWeeks}
                  onChange={(e) => setAgeWeeks(Number(e.target.value))}
                  placeholder="Hal. 6"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-brand-500 outline-none text-slate-800"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1.5">
                  Dami ng Ulo (Quantity) *
                </label>
                <input
                  type="number"
                  required
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  placeholder="Hal. 10"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-brand-500 outline-none text-slate-800"
                />
              </div>
            </div>

            {/* Price & Negotiable */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-800 mb-1.5">
                  Presyo bawat Ulo (₱ PHP) *
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-3 text-slate-500 font-bold">₱</span>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    placeholder="3200"
                    className="w-full pl-8 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-brand-500 outline-none text-slate-800 font-bold"
                  />
                </div>
              </div>

              <div className="flex items-center pt-6">
                <label className="flex items-center gap-2 cursor-pointer font-semibold text-slate-800">
                  <input
                    type="checkbox"
                    checked={negotiable}
                    onChange={(e) => setNegotiable(e.target.checked)}
                    className="w-4 h-4 text-brand-600 rounded focus:ring-brand-500"
                  />
                  <span>Negotiable (Maaari pang tawaran)</span>
                </label>
              </div>
            </div>

            {/* Location (Province, City, Barangay) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-bold text-slate-800 mb-1.5">
                  Probinsya (Province) *
                </label>
                <select
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-brand-500 outline-none text-slate-800 font-medium"
                >
                  {MAJOR_PROVINCES.filter((p) => p !== "All Provinces").map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1.5">
                  Bayan o Lungsod (City) *
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Hal. Lipa City"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-brand-500 outline-none text-slate-800"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1.5">
                  Barangay (Opsyonal)
                </label>
                <input
                  type="text"
                  value={barangay}
                  onChange={(e) => setBarangay(e.target.value)}
                  placeholder="Hal. Sabang"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-brand-500 outline-none text-slate-800"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block font-bold text-slate-800 mb-1.5">
                Buong Paliwanag at Kalagayan ng Baboy (Description) *
              </label>
              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ilarawan ang lakas kumain, pagkain na binibigay (commercial feed, azolla, darak), kasaysayan ng kulungan, at mga tuntunin sa pickup o delivery..."
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-brand-500 outline-none text-slate-800 leading-relaxed"
              />
            </div>

            {/* Vaccination & Health */}
            <div className="bg-emerald-50/60 p-4 rounded-2xl border border-emerald-200 space-y-3">
              <label className="flex items-center gap-2 cursor-pointer font-bold text-emerald-950">
                <input
                  type="checkbox"
                  checked={isVaccinated}
                  onChange={(e) => setIsVaccinated(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                />
                <span>May kumpletong bakuna at deworming</span>
              </label>

              {isVaccinated && (
                <div>
                  <label className="block font-medium text-emerald-900 text-xs mb-1">
                    Tala ng Bakuna / Gamot:
                  </label>
                  <input
                    type="text"
                    value={vaccineDetails}
                    onChange={(e) => setVaccineDetails(e.target.value)}
                    placeholder="Hal. Iron shots, Hog Cholera, Dewormed, Vitamins"
                    className="w-full p-2.5 bg-white border border-emerald-300 rounded-xl text-xs text-slate-800 outline-none"
                  />
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-4 flex items-center justify-end gap-3">
              <Link
                href="/dashboard"
                className="px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition"
              >
                Kanselahin
              </Link>
              <button
                type="submit"
                disabled={submitting}
                className="flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white font-black shadow-lg shadow-brand-600/30 active:scale-95 transition disabled:opacity-50"
              >
                <PlusCircle className="w-5 h-5" />
                {submitting ? "Kasalukuyang Pino-post..." : "I-publish ang Post (Libre)"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
