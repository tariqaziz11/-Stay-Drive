import React, { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Calendar as CalendarIcon, MapPin, Users, Car, Home as HomeIcon, Fuel, Gauge, Wifi } from "lucide-react";
import { ListingCard } from "@/components/ListingCard";
import { useQuery, useMutation } from "convex/react";
import { api } from "@convex/_generated/api";
import { Skeleton } from "@/components/ui/skeleton";
import { motion, AnimatePresence } from "framer-motion";
export function HomePage() {
  const cars = useQuery(api.listings.listCars, {}) ?? [];
  const apartments = useQuery(api.listings.listApartments, {}) ?? [];
  const seed = useMutation(api.seed.seedData);
  const [activeTab, setActiveTab] = useState("cars");
  useEffect(() => {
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
      <section className="relative h-[85vh] min-h-[650px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1511119253450-4824f114f09d?auto=format&fit=crop&q=80&w=2000"
            className="w-full h-full object-cover"
            alt="Hero background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/30 to-slate-50/50" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-8xl font-display font-bold text-white mb-6 drop-shadow-2xl tracking-tighter">
              Elite <span className="text-amber-500">Rentals</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-100 mb-12 max-w-2xl mx-auto font-medium drop-shadow-md">
              The world's most exclusive vehicle fleet and premium residences at your fingertips.
            </p>
            <div className="bg-white/95 backdrop-blur-xl p-3 rounded-3xl shadow-2xl max-w-4xl mx-auto border border-white/20">
              <Tabs defaultValue="cars" onValueChange={setActiveTab} className="w-full">
                <TabsList className="bg-slate-100/80 p-1 rounded-2xl mb-2 flex w-fit mx-auto">
                  <TabsTrigger value="cars" className="rounded-xl px-10 py-3 flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
                    <Car className="w-4 h-4" /> Cars
                  </TabsTrigger>
                  <TabsTrigger value="apartments" className="rounded-xl px-10 py-3 flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
                    <HomeIcon className="w-4 h-4" /> Apartments
                  </TabsTrigger>
                </TabsList>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <TabsContent value="cars" className="p-4 pt-2 mt-0 outline-none">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="relative group">
                          <MapPin className="absolute left-4 top-3.5 w-4 h-4 text-slate-400 group-focus-within:text-amber-500 transition-colors" />
                          <Input placeholder="Pick-up Location" className="pl-11 h-14 bg-slate-50 border-none rounded-2xl focus-visible:ring-1 focus-visible:ring-amber-500" />
                        </div>
                        <div className="relative col-span-2 group">
                          <CalendarIcon className="absolute left-4 top-3.5 w-4 h-4 text-slate-400 group-focus-within:text-amber-500 transition-colors" />
                          <Input placeholder="Selection Dates" className="pl-11 h-14 bg-slate-50 border-none rounded-2xl focus-visible:ring-1 focus-visible:ring-amber-500" />
                        </div>
                        <Button className="h-14 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl gap-3 text-lg font-bold shadow-lg shadow-amber-200 transition-all hover:scale-[1.02] active:scale-95">
                          <Search className="w-5 h-5" /> Search Fleet
                        </Button>
                      </div>
                    </TabsContent>
                    <TabsContent value="apartments" className="p-4 pt-2 mt-0 outline-none">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="relative group">
                          <MapPin className="absolute left-4 top-3.5 w-4 h-4 text-slate-400 group-focus-within:text-amber-500 transition-colors" />
                          <Input placeholder="Destination" className="pl-11 h-14 bg-slate-50 border-none rounded-2xl focus-visible:ring-1 focus-visible:ring-amber-500" />
                        </div>
                        <div className="relative col-span-2 group">
                          <CalendarIcon className="absolute left-4 top-3.5 w-4 h-4 text-slate-400 group-focus-within:text-amber-500 transition-colors" />
                          <Input placeholder="Check-in & Check-out" className="pl-11 h-14 bg-slate-50 border-none rounded-2xl focus-visible:ring-1 focus-visible:ring-amber-500" />
                        </div>
                        <Button className="h-14 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl gap-3 text-lg font-bold shadow-lg shadow-amber-200 transition-all hover:scale-[1.02] active:scale-95">
                          <Search className="w-5 h-5" /> Find Stays
                        </Button>
                      </div>
                    </TabsContent>
                  </motion.div>
                </AnimatePresence>
              </Tabs>
            </div>
          </motion.div>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 space-y-32">
        {/* Featured Cars */}
        <section>
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-amber-500 font-bold tracking-widest text-xs uppercase">Curated Selection</span>
              <h2 className="text-4xl md:text-5xl font-bold text-primary mt-2 tracking-tight">Elite Vehicle Fleet</h2>
            </div>
            <Button variant="link" className="text-primary font-bold hover:text-amber-600 p-0 h-auto text-lg no-underline hover:underline underline-offset-8">
              View Full Fleet →
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredCars.length > 0 ? (
              featuredCars.map((car) => <ListingCard key={car.id} {...car} />)
            ) : (
              [1, 2, 3].map(i => <div key={i} className="aspect-[4/5] bg-slate-100 animate-pulse rounded-3xl" />)
            )}
          </div>
        </section>
        {/* Featured Apartments */}
        <section>
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-amber-500 font-bold tracking-widest text-xs uppercase">Exceptional Living</span>
              <h2 className="text-4xl md:text-5xl font-bold text-primary mt-2 tracking-tight">Premium Residences</h2>
            </div>
            <Button variant="link" className="text-primary font-bold hover:text-amber-600 p-0 h-auto text-lg no-underline hover:underline underline-offset-8">
              Explore All Stays →
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredStays.length > 0 ? (
              featuredStays.map((stay) => <ListingCard key={stay.id} {...stay} />)
            ) : (
              [1, 2, 3].map(i => <div key={i} className="aspect-[4/5] bg-slate-100 animate-pulse rounded-3xl" />)
            )}
          </div>
        </section>
      </div>
    </div>
  );
}