import { Metadata } from "next";
import { MarketplaceService } from "@/lib/data/marketplace-service";
import { ListingCard } from "@/components/marketplace/ListingCard";
import Link from "next/link";
import { MapPin, ShieldCheck, ChevronRight, Sparkles, PlusCircle } from "lucide-react";

interface RegionInfo {
  name: string;
  tagline: string;
  description: string;
}

const REGIONS_MAP: Record<string, RegionInfo> = {
  batangas: {
    name: "Batangas",
    tagline: "Pusod ng Hog Industry sa Calabarzon",
    description: "Tanyag sa mga de-kalidad na Landrace, Large White, at Pietrain cross na biik. Direktang makipag-ugnayan sa mga hog raisers mula Lipa City, Tanauan, San Jose, at Rosario.",
  },
  bulacan: {
    name: "Bulacan",
    tagline: "Sentro ng Commercial Swine Farms sa Central Luzon",
    description: "Pangunahing pinagkukunan ng ready-to-harvest fatteners at high-yielding gilts sa San Ildefonso, San Miguel, at Santa Maria.",
  },
  cebu: {
    name: "Cebu",
    tagline: "Kabisera ng Masasarap na Lechon at Native Pigs",
    description: "Bumili ng organic native baboy damo, piglets, at fattener para sa okasyon, fiesta, at litsunan sa Cebu City, Talisay, at Carcar.",
  },
  davao: {
    name: "Davao del Sur",
    tagline: "Genetics & Breeder Swine Hub sa Mindanao",
    description: "Nangungunang purebred Duroc boars, semen straws, at F1 gilts para sa mga modernized piggeries sa Calinan at Davao Region.",
  },
  pampanga: {
    name: "Pampanga",
    tagline: "Processed Meat & Culinary Livestock Hub",
    description: "Sariwang karne at buhay na baboy para sa tocino, longganisa, at wholesale trading sa San Fernando at Guagua.",
  },
  bukidnon: {
    name: "Bukidnon",
    tagline: "Highland Free-Range at Native Pig Haven",
    description: "Malamig na klima para sa malulusog na baboy. Organikong pinalalaki sa Malaybalay at Valencia City.",
  },
  iloilo: {
    name: "Iloilo",
    tagline: "Western Visayas Swine Trading Hub",
    description: "Mabilis lumaking biik at commercial swine para sa Iloilo City, Pototan, at Passi City.",
  },
  bicol: {
    name: "Camarines Sur",
    tagline: "Bicol Region Native & Crossbred Livestock",
    description: "Lokal na biik at fatteners mula sa Naga City, Iriga, at Pili.",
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
    <div className="min-h-screen bg-slate-50 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-1.5">
          <Link href="/" className="hover:text-brand-700 transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-900 font-medium">{reg.name}</span>
        </nav>

        {/* Region Hero Banner */}
        <div className="bg-gradient-to-r from-brand-900 via-brand-800 to-slate-900 text-white p-8 sm:p-10 rounded-3xl relative overflow-hidden shadow-xl">
          <div className="max-w-2xl relative z-10 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-semibold border border-brand-500/30">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              Probinsya ng {reg.name}
            </div>

            <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-snug">
              Baboy at Biik for Sale sa <span className="text-emerald-400">{reg.name}</span>
            </h1>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              {reg.description}
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/dashboard/listings/new"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs shadow-md transition"
              >
                <PlusCircle className="w-4 h-4" />
                Mag-post ng Baboy sa {reg.name}
              </Link>
              <Link
                href="/"
                className="px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 font-medium text-xs border border-slate-700 transition"
              >
                Tingnan ang Ibang Probinsya
              </Link>
            </div>
          </div>
        </div>

        {/* Listings Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-black text-slate-900">
                Lahat ng Post sa {reg.name} ({listings.length})
              </h2>
              <p className="text-xs text-slate-500">
                Direktang makipag-ugnayan sa mga farm sa lugar na ito
              </p>
            </div>
          </div>

          {listings.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {listings.map((item) => (
                <ListingCard key={item.id} listing={item} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-md mx-auto space-y-3">
              <MapPin className="w-10 h-10 text-brand-600 mx-auto" />
              <h3 className="text-base font-bold text-slate-900">
                Wala pang post sa {reg.name}
              </h3>
              <p className="text-xs text-slate-500">
                Ikaw ba ay may babuyan sa {reg.name}? Maging unang mag-post ng iyong mga biik o baboy nang libre!
              </p>
              <Link
                href="/dashboard/listings/new"
                className="inline-flex items-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold rounded-xl transition"
              >
                <PlusCircle className="w-4 h-4" /> Magbenta Ngayon
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
