import React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ListingCard } from "@/components/ListingCard";
import { Users, Fuel, Gauge, Zap } from "lucide-react";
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
  // Additional cars for grid diversity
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
export function CarsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 space-y-8">
          <div>
            <h3 className="text-xl font-bold mb-6">Filters</h3>
            <div className="space-y-4">
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">Vehicle Type</p>
                <div className="flex items-center space-x-3">
                  <Checkbox id="suv" />
                  <Label htmlFor="suv" className="text-slate-600 font-medium">SUV</Label>
                </div>
                <div className="flex items-center space-x-3">
                  <Checkbox id="sport" />
                  <Label htmlFor="sport" className="text-slate-600 font-medium">Sports Car</Label>
                </div>
                <div className="flex items-center space-x-3">
                  <Checkbox id="sedan" />
                  <Label htmlFor="sedan" className="text-slate-600 font-medium">Sedan</Label>
                </div>
                <div className="flex items-center space-x-3">
                  <Checkbox id="convertible" />
                  <Label htmlFor="convertible" className="text-slate-600 font-medium">Convertible</Label>
                </div>
              </div>
              <Separator className="my-6" />
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">Engine Type</p>
                <div className="flex items-center space-x-3">
                  <Checkbox id="electric" />
                  <Label htmlFor="electric" className="text-slate-600 font-medium">Electric</Label>
                </div>
                <div className="flex items-center space-x-3">
                  <Checkbox id="hybrid" />
                  <Label htmlFor="hybrid" className="text-slate-600 font-medium">Hybrid</Label>
                </div>
                <div className="flex items-center space-x-3">
                  <Checkbox id="petrol" />
                  <Label htmlFor="petrol" className="text-slate-600 font-medium">Petrol</Label>
                </div>
              </div>
            </div>
          </div>
        </aside>
        {/* Main Grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-8">
            <p className="text-slate-500 font-medium">{MOCK_CARS.length} luxury vehicles available</p>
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
            {MOCK_CARS.map((car) => (
              <ListingCard key={car.id} {...car} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}