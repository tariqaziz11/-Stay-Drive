import React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ListingCard } from "@/components/ListingCard";
import { Users, Fuel, Gauge, Zap, Filter } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
const MOCK_CARS = [
  {
    id: "1",
    type: "car" as const,
    title: "Lamborghini Huracán",
    location: "Miami",
    price: 850,
    image: "https://images.unsplash.com/photo-1544636331-e268592033c2?auto=format&fit=crop&q=80&w=800",
    rating: 4.9,
    specs: [{ label: "2 Seats", icon: Users }, { label: "Petrol", icon: Fuel }, { label: "Sport", icon: Gauge }]
  },
  {
    id: "2",
    type: "car" as const,
    title: "Mercedes G-Class",
    location: "Beverly Hills",
    price: 450,
    image: "https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80&w=800",
    rating: 4.8,
    specs: [{ label: "5 Seats", icon: Users }, { label: "Diesel", icon: Fuel }, { label: "SUV", icon: Gauge }]
  },
  {
    id: "3",
    type: "car" as const,
    title: "Audi e-tron GT",
    location: "London",
    price: 240,
    image: "https://images.unsplash.com/photo-1614200024993-21938b21d5bb?auto=format&fit=crop&q=80&w=800",
    rating: 4.7,
    specs: [{ label: "4 Seats", icon: Users }, { label: "Electric", icon: Zap }, { label: "Luxury", icon: Gauge }]
  },
  {
    id: "4",
    type: "car" as const,
    title: "Bentley Continental GT",
    location: "Dubai",
    price: 620,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800",
    rating: 5.0,
    specs: [{ label: "4 Seats", icon: Users }, { label: "Petrol", icon: Fuel }, { label: "Coupe", icon: Gauge }]
  }
];
const FilterSection = () => (
  <div className="space-y-8">
    <div className="space-y-4">
      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Vehicle Type</p>
      <div className="space-y-3">
        {["SUV", "Sports Car", "Sedan", "Convertible"].map((type) => (
          <div key={type} className="flex items-center space-x-3">
            <Checkbox id={type.toLowerCase().replace(/\s/g, '-')} className="rounded-md border-slate-300 data-[state=checked]:bg-amber-500 data-[state=checked]:border-amber-500" />
            <Label htmlFor={type.toLowerCase().replace(/\s/g, '-')} className="text-slate-600 font-bold text-sm cursor-pointer">{type}</Label>
          </div>
        ))}
      </div>
    </div>
    <Separator />
    <div className="space-y-4">
      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Engine Type</p>
      <div className="space-y-3">
        {["Electric", "Hybrid", "Petrol"].map((engine) => (
          <div key={engine} className="flex items-center space-x-3">
            <Checkbox id={engine.toLowerCase()} className="rounded-md border-slate-300 data-[state=checked]:bg-amber-500 data-[state=checked]:border-amber-500" />
            <Label htmlFor={engine.toLowerCase()} className="text-slate-600 font-bold text-sm cursor-pointer">{engine}</Label>
          </div>
        ))}
      </div>
    </div>
  </div>
);
export function CarsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden md:block w-64 space-y-8 flex-shrink-0">
          <h3 className="text-2xl font-display font-bold text-primary mb-8 tracking-tight">Filters</h3>
          <FilterSection />
        </aside>
        {/* Main Grid */}
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-display font-bold text-primary tracking-tight">Luxury Fleet</h1>
              <p className="text-slate-500 font-medium text-sm mt-1">{MOCK_CARS.length} elite vehicles ready for delivery</p>
            </div>
            <div className="flex items-center gap-4 w-full sm:w-auto">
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
                  <option>Newest First</option>
                  <option>Price: High to Low</option>
                  <option>Price: Low to High</option>
                </select>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {MOCK_CARS.map((car) => (
              <ListingCard key={car.id} {...car} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}