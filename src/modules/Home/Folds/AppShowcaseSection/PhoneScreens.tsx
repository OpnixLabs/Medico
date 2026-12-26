import {
  Bookmark01Icon,
  Comment01Icon,
  FavouriteIcon,
  Search01Icon,
  SentIcon,
  ShoppingBag01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import { PhoneMockup } from "@/shared";

const stories = [
  {
    label: "lucknow",
    image:
      "https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&w=200&q=80",
    ring: "from-emerald-400 to-teal-700",
  },
  {
    label: "kanpur",
    image:
      "https://images.unsplash.com/photo-1687200266857-764ef12cfdd1?auto=format&fit=crop&w=200&q=80",
    ring: "from-teal-300 to-emerald-700",
  },
  {
    label: "noida",
    image:
      "https://images.unsplash.com/photo-1763668331599-487470fb85b2?auto=format&fit=crop&w=200&q=80",
    ring: "from-amber-300 to-emerald-700",
  },
  {
    label: "varanasi",
    image:
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=200&q=80",
    ring: "from-emerald-300 to-green-800",
  },
];

const catalogProducts = [
  {
    name: "Dolo 650 Tablets",
    price: "₹32.00",
    rating: "4.9",
    city: "Lucknow",
    image:
      "https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Vitamin B-Complex",
    price: "₹145.00",
    rating: "4.8",
    city: "Kanpur",
    image:
      "https://images.unsplash.com/photo-1687200266857-764ef12cfdd1?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Vitamin D3 Softgels",
    price: "₹180.00",
    rating: "4.9",
    city: "Noida",
    image:
      "https://images.unsplash.com/photo-1763668331599-487470fb85b2?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Health Check Kit",
    price: "₹249.00",
    rating: "4.7",
    city: "Varanasi",
    image:
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=600&q=80",
  },
];

export function FeedPhone() {
  return (
    <PhoneMockup>
      <div className="flex h-full flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 pt-2 pb-2">
          <span className="text-[15px] font-semibold tracking-tight">
            For you
          </span>
          <div className="flex items-center gap-3 text-white/90">
            <HugeiconsIcon
              icon={FavouriteIcon}
              strokeWidth={1.8}
              className="size-4"
            />
            <HugeiconsIcon
              icon={SentIcon}
              strokeWidth={1.8}
              className="size-4"
            />
          </div>
        </div>

        {/* Real photo story rings */}
        <div className="flex items-center justify-between gap-2 px-3 pb-2.5">
          {stories.map((story) => (
            <div key={story.label} className="flex flex-col items-center gap-1">
              <span
                className={`rounded-full bg-gradient-to-tr ${story.ring} p-[2px]`}
              >
                <span className="relative block size-11 overflow-hidden rounded-full border-2 border-[#0a0c0b]">
                  <Image
                    src={story.image}
                    alt={`${story.label} pharmacy`}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </span>
              </span>
              <span className="text-[9px] text-white/75">{story.label}</span>
            </div>
          ))}
        </div>

        {/* Post header */}
        <div className="flex items-center justify-between px-3 py-1.5">
          <div className="flex items-center gap-2">
            <span className="relative flex size-6 items-center justify-center overflow-hidden rounded-full bg-white p-1">
              <Image
                src="/logo.webp"
                alt="medico logo"
                width={16}
                height={16}
                className="object-contain"
              />
            </span>
            <div className="leading-tight">
              <p className="text-[11px] font-semibold">medico.lucknow</p>
              <p className="text-[9px] text-white/60">UP FSDA Verified</p>
            </div>
          </div>
          <span className="text-xs text-white/60">•••</span>
        </div>

        {/* Main feed photo */}
        <div className="relative w-full flex-1 overflow-hidden bg-[#123026]">
          <Image
            src="/images/medico-feed.webp"
            alt="Pharmacy vitamin and wellness bottles"
            fill
            sizes="292px"
            className="object-cover"
          />
          <span className="absolute top-2.5 right-2.5 rounded-full bg-black/55 px-2 py-0.5 text-[9px] font-medium text-white backdrop-blur-sm">
            1/3
          </span>
        </div>

        {/* CTA bar */}
        <div className="flex items-center justify-between bg-[#142a21] px-3.5 py-2.5">
          <span className="text-[11px] font-semibold text-white">
            Order medicines
          </span>
          <span className="text-xs text-emerald-300">&rsaquo;</span>
        </div>

        {/* Actions */}
        <div className="px-3.5 pt-2 pb-5">
          <div className="flex items-center justify-between text-white/90">
            <div className="flex items-center gap-3">
              <HugeiconsIcon
                icon={FavouriteIcon}
                strokeWidth={1.8}
                className="size-4"
              />
              <HugeiconsIcon
                icon={Comment01Icon}
                strokeWidth={1.8}
                className="size-4"
              />
              <HugeiconsIcon
                icon={SentIcon}
                strokeWidth={1.8}
                className="size-4"
              />
            </div>
            <div className="flex gap-1">
              <span className="size-1 rounded-full bg-emerald-400" />
              <span className="size-1 rounded-full bg-white/30" />
              <span className="size-1 rounded-full bg-white/30" />
            </div>
            <HugeiconsIcon
              icon={Bookmark01Icon}
              strokeWidth={1.8}
              className="size-4"
            />
          </div>
          <p className="mt-1.5 text-[10px] font-semibold text-white/90">
            2,184 orders this week
          </p>
        </div>
      </div>
    </PhoneMockup>
  );
}

export function ExpressPhone() {
  return (
    <PhoneMockup elevated>
      <div className="relative -mt-[30px] h-[556px] w-full overflow-hidden">
        <Image
          src="/images/medico-express.webp"
          alt="Medico express pharmacy kit"
          fill
          sizes="292px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/88" />

        {/* Top feed tabs */}
        <div className="relative z-10 flex items-center justify-center gap-4 pt-12 text-[12px] font-medium">
          <span className="text-white/70">Nearby</span>
          <span className="border-b-2 border-white pb-0.5 text-white">
            Express
          </span>
        </div>

        {/* Right rail actions */}
        <div className="absolute right-3 bottom-24 z-10 flex flex-col items-center gap-3.5 text-white/95">
          <div className="relative">
            <span className="relative flex size-8 items-center justify-center overflow-hidden rounded-full border border-white/70 bg-white p-1">
              <Image
                src="/logo.webp"
                alt="medico logo"
                width={20}
                height={20}
                className="object-contain"
              />
            </span>
            <span className="absolute -bottom-1 left-1/2 flex size-3.5 -translate-x-1/2 items-center justify-center rounded-full bg-emerald-500 text-[9px] font-bold text-white">
              +
            </span>
          </div>
          <div className="flex flex-col items-center gap-0.5">
            <HugeiconsIcon
              icon={FavouriteIcon}
              strokeWidth={1.8}
              className="size-5"
            />
            <span className="text-[9px]">9,300</span>
          </div>
          <div className="flex flex-col items-center gap-0.5">
            <HugeiconsIcon
              icon={Comment01Icon}
              strokeWidth={1.8}
              className="size-5"
            />
            <span className="text-[9px]">242</span>
          </div>
          <div className="flex flex-col items-center gap-0.5">
            <HugeiconsIcon
              icon={Bookmark01Icon}
              strokeWidth={1.8}
              className="size-5"
            />
            <span className="text-[9px]">1,540</span>
          </div>
          <HugeiconsIcon icon={SentIcon} strokeWidth={1.8} className="size-4" />
        </div>

        {/* Bottom card copy + CTA */}
        <div className="absolute inset-x-3.5 bottom-7 z-10">
          <p className="text-[12px] font-semibold">medico express</p>
          <p className="text-[9px] text-white/70">Hazratganj, Lucknow</p>
          <p className="mt-1.5 max-w-[196px] text-[11px] leading-snug text-white/90">
            Upload your prescription. Ready for quick pickup in 30 mins.
          </p>
          <p className="mt-1 text-[9px] text-white/60">
            Form 20/21 verified · Licensed counter
          </p>

          <button
            type="button"
            className="mt-3 flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-[#0d6e47] text-[12px] font-semibold text-white shadow-sm transition-colors hover:bg-[#095a3a]"
          >
            <HugeiconsIcon
              icon={ShoppingBag01Icon}
              strokeWidth={2}
              className="size-3.5"
            />
            <span>Order now</span>
          </button>
        </div>
      </div>
    </PhoneMockup>
  );
}

export function CatalogPhone() {
  return (
    <PhoneMockup>
      <div className="px-3.5 pt-2">
        {/* Search bar */}
        <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-[11px] text-white/85">
          <HugeiconsIcon
            icon={Search01Icon}
            strokeWidth={1.8}
            className="size-3.5 text-white/60"
          />
          <span className="truncate">paracetamol 650mg</span>
        </div>

        {/* Tabs */}
        <div className="mt-3 flex items-center gap-4 border-b border-white/10 pb-2 text-[11px]">
          <span className="text-white/55">All</span>
          <span className="relative font-semibold text-white after:absolute after:inset-x-0 after:-bottom-2 after:h-[2px] after:bg-emerald-500">
            Medicines
          </span>
          <span className="text-white/55">Stores</span>
        </div>

        {/* Filter chips */}
        <div className="mt-3 flex gap-1.5 overflow-hidden">
          {["Under ₹250", "In stock", "Verified Rx"].map((chip) => (
            <span
              key={chip}
              className="shrink-0 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[9px] text-white/85"
            >
              {chip}
            </span>
          ))}
        </div>

        <p className="mt-3 text-[10px] font-semibold text-white/90">
          Available nearby
        </p>

        {/* Real photo 2x2 product grid */}
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          {catalogProducts.map((product) => (
            <div key={product.name} className="space-y-1.5">
              <div className="relative h-[112px] overflow-hidden rounded-xl bg-white/10">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="130px"
                  className="object-cover"
                />
                <span className="absolute top-1.5 right-1.5 flex size-5 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-xs">
                  <HugeiconsIcon
                    icon={FavouriteIcon}
                    strokeWidth={1.8}
                    className="size-2.5"
                  />
                </span>
              </div>
              <div className="leading-tight">
                <p className="truncate text-[10px] font-medium text-white/95">
                  {product.name}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-white">
                  {product.price}
                </p>
                <p className="mt-0.5 text-[8.5px] text-amber-300/90">
                  ★ {product.rating}{" "}
                  <span className="text-white/55">· {product.city}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PhoneMockup>
  );
}
