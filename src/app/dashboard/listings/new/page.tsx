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
import { Upload, X, Plus, ArrowLeft } from "lucide-react";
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
  const [vaccineDetails, setVaccineDetails] = useState(
    "Iron shots, Hog Cholera, Dewormed"
  );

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
        images:
          images.length > 0
            ? images
            : [
                "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=1000&q=80",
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

  const inputClass =
    "w-full h-11 px-3.5 text-sm bg-[#FAFAFA] hover:bg-slate-100/70 focus:bg-white border border-slate-200 rounded-lg focus:border-brand-700 focus:ring-0 text-slate-900 placeholder:text-slate-400 transition-colors duration-150";

  return (
    <div className="min-h-screen bg-[#FAFAFA] py-6 sm:py-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/dashboard"
            className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors duration-150"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Bumalik sa Dashboard</span>
          </Link>
          <span className="text-xs font-semibold text-brand-800 bg-brand-50 border border-brand-200 px-2.5 py-1 rounded-md">
            Libreng Mag-post
          </span>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200">
          <div className="pb-6 border-b border-slate-200 space-y-1">
            <h1 className="font-display text-2xl font-bold text-slate-900 tracking-[-0.02em]">
              Magbenta ng Baboy o Biik
            </h1>
            <p className="text-sm text-slate-500">
              Punan ang detalye sa ibaba upang makita agad ng mga mamimili sa inyong probinsya.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="pt-6 space-y-8">
            {/* Section 1: Basic Info & Photos */}
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="listing-title"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  Pamagat ng Post *
                </label>
                <input
                  id="listing-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Hal. High Grade Landrace Piglets (Biik) - Malalakas Kumain"
                  className={inputClass}
                />
              </div>

              <div>
                <span className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Mga Litrato ng Baboy / Kulungan
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {images.map((img, idx) => (
                    <div
                      key={idx}
                      className="relative aspect-square rounded-xl overflow-hidden bg-slate-100 border border-slate-200"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img}
                        alt={`Uploaded preview ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        className="absolute top-1.5 right-1.5 w-8 h-8 rounded-lg bg-[#0F172A]/80 hover:bg-[#0F172A] text-white inline-flex items-center justify-center transition-colors duration-150"
                        aria-label="Tanggalin ang litrato"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}

                  <label className="border border-dashed border-slate-300 hover:border-brand-700 rounded-xl aspect-square flex flex-col items-center justify-center cursor-pointer bg-[#FAFAFA] hover:bg-brand-50/40 transition-colors duration-150 p-2 text-center">
                    <Upload className="w-5 h-5 text-brand-700 mb-1.5" aria-hidden="true" />
                    <span className="text-xs font-semibold text-slate-800">Magdagdag</span>
                    <span className="text-[11px] text-slate-400">Auto-compressed</span>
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
                  <p className="text-xs text-brand-700 font-medium mt-2">
                    Kino-compress ang litrato para sa mabilis na pag-load...
                  </p>
                )}
              </div>
            </div>

            {/* Section 2: Specs & Pricing */}
            <div className="pt-6 border-t border-slate-200 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="listing-category"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Uri ng Baboy *
                  </label>
                  <select
                    id="listing-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as HogCategory)}
                    className={inputClass}
                  >
                    {HOG_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.tagalog} ({cat.label})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="listing-breed"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Lahi (Breed) *
                  </label>
                  <select
                    id="listing-breed"
                    value={breed}
                    onChange={(e) => setBreed(e.target.value)}
                    className={inputClass}
                  >
                    {POPULAR_BREEDS.filter((b) => b !== "All Breeds").map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="listing-weight"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Timbang (kg) *
                  </label>
                  <input
                    id="listing-weight"
                    type="number"
                    step="0.5"
                    required
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    placeholder="14"
                    className={`${inputClass} tabular-nums`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="listing-age"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Edad (weeks) *
                  </label>
                  <input
                    id="listing-age"
                    type="number"
                    required
                    value={ageWeeks}
                    onChange={(e) => setAgeWeeks(Number(e.target.value))}
                    placeholder="6"
                    className={`${inputClass} tabular-nums`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="listing-qty"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Dami ng Ulo *
                  </label>
                  <input
                    id="listing-qty"
                    type="number"
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    placeholder="10"
                    className={`${inputClass} tabular-nums`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <div>
                  <label
                    htmlFor="listing-price"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Presyo bawat Ulo (PHP) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 font-semibold text-sm">
                      &#8369;
                    </span>
                    <input
                      id="listing-price"
                      type="number"
                      required
                      value={price}
                      onChange={(e) => setPrice(Number(e.target.value))}
                      placeholder="3200"
                      className={`${inputClass} pl-8 font-semibold tabular-nums`}
                    />
                  </div>
                </div>

                <label className="min-h-[44px] flex items-center gap-2.5 px-3.5 rounded-lg border border-slate-200 bg-[#FAFAFA] cursor-pointer text-sm font-medium text-slate-800">
                  <input
                    type="checkbox"
                    checked={negotiable}
                    onChange={(e) => setNegotiable(e.target.checked)}
                    className="w-4 h-4 text-brand-700 rounded border-slate-300 focus:ring-brand-700"
                  />
                  <span>Negotiable (Maaari pang tawaran)</span>
                </label>
              </div>
            </div>

            {/* Section 3: Location, Description & Health */}
            <div className="pt-6 border-t border-slate-200 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="listing-province"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Probinsya *
                  </label>
                  <select
                    id="listing-province"
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    className={inputClass}
                  >
                    {MAJOR_PROVINCES.filter((p) => p !== "All Provinces").map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="listing-city"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Bayan o Lungsod *
                  </label>
                  <input
                    id="listing-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Hal. Lipa City"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="listing-barangay"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Barangay (Opsyonal)
                  </label>
                  <input
                    id="listing-barangay"
                    type="text"
                    value={barangay}
                    onChange={(e) => setBarangay(e.target.value)}
                    placeholder="Hal. Sabang"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="listing-description"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  Buong Paliwanag at Kalagayan ng Baboy *
                </label>
                <textarea
                  id="listing-description"
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ilarawan ang lakas kumain, uri ng pakain, kasaysayan ng kulungan, at tuntunin sa pickup o delivery..."
                  className="w-full p-3.5 text-sm bg-[#FAFAFA] hover:bg-slate-100/70 focus:bg-white border border-slate-200 rounded-lg focus:border-brand-700 focus:ring-0 text-slate-900 placeholder:text-slate-400 leading-relaxed transition-colors duration-150"
                />
              </div>

              <div className="bg-brand-50/60 p-4 rounded-xl border border-brand-200 space-y-3">
                <label className="min-h-[36px] flex items-center gap-2.5 cursor-pointer text-sm font-semibold text-brand-950">
                  <input
                    type="checkbox"
                    checked={isVaccinated}
                    onChange={(e) => setIsVaccinated(e.target.checked)}
                    className="w-4 h-4 text-brand-700 rounded border-brand-300 focus:ring-brand-700"
                  />
                  <span>May kumpletong bakuna at deworming</span>
                </label>

                {isVaccinated && (
                  <div>
                    <label
                      htmlFor="vaccine-details"
                      className="block text-xs font-medium text-brand-900 mb-1.5"
                    >
                      Tala ng Bakuna / Gamot
                    </label>
                    <input
                      id="vaccine-details"
                      type="text"
                      value={vaccineDetails}
                      onChange={(e) => setVaccineDetails(e.target.value)}
                      placeholder="Hal. Iron shots, Hog Cholera, Dewormed, Vitamins"
                      className="w-full h-11 px-3.5 bg-white border border-brand-200 rounded-lg text-sm text-slate-800 focus:border-brand-700 focus:ring-0"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Form Footer Actions */}
            <div className="pt-6 border-t border-slate-200 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3">
              <Link
                href="/dashboard"
                className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm border border-slate-300 transition-colors duration-150"
              >
                Kanselahin
              </Link>
              <button
                type="submit"
                disabled={submitting}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-brand-700 hover:bg-brand-800 text-white font-semibold text-sm transition-colors duration-150 disabled:opacity-50"
              >
                <Plus className="w-4 h-4" />
                <span>{submitting ? "Pino-post..." : "I-publish ang Post (Libre)"}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
