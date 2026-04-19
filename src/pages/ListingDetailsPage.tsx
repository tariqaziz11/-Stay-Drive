import React from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, MapPin, Users, Fuel, Gauge, Wifi, ShieldCheck, CheckCircle2, Home as HomeIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ImageGallery } from "@/components/details/ImageGallery";
import { BookingWidget } from "@/components/details/BookingWidget";
import { useQuery } from "convex/react";
import { api } from "@convex/_generated/api";
import { Skeleton } from "@/components/ui/skeleton";
export default function ListingDetailsPage() {
  const { type, id } = useParams<{ type: "car" | "apartment"; id: string }>();
  const listingData = useQuery(api.listings.getListing, { 
    id: id || "", 
    type: type as "car" | "apartment" 
  });
  if (listingData === undefined) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-8">
        <Skeleton className="h-12 w-1/2" />
        <Skeleton className="h-[500px] w-full rounded-3xl" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
          <Skeleton className="h-[400px] w-full rounded-3xl" />
        </div>
      </div>
    );
  }
  if (!listingData) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <h2 className="text-2xl font-bold">Listing not found</h2>
        <p className="text-slate-500">The requested property or vehicle is unavailable.</p>
      </div>
    );
  }
  const isCar = type === "car";
  const title = isCar ? `${listingData.brand} ${listingData.model}` : listingData.name;
  const price = isCar ? listingData.pricePerDay : listingData.pricePerNight;
  const features = isCar ? listingData.features : listingData.amenities;
  const specs = isCar 
    ? [{ label: `${listingData.seats} Seats`, icon: Users }, { label: listingData.fuelType, icon: Fuel }, { label: listingData.transmission, icon: Gauge }]
    : [{ label: `${listingData.bedrooms} Beds`, icon: Users }, { label: "High-Speed", icon: Wifi }, { label: listingData.type, icon: HomeIcon }];
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Badge variant="secondary" className="bg-amber-100 text-amber-700 hover:bg-amber-100 border-none font-bold uppercase tracking-wider text-[10px]">
                Premium Choice
              </Badge>
              <div className="flex items-center gap-1 text-sm font-bold text-primary">
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                {listingData.rating} <span className="text-slate-400 font-medium">(Verified)</span>
              </div>
            </div>
            <h1 className="text-3xl md:text-5xl font-display font-bold text-primary tracking-tight">{title}</h1>
            <div className="flex items-center gap-1 text-slate-500 mt-2">
              <MapPin className="w-4 h-4" />
              <span className="text-sm font-medium">{listingData.location}</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-primary transition-colors">
              <ShieldCheck className="w-4 h-4" /> Share
            </button>
            <button className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-primary transition-colors">
              <Star className="w-4 h-4" /> Save
            </button>
          </div>
        </div>
        <ImageGallery images={listingData.images} title={title} />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-8">
          <div className="lg:col-span-2 space-y-12">
            <div className="space-y-6">
              <div className="flex items-center gap-8">
                {specs.map((spec, i) => (
                  <div key={i} className="flex items-center gap-2 text-slate-600">
                    <div className="p-2 bg-slate-100 rounded-lg">
                      <spec.icon className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-sm">{spec.label}</span>
                  </div>
                ))}
              </div>
              <Separator />
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-primary">Description</h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {listingData.description}
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-primary">{isCar ? "Specifications" : "Amenities"}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((feature: string, i: number) => (
                  <div key={i} className="flex items-center gap-3 text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-amber-500" />
                    <span className="font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="relative">
            <BookingWidget
              price={price}
              type={type as "car" | "apartment"}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}