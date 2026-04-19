import React, { useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Calendar, MapPin, Users, Car, Home as HomeIcon, Zap, Fuel, Gauge, Wifi } from "lucide-react";
import { ListingCard } from "@/components/ListingCard";
import { useQuery, useMutation } from "convex/react";
import { api } from "@convex/_generated/api";
import { Skeleton } from "@/components/ui/skeleton";
export function HomePage() {
  const cars = useQuery(api.listings.listCars) ?? [];
  const apartments = useQuery(api.listings.listApartments) ?? [];
  const seed = useMutation(api.seed.seedData);
  useEffect(() => {
    // Auto-seed if no data exists after a short delay to allow fetch
    const timer = setTimeout(() => {
      if (cars.length === 0 && apartments.length === 0) {
        seed();
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [cars.length, apartments.length, seed]);
  const featuredCars = cars.slice(0, 3).map(car => ({
    id: car._id,
    type: "car" as const,
    title: `${car.brand} ${car.model}`,
    location: car.location,
    price: car.pricePerDay,
    image: car.images[0],
    rating: car.rating,
    specs: [{ label: `${car.seats} Seats`, icon: Users }, { label: car.fuelType, icon: Fuel }, { label: car.transmission, icon: Gauge }]
  }));
  const featuredStays = apartments.slice(0, 3).map(apt => ({
    id: apt._id,
    type: "apartment" as const,
    title: apt.name,
    location: apt.location,
    price: apt.pricePerNight,
    image: apt.images[0],
    rating: apt.rating,
    specs: [{ label: `${apt.bedrooms} Beds`, icon: Users }, { label: "High-Speed", icon: Wifi }, { label: apt.type, icon: HomeIcon }]
  }));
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
            {featuredCars.length > 0 ? (
              featuredCars.map((car) => <ListingCard key={car.id} {...car} />)
            ) : (
              [1, 2, 3].map(i => <div key={i} className="aspect-[4/5] bg-slate-100 animate-pulse rounded-2xl" />)
            )}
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
            {featuredStays.length > 0 ? (
              featuredStays.map((stay) => <ListingCard key={stay.id} {...stay} />)
            ) : (
              [1, 2, 3].map(i => <div key={i} className="aspect-[4/5] bg-slate-100 animate-pulse rounded-2xl" />)
            )}
          </div>
        </section>
      </div>
    </div>
  );
}