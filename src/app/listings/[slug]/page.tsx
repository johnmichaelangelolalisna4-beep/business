import { Suspense } from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MarketplaceService } from "@/lib/data/marketplace-service";
import { formatCurrency, formatWeight, timeAgo } from "@/lib/utils";
import { ListingGallery } from "@/components/marketplace/ListingGallery";
import { ListingCard } from "@/components/marketplace/ListingCard";
import { FeedGridSkeleton } from "@/components/marketplace/ListingSkeletons";
import { ContactModalTrigger } from "./ContactModalTrigger";
import { ReportModalTrigger } from "./ReportModalTrigger";
import {
  MapPin,
  Calendar,
  Scale,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Heart,
  Share2,
  ChevronRight,
  Info,
  Syringe,
  Layers,
  Sparkles,
  Phone,
} from "lucide-react";

interface PageProps {
  params: { slug: string };
}

// Dynamic SEO Metadata per listing
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const listing = await MarketplaceService.getListingByIdOrSlug(params.slug);
  if (!listing) {
    return {
      title: "Hindi Nahanap ang Listing (Listing Not Found)",
      description: "Maaaring nabenta na o tinanggal ng nagbebenta ang post na ito.",
    };
  }

  const title = `${listing.breed} (${listing.category}) for Sale in ${listing.location} - ${formatCurrency(
    listing.price
  )}`;
  const description = `${listing.title}. Timbang: ${listing.weight_kg}kg, Edad: ${
    listing.age_weeks
  } linggo. ${listing.description.slice(0, 150)}...`;

  const primaryImage = listing.images[0] || "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=1200&q=80";

  return {
    title,
    description,
    keywords: [
      `${listing.breed} for sale`,
      `pig for sale ${listing.city}`,
      `baboy for sale ${listing.province}`,
      `${listing.category} price philippines`,
      listing.location,
    ],
    openGraph: {
      title,
      description,
      type: "website",
      images: [
        {
          url: primaryImage,
          width: 1200,
          height: 630,
          alt: listing.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [primaryImage],
    },
  };
}

export default async function ListingDetailPage({ params }: PageProps) {
  const listing = await MarketplaceService.getListingByIdOrSlug(params.slug);
  if (!listing) {
    notFound();
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://baboyhub.ph";
  const canonicalUrl = `${siteUrl}/listings/${listing.slug}`;

  // 1. Schema.org Product / Offer Structured Data
  const productJsonLd = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: listing.title,
    image: listing.images,
    description: listing.description,
    sku: listing.id,
    category: `Livestock > Swine > ${listing.category}`,
    offers: {
      "@type": "Offer",
      url: canonicalUrl,
      priceCurrency: "PHP",
      price: listing.price,
      priceValidUntil: "2027-12-31",
      itemCondition: "https://schema.org/NewCondition",
      availability:
        listing.status === "available"
          ? "https://schema.org/InStock"
          : "https://schema.org/SoldOut",
      seller: {
        "@type": "Person",
        name: listing.seller?.full_name || "BaboyHub Verified Raiser",
      },
    },
  };

  // 2. Schema.org BreadcrumbList Structured Data
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: `Baboy sa ${listing.province}`,
        item: `${siteUrl}/pigs-for-sale/${listing.province.toLowerCase().replace(/\s+/g, "-")}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: listing.title,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50 py-6 sm:py-10">
      {/* Inject JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-500 flex items-center gap-1.5 flex-wrap">
          <Link href="/" className="hover:text-brand-700 transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link
            href={`/pigs-for-sale/${listing.province.toLowerCase().replace(/\s+/g, "-")}`}
            className="hover:text-brand-700 transition"
          >
            {listing.province}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-900 font-medium truncate max-w-xs">{listing.title}</span>
        </nav>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Image Gallery & Description (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <ListingGallery images={listing.images} title={listing.title} />

            {/* Comprehensive Specifications Table */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Layers className="w-4 h-4 text-brand-600" />
                Mga Detalye at Katangian ng Baboy (Specs)
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  <span className="text-slate-400 block text-[11px]">Lahi (Breed)</span>
                  <span className="font-bold text-slate-800 text-sm">{listing.breed}</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  <span className="text-slate-400 block text-[11px]">Uri (Category)</span>
                  <span className="font-bold text-slate-800 text-sm capitalize">{listing.category}</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  <span className="text-slate-400 block text-[11px]">Timbang (Weight)</span>
                  <span className="font-bold text-brand-700 text-sm">{formatWeight(listing.weight_kg)}</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  <span className="text-slate-400 block text-[11px]">Edad (Age)</span>
                  <span className="font-bold text-slate-800 text-sm">{listing.age_weeks} weeks</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  <span className="text-slate-400 block text-[11px]">Dami (Available)</span>
                  <span className="font-bold text-slate-800 text-sm">{listing.quantity} heads</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  <span className="text-slate-400 block text-[11px]">Katayuan (Status)</span>
                  <span className={`font-bold text-sm uppercase ${
                    listing.status === "available" ? "text-emerald-600" : "text-amber-600"
                  }`}>
                    {listing.status}
                  </span>
                </div>
              </div>

              {/* Health & Vaccination Banner */}
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 flex items-start gap-3">
                <Syringe className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <h4 className="font-bold text-emerald-950">Bakuna at Pangangalaga (Health Records)</h4>
                  <p className="text-emerald-800 mt-0.5 leading-relaxed">
                    {listing.is_vaccinated
                      ? `Kumpleto sa turok at deworming. Tala: ${listing.vaccine_details || "Iron shots, Hog Cholera, Dewormed"}.`
                      : "Pakitanong sa nagtitinda ang kasalukuyang bakuna at gamot."}
                  </p>
                </div>
              </div>

              {/* Full Description */}
              <div className="pt-2">
                <h3 className="text-sm font-bold text-slate-900 mb-2">Paliwanag mula sa Nagbebenta</h3>
                <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
                  {listing.description}
                </p>
              </div>
            </div>

            {/* Location & Biosecurity Advice */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-600" />
                Lokasyon ng Kulungan / Farm
              </h2>
              <p className="text-xs text-slate-600">
                {listing.barangay ? `${listing.barangay}, ` : ""}
                {listing.city}, {listing.province}
              </p>

              <div className="h-44 w-full bg-slate-100 rounded-2xl border border-slate-200 flex flex-col items-center justify-center text-center p-4">
                <MapPin className="w-8 h-8 text-brand-600 mb-1 animate-bounce" />
                <span className="text-xs font-bold text-slate-800">{listing.location}</span>
                <span className="text-[11px] text-slate-500 mt-0.5">
                  General location ipinapakita para sa biosecurity ng babuyan. Tawagan ang seller para sa eksaktong direksyon.
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Pricing & Seller Contact Card (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="sticky top-20 bg-white rounded-3xl p-6 border border-slate-200 shadow-card space-y-6">
              {/* Price & Tag */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Presyo</span>
                  {listing.negotiable ? (
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                      Negotiable (Pwede Tawaran)
                    </span>
                  ) : (
                    <span className="text-xs text-slate-500 font-medium bg-slate-100 px-2 py-0.5 rounded-md">
                      Fixed / Last Price
                    </span>
                  )}
                </div>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-black text-brand-800 tracking-tight">
                    {formatCurrency(listing.price)}
                  </span>
                  <span className="text-xs text-slate-400">bawat ulo (per head)</span>
                </div>
              </div>

              {/* Title */}
              <h1 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                {listing.title}
              </h1>

              {/* Action Buttons: Call, Message, Contact Modal */}
              <div className="space-y-3">
                <ContactModalTrigger listing={listing} />

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <a
                    href={`tel:${listing.seller?.phone?.replace(/[^0-9]/g, "") || "09178421928"}`}
                    className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold transition"
                  >
                    <Phone className="w-3.5 h-3.5 text-brand-700" />
                    Direktang Tawag
                  </a>

                  <ReportModalTrigger listing={listing} />
                </div>
              </div>

              {/* Seller Profile Box */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Tungkol sa Nagbebenta
                </h3>

                <div className="flex items-center gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                  <div className="w-12 h-12 rounded-2xl bg-brand-200 text-brand-900 font-black text-base flex items-center justify-center shrink-0 border border-brand-300 overflow-hidden">
                    {listing.seller?.avatar_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={listing.seller.avatar_url}
                        alt={listing.seller.full_name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      listing.seller?.full_name?.charAt(0) || "S"
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1">
                      <h4 className="text-sm font-bold text-slate-900 truncate">
                        {listing.seller?.full_name}
                      </h4>
                      {listing.seller?.is_verified && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-slate-500 truncate">{listing.seller?.farm_name}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Miyembro mula {listing.seller?.created_at?.slice(0, 4) || "2023"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Buyer Safety Tips */}
              <div className="p-3.5 bg-amber-50/80 rounded-2xl border border-amber-200 text-[11px] text-amber-900 space-y-1">
                <p className="font-bold flex items-center gap-1 text-amber-950">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                  Paalala sa Pagbili (Buyer Biosecurity)
                </p>
                <p className="leading-relaxed">
                  Laging bisitahin at tingnan ang baboy bago magbayad. Humingi ng kopya ng Local Government / City Vet permit bago i-transport ang baboy sa ibang bayan.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Similar / Related Listings (Streamed via React Suspense) */}
        <Suspense
          fallback={
            <div className="mt-16 pt-10 border-t border-slate-200 space-y-6">
              <div className="h-6 w-64 bg-slate-200 rounded-md animate-pulse" />
              <FeedGridSkeleton count={4} />
            </div>
          }
        >
          <RelatedListingsSection
            currentId={listing.id}
            breed={listing.breed}
            province={listing.province}
          />
        </Suspense>
      </div>
    </div>
  );
}

async function RelatedListingsSection({
  currentId,
  breed,
  province,
}: {
  currentId: string;
  breed: string;
  province: string;
}) {
  const relatedListings = await MarketplaceService.getRelatedListings(
    currentId,
    breed,
    province
  );

  if (relatedListings.length === 0) {
    return null;
  }

  return (
    <div className="mt-16 pt-10 border-t border-slate-200 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-900">
            Iba Pang Baboy na Malapit o Katulad na Lahi
          </h2>
          <p className="text-xs text-slate-500">
            Kaugnay na post sa {province} o lahing {breed}
          </p>
        </div>
        <Link
          href={`/?province=${province}`}
          className="text-xs font-bold text-brand-700 hover:text-brand-800"
        >
          Tingnan Lahat &rarr;
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {relatedListings.map((item) => (
          <ListingCard key={item.id} listing={item} />
        ))}
      </div>
    </div>
  );
}
