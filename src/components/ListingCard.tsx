import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
interface ListingCardProps {
  id: string;
  type: "car" | "apartment";
  title: string;
  location: string;
  price: number;
  image: string;
  rating: number;
  specs: {
    label: string;
    icon: React.ElementType;
  }[];
}
export function ListingCard({ id, type, title, location, price, image, rating, specs }: ListingCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group"
    >
      <Link to={`/listing/${type}/${id}`}>
        <Card className="overflow-hidden border-none shadow-soft hover:shadow-hover transition-shadow duration-300 rounded-2xl h-full">
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute top-4 left-4">
              <Badge className="bg-white/90 backdrop-blur-sm text-primary hover:bg-white/100 border-none px-3 py-1 font-semibold uppercase text-[10px] tracking-wider">
                {type === "car" ? "Vehicle" : "Residence"}
              </Badge>
            </div>
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1 shadow-sm">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span className="text-xs font-bold text-primary">{rating}</span>
            </div>
          </div>
          <CardContent className="p-6">
            <div className="flex items-center gap-1 text-slate-400 mb-2">
              <MapPin className="w-3.5 h-3.5" />
              <span className="text-[10px] font-bold uppercase tracking-wider">{location}</span>
            </div>
            <h3 className="text-lg font-bold text-primary mb-4 truncate group-hover:text-amber-600 transition-colors">{title}</h3>
            <div className="flex items-center gap-4 mb-6">
              {specs.slice(0, 3).map((spec, i) => (
                <div key={i} className="flex items-center gap-1.5 text-slate-500">
                  <spec.icon className="w-4 h-4" />
                  <span className="text-xs font-bold">{spec.label}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <div>
                <span className="text-2xl font-bold text-primary">${price}</span>
                <span className="text-slate-400 text-xs font-bold ml-1 uppercase tracking-tighter">{type === "car" ? "/day" : "/night"}</span>
              </div>
              <span className="text-amber-600 font-bold text-xs uppercase tracking-widest hover:underline decoration-2 underline-offset-4 transition-all">
                Book Now
              </span>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}