import React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ListingCard } from "@/components/ListingCard";
import { Users, Wifi, Home as HomeIcon, MapPin, Filter } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useQuery } from "convex/react";
import { api } from "@convex/_generated/api";
import { Skeleton } from "@/components/ui/skeleton";
const FilterSection = () => (
  <div className="space-y-8">
    <div className="space-y-4">
      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Bedrooms</p>
      <div className="space-y-3">
        {["1 Bedroom", "2 Bedrooms", "3+ Bedrooms"].map((br) => (
          <div key={br} className="flex items-center space-x-3">
            <Checkbox id={br.toLowerCase().replace(/\s/g, '-')} className="rounded-md border-slate-300 data-[state=checked]:bg-amber-500 data-[state=checked]:border-amber-500" />
            <Label htmlFor={br.toLowerCase().replace(/\s/g, '-')} className="text-slate-600 font-bold text-sm cursor-pointer">{br}</Label>
          </div>
        ))}
      </div>
    </div>
    <Separator />
    <div className="space-y-4">
      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Amenities</p>
      <div className="space-y-3">
        {["Private Pool", "Fitness Center", "Fast Wi-Fi", "Full Kitchen"].map((amenity) => (
          <div key={amenity} className="flex items-center space-x-3">
            <Checkbox id={amenity.toLowerCase().replace(/\s/g, '-')} className="rounded-md border-slate-300 data-[state=checked]:bg-amber-500 data-[state=checked]:border-amber-500" />
            <Label htmlFor={amenity.toLowerCase().replace(/\s/g, '-')} className="text-slate-600 font-bold text-sm cursor-pointer">{amenity}</Label>
          </div>
        ))}
      </div>
    </div>
  </div>
);
export function ApartmentsPage() {
  const apartments = useQuery(api.listings.listApartments);
  const formattedStays = apartments?.map(apt => ({
    id: apt._id,
    type: "apartment" as const,
    title: apt.name,
    location: apt.location,
    price: apt.pricePerNight,
    image: apt.images[0],
    rating: apt.rating,
    specs: [
      { label: `${apt.bedrooms} Beds`, icon: Users },
      { label: apt.type, icon: HomeIcon },
      { label: apt.amenities[0] || "Luxury", icon: MapPin }
    ]
  }));
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="flex flex-col md:flex-row gap-12">
        <aside className="hidden md:block w-64 space-y-8 flex-shrink-0">
          <h3 className="text-2xl font-display font-bold text-primary mb-8 tracking-tight">Filters</h3>
          <FilterSection />
        </aside>
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-display font-bold text-primary tracking-tight">Luxury Stays</h1>
              <p className="text-slate-500 font-medium text-sm mt-1">
                {apartments === undefined ? "Discovering properties..." : `${apartments.length} premium properties found`}
              </p>
            </div>
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <div className="hidden sm:flex items-center gap-3 mr-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Map View</span>
                <Switch disabled={apartments === undefined} />
              </div>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="md:hidden flex-1 border-slate-200 font-bold rounded-xl gap-2">
                    <Filter className="w-4 h-4" /> Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                  <SheetHeader className="mb-8">
                    <SheetTitle className="text-2xl font-bold">Filters</SheetTitle>
                  </SheetHeader>
                  <FilterSection />
                </SheetContent>
              </Sheet>
              <div className="flex items-center gap-2 bg-slate-100/50 px-4 py-2 rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Sort:</span>
                <select className="bg-transparent font-bold text-primary text-xs outline-none cursor-pointer">
                  <option>Featured</option>
                  <option>Price: High to Low</option>
                  <option>Price: Low to High</option>
                </select>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {formattedStays === undefined ? (
              [1, 2, 3, 4].map(i => (
                <div key={i} className="space-y-4">
                  <Skeleton className="aspect-[4/3] rounded-2xl w-full" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))
            ) : formattedStays.map((stay) => (
              <ListingCard key={stay.id} {...stay} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}