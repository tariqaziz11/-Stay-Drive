import React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ListingCard } from "@/components/ListingCard";
import { Users, Wifi, Home as HomeIcon, MapPin } from "lucide-react";
const MOCK_STAYS = [
  {
    id: "1",
    type: "apartment" as const,
    title: "The Glass House Estate",
    location: "Malibu",
    price: 1200,
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800",
    rating: 5.0,
    specs: [{ label: "5 Beds", icon: Users }, { label: "Pool", icon: HomeIcon }, { label: "Ocean", icon: MapPin }]
  },
  {
    id: "2",
    type: "apartment" as const,
    title: "Industrial Loft Sanctuary",
    location: "Berlin",
    price: 210,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800",
    rating: 4.8,
    specs: [{ label: "2 Beds", icon: Users }, { label: "Gigabit", icon: Wifi }, { label: "Loft", icon: HomeIcon }]
  },
  {
    id: "3",
    type: "apartment" as const,
    title: "Alpine Luxury Chalet",
    location: "Zermatt",
    price: 550,
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800",
    rating: 4.9,
    specs: [{ label: "4 Beds", icon: Users }, { label: "Sauna", icon: HomeIcon }, { label: "Ski-in", icon: MapPin }]
  },
  {
    id: "4",
    type: "apartment" as const,
    title: "Lakeside Modern Manor",
    location: "Lake Como",
    price: 980,
    image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=800",
    rating: 5.0,
    specs: [{ label: "6 Beds", icon: Users }, { label: "Dock", icon: MapPin }, { label: "Chef", icon: Users }]
  }
];
export function ApartmentsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 space-y-8">
          <div>
            <h3 className="text-xl font-bold mb-6">Filters</h3>
            <div className="space-y-4">
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">Bedrooms</p>
                <div className="flex items-center space-x-3">
                  <Checkbox id="1br" />
                  <Label htmlFor="1br" className="text-slate-600 font-medium">1 Bedroom</Label>
                </div>
                <div className="flex items-center space-x-3">
                  <Checkbox id="2br" />
                  <Label htmlFor="2br" className="text-slate-600 font-medium">2 Bedrooms</Label>
                </div>
                <div className="flex items-center space-x-3">
                  <Checkbox id="3br" />
                  <Label htmlFor="3br" className="text-slate-600 font-medium">3+ Bedrooms</Label>
                </div>
              </div>
              <Separator className="my-6" />
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">Amenities</p>
                <div className="flex items-center space-x-3">
                  <Checkbox id="pool" />
                  <Label htmlFor="pool" className="text-slate-600 font-medium">Private Pool</Label>
                </div>
                <div className="flex items-center space-x-3">
                  <Checkbox id="gym" />
                  <Label htmlFor="gym" className="text-slate-600 font-medium">Fitness Center</Label>
                </div>
                <div className="flex items-center space-x-3">
                  <Checkbox id="wifi" />
                  <Label htmlFor="wifi" className="text-slate-600 font-medium">Fast Wi-Fi</Label>
                </div>
                <div className="flex items-center space-x-3">
                  <Checkbox id="kitchen" />
                  <Label htmlFor="kitchen" className="text-slate-600 font-medium">Full Kitchen</Label>
                </div>
              </div>
            </div>
          </div>
        </aside>
        {/* Main Grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-8">
            <p className="text-slate-500 font-medium">{MOCK_STAYS.length} premium stays available</p>
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-400">Sort by:</span>
              <select className="bg-transparent font-bold text-primary text-sm outline-none">
                <option>Newest First</option>
                <option>Price: High to Low</option>
                <option>Price: Low to High</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {MOCK_STAYS.map((stay) => (
              <ListingCard key={stay.id} {...stay} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}