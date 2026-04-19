import React from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, MapPin, Users, Fuel, Gauge, Wifi, ShieldCheck, CheckCircle2, Home as HomeIcon, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ImageGallery } from "@/components/details/ImageGallery";
import { BookingWidget } from "@/components/details/BookingWidget";
export default function ListingDetailsPage() {
  const { type, id } = useParams<{ type: "car" | "apartment"; id: string }>();
  // Mock data fetching based on ID
  const listing = {
    title: type === "car" ? "Porsche 911 Carrera S" : "Skyline Glass Penthouse",
    location: type === "car" ? "Los Angeles, CA" : "Manhattan, New York",
    rating: 4.9,
    reviews: 124,
    price: type === "car" ? 350 : 850,
    description: "Experience unparalleled luxury and performance. This curated selection offers the perfect blend of style, comfort, and sophistication for your premium journey. Every detail has been meticulously maintained to ensure your absolute satisfaction.",
    features: type === "car" 
      ? ["Premium Leather Interior", "Bose Surround Sound", "Sport Chrono Package", "Dynamic Light System", "ParkAssist with Surround View"]
      : ["Panoramic City Views", "Chef's Grade Kitchen", "Floor-to-Ceiling Windows", "24/7 Concierge Service", "Private Elevator Access"],
    specs: type === "car" 
      ? [{ label: "2 Seats", icon: Users }, { label: "Petrol", icon: Fuel }, { label: "Auto", icon: Gauge }]
      : [{ label: "3 Beds", icon: Users }, { label: "High-Speed", icon: Wifi }, { label: "Gym", icon: HomeIcon }],
    images: type === "car"
      ? [
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200",
          "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=800",
          "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800",
          "https://images.unsplash.com/photo-1611859328053-3cbc9f9399f4?auto=format&fit=crop&q=80&w=800",
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800",
        ]
      : [
          "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1200",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800",
          "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=800",
          "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80&w=800",
          "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800",
        ]
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-8"
      >
        {/* Header Information */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Badge variant="secondary" className="bg-amber-100 text-amber-700 hover:bg-amber-100 border-none font-bold uppercase tracking-wider text-[10px]">
                Premium Choice
              </Badge>
              <div className="flex items-center gap-1 text-sm font-bold text-primary">
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                {listing.rating} <span className="text-slate-400 font-medium">({listing.reviews} reviews)</span>
              </div>
            </div>
            <h1 className="text-3xl md:text-5xl font-display font-bold text-primary tracking-tight">{listing.title}</h1>
            <div className="flex items-center gap-1 text-slate-500 mt-2">
              <MapPin className="w-4 h-4" />
              <span className="text-sm font-medium">{listing.location}</span>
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
        <ImageGallery images={listing.images} title={listing.title} />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <div className="space-y-6">
              <div className="flex items-center gap-8">
                {listing.specs.map((spec, i) => (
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
                <h3 className="text-2xl font-bold text-primary">About this {type}</h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {listing.description}
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-primary">Key Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {listing.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-amber-500" />
                    <span className="font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Sidebar Widget */}
          <div className="relative">
            <BookingWidget 
              price={listing.price} 
              type={type ?? "car"} 
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}