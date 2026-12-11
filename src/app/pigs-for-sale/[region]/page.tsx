import { Metadata } from "next";
import { MarketplaceService } from "@/lib/data/marketplace-service";
import { ListingCard } from "@/components/marketplace/ListingCard";
import Link from "next/link";
import { MapPin, ChevronRight, Plus, ArrowLeft } from "lucide-react";

interface RegionInfo {
  name: string;
  tagline: string;
  description: string;
}

const REGIONS_MAP: Record<string, RegionInfo> = {
  batangas: {
    name: "Batangas",
    tagline: "Pusod ng Hog Industry sa Calabarzon",
    description:
      "Tanyag sa mga de-kalidad na Landrace, Large White, at Pietrain cross na biik. Direktang makipag-ugnayan sa mga hog raisers mula Lipa City, Tanauan, San Jose, at Rosario.",
  },
  bulacan: {
    name: "Bulacan",
    tagline: "Sentro ng Commercial Swine Farms sa Central Luzon",
    description:
      "Pangunahing pinagkukunan ng ready-to-harvest fatteners at high-yielding gilts sa San Ildefonso, San Miguel, at Santa Maria.",
  },
  cebu: {
    name: "Cebu",
    tagline: "Kabisera ng Masasarap na Lechon at Native Pigs",
    description:
      "Bumili ng organic native baboy damo, piglets, at fattener para sa okasyon, fiesta, at litsunan sa Cebu City, Talisay, at Carcar.",
  },
  davao: {
    name: "Davao del Sur",
    tagline: "Genetics & Breeder Swine Hub sa Mindanao",
    description:
      "Nangungunang purebred Duroc boars, semen straws, at F1 gilts para sa mga modernized piggeries sa Calinan at Davao Region.",
  },
  pampanga: {
    name: "Pampanga",
    tagline: "Processed Meat & Culinary Livestock Hub",
    description:
      "Sariwang karne at buhay na baboy para sa tocino, longganisa, at wholesale trading sa San Fernando at Guagua.",
  },
  bukidnon: {
    name: "Bukidnon",
    tagline: "Highland Free-Range at Native Pig Haven",
    description:
      "Malamig na klima para sa malulusog na baboy. Organikong pinalalaki sa Malaybalay at Valencia City.",
  },
  iloilo: {
    name: "Iloilo",
    tagline: "Western Visayas Swine Trading Hub",
    description:
      "Mabilis lumaking biik at commercial swine para sa Iloilo City, Pototan, at Passi City.",
  },
  bicol: {
    name: "Camarines Sur",
    tagline: "Bicol Region Native & Crossbred Livestock",
    description:
      "Lokal na biik at fatteners mula sa Naga City, Iriga, at Pili.",
  },
};

interface PageProps {
  params: { region: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const regKey = params.region.toLowerCase();
  const reg = REGIONS_MAP[regKey] || {
    name: params.region.charAt(0).toUpperCase() + params.region.slice(1),
    tagline: "Lokal na Hog Raising at Piggery",
    description: `Bumili at magbenta ng baboy at biik sa ${params.region}.`,
  };

  const title = `Baboy at Biik for Sale sa ${reg.name} - BaboyHub PH`;
  const description = `Maghanap ng baboy, biik (piglets), fatteners, at breeders for sale sa ${reg.name}. ${reg.description}`;

  return {
    title,
    description,
    keywords: [
      `baboy for sale sa ${reg.name}`,
      `biik for sale ${reg.name}`,
      `piglets for sale ${reg.name}`,
      `piggery farms in ${reg.name}`,
      `lechon baboy ${reg.name}`,
    ],
    openGraph: {
      title,
      description,
      type: "website",
    },
  };
}

export default async function RegionLandingPage({ params }: PageProps) {
  const regKey = params.region.toLowerCase();
  const reg = REGIONS_MAP[regKey] || {
    name: params.region.charAt(0).toUpperCase() + params.region.slice(1),
    tagline: "Lokal na Piggery at Livestock Feed",
    description: `Tingnan ang pinakabagong bentahan ng baboy at biik sa ${params.region}.`,
  };

  const listings = await MarketplaceService.getListings({
    province: reg.name,
  });

  const totalHeads = listings.reduce((sum, item) => sum + item.quantity, 0);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://baboyhub.ph";
  const canonicalUrl = `${siteUrl}/pigs-for-sale/${params.region}`;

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
        name: `Baboy for Sale sa ${reg.name}`,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] py-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="text-xs font-medium text-slate-500 flex items-center gap-1.5"
        >
          <Link href="/" className="hover:text-brand-700 transition-colors duration-150">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-slate-900">{reg.name}</span>
        </nav>

        {/* Clean Asymmetric Region Header */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-800 text-xs font-semibold">
              <MapPin className="w-3.5 h-3.5 text-brand-700" aria-hidden="true" />
              <span>Probinsya ng {reg.name}</span>
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.025em] text-slate-900 leading-tight">
                Baboy at Biik for Sale sa{" "}
                <span className="text-brand-700">{reg.name}</span>
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                {reg.description}
              </p>
            </div>

            <div className="pt-1 flex flex-wrap gap-3">
              <Link
                href="/dashboard/listings/new"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-brand-700 hover:bg-brand-800 text-white font-semibold text-sm transition-colors duration-150"
              >
                <Plus className="w-4 h-4" />
                <span>Mag-post ng Baboy sa {reg.name}</span>
              </Link>
              <Link
                href="/"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm border border-slate-300 transition-colors duration-150"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Ibang Probinsya</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-3">
            <div className="bg-[#FAFAFA] border border-slate-200 rounded-xl p-4 space-y-1">
              <span className="text-xs font-medium text-slate-500 block">Active Posts</span>
              <span className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                {listings.length}
              </span>
            </div>
            <div className="bg-[#FAFAFA] border border-slate-200 rounded-xl p-4 space-y-1">
              <span className="text-xs font-medium text-slate-500 block">Total Heads</span>
              <span className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                {totalHeads}
              </span>
            </div>
            <div className="col-span-2 bg-[#FAFAFA] border border-slate-200 rounded-xl p-4">
              <span className="text-xs font-semibold text-slate-900 block">
                {reg.tagline}
              </span>
              <span className="text-xs text-slate-500 block mt-0.5">
                Direktang ugnayan sa mga farm owner
              </span>
            </div>
          </div>
        </section>

        {/* Listings Section */}
        <section className="space-y-6">
          <div className="flex items-end justify-between border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 tracking-[-0.02em] tabular-nums">
                Mga Post sa {reg.name} ({listings.length})
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Direktang makipag-ugnayan sa mga lokal na hog raiser
              </p>
            </div>
          </div>

          {listings.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {listings.map((item) => (
                <ListingCard key={item.id} listing={item} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-8 sm:p-12 text-center border border-slate-200 max-w-md mx-auto space-y-4">
              <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 text-slate-500 flex items-center justify-center mx-auto">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900">
                  Wala pang post sa {reg.name}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  May babuyan ka ba sa {reg.name}? Maging unang mag-post ng iyong mga biik o baboy nang libre.
                </p>
              </div>
              <Link
                href="/dashboard/listings/new"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-700 hover:bg-brand-800 text-white text-sm font-semibold rounded-lg transition-colors duration-150"
              >
                <Plus className="w-4 h-4" />
                <span>Magbenta Ngayon</span>
              </Link>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
