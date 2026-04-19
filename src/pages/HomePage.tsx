import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Calendar, MapPin, Users, Car, Home as HomeIcon, Zap, Fuel, Gauge, Wifi } from "lucide-react";
import { ListingCard } from "@/components/ListingCard";
const FEATURED_CARS = [
  {
    id: "1",
    type: "car" as const,
    title: "Porsche 911 Carrera S",
    location: "Los Angeles",
    price: 350,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800",
    rating: 4.9,
    specs: [{ label: "2 Seats", icon: Users }, { label: "Petrol", icon: Fuel }, { label: "Auto", icon: Gauge }]
  },
  {
    id: "2",
    type: "car" as const,
    title: "Tesla Model S Plaid",
    location: "San Francisco",
    price: 280,
    image: "https://images.unsplash.com/photo-1617788138017-80ad42243c59?auto=format&fit=crop&q=80&w=800",
    rating: 4.8,
    specs: [{ label: "5 Seats", icon: Users }, { label: "Electric", icon: Zap }, { label: "Autopilot", icon: Gauge }]
  },
  {
    id: "3",
    type: "car" as const,
    title: "Range Rover Sport",
    location: "Miami",
    price: 220,
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800",
    rating: 4.7,
    specs: [{ label: "5 Seats", icon: Users }, { label: "Hybrid", icon: Fuel }, { label: "All-Terrain", icon: Gauge }]
  }
];
const FEATURED_STAYS = [
  {
    id: "4",
    type: "apartment" as const,
    title: "Skyline Glass Penthouse",
    location: "New York",
    price: 850,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800",
    rating: 5.0,
    specs: [{ label: "3 Beds", icon: Users }, { label: "High-Speed", icon: Wifi }, { label: "Gym", icon: Users }]
  },
  {
    id: "5",
    type: "apartment" as const,
    title: "Minimalist Villa Oasis",
    location: "Ibiza",
    price: 600,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
    rating: 4.9,
    specs: [{ label: "4 Beds", icon: Users }, { label: "Pool", icon: HomeIcon }, { label: "Beach", icon: MapPin }]
  },
  {
    id: "6",
    type: "apartment" as const,
    title: "Chic Parisian Studio",
    location: "Paris",
    price: 320,
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=800",
    rating: 4.8,
    specs: [{ label: "1 Bed", icon: Users }, { label: "Central", icon: MapPin }, { label: "Balcony", icon: HomeIcon }]
  }
];
export function HomePage() {
  return (
    <div className="pb-24">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1511119253450-4824f114f09d?auto=format&fit=crop&q=80&w=2000"
            className="w-full h-full object-cover scale-105"
            alt="Hero background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/40 to-slate-50/50" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 drop-shadow-2xl">
            Elevate Your <span className="text-amber-500">Journey</span>
          </h1>
          <p className="text-xl text-slate-100 mb-12 max-w-2xl mx-auto font-medium">
            Discover a curated collection of ultra-premium rentals designed for the discerning traveler.
          </p>
          <div className="bg-white p-2 rounded-3xl shadow-glass max-w-4xl mx-auto">
            <Tabs defaultValue="cars" className="w-full">
              <TabsList className="bg-slate-100/50 p-1 rounded-2xl mb-2">
                <TabsTrigger value="cars" className="rounded-xl px-8 py-2.5 flex items-center gap-2 data-[state=active]:bg-white">
                  <Car className="w-4 h-4" /> Cars
                </TabsTrigger>
                <TabsTrigger value="apartments" className="rounded-xl px-8 py-2.5 flex items-center gap-2 data-[state=active]:bg-white">
                  <HomeIcon className="w-4 h-4" /> Apartments
                </TabsTrigger>
              </TabsList>
              <TabsContent value="cars" className="p-4 pt-2">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <Input placeholder="Location" className="pl-10 h-12 bg-slate-50 border-none rounded-xl" />
                  </div>
                  <div className="relative col-span-2">
                    <Calendar className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <Input placeholder="Pick-up & Return dates" className="pl-10 h-12 bg-slate-50 border-none rounded-xl" />
                  </div>
                  <Button className="h-12 bg-amber-500 hover:bg-amber-600 text-white rounded-xl gap-2 text-base font-bold">
                    <Search className="w-4 h-4" /> Search Cars
                  </Button>
                </div>
              </TabsContent>
              <TabsContent value="apartments" className="p-4 pt-2">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <Input placeholder="Destination" className="pl-10 h-12 bg-slate-50 border-none rounded-xl" />
                  </div>
                  <div className="relative col-span-2">
                    <Calendar className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <Input placeholder="Check-in & Check-out" className="pl-10 h-12 bg-slate-50 border-none rounded-xl" />
                  </div>
                  <Button className="h-12 bg-amber-500 hover:bg-amber-600 text-white rounded-xl gap-2 text-base font-bold">
                    <Search className="w-4 h-4" /> Find Stays
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 space-y-24">
        {/* Featured Cars */}
        <section>
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-amber-500 font-bold tracking-widest text-sm uppercase">Curated Selection</span>
              <h2 className="text-4xl font-bold text-primary mt-2">Elite Vehicle Fleet</h2>
            </div>
            <Button variant="ghost" className="text-primary font-bold hover:bg-transparent hover:text-amber-600 p-0 h-auto">View All Cars →</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURED_CARS.map((car) => (
              <ListingCard key={car.id} {...car} />
            ))}
          </div>
        </section>
        {/* Featured Apartments */}
        <section>
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-amber-500 font-bold tracking-widest text-sm uppercase">Exceptional Living</span>
              <h2 className="text-4xl font-bold text-primary mt-2">Premium Residences</h2>
            </div>
            <Button variant="ghost" className="text-primary font-bold hover:bg-transparent hover:text-amber-600 p-0 h-auto">Explore Stays →</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURED_STAYS.map((stay) => (
              <ListingCard key={stay.id} {...stay} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}