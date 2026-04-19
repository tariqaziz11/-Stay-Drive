import React from "react";
import { Grid, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
interface ImageGalleryProps {
  images: string[];
  title: string;
}
export function ImageGallery({ images, title }: ImageGalleryProps) {
  const primaryImage = images[0];
  const sideImages = images.slice(1, 5);
  return (
    <div className="relative group">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 md:h-[500px]">
        {/* Main large image */}
        <div className="md:col-span-2 h-[300px] md:h-full relative overflow-hidden rounded-2xl md:rounded-l-3xl">
          <img
            src={primaryImage}
            alt={`${title} - Primary`}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 cursor-pointer"
          />
        </div>
        {/* Side grid - 2 columns of 2 */}
        <div className="hidden md:grid col-span-2 grid-cols-2 gap-3 h-full">
          {sideImages.map((img, i) => (
            <div 
              key={i} 
              className={cn(
                "relative overflow-hidden cursor-pointer",
                i === 1 && "rounded-tr-3xl",
                i === 3 && "rounded-br-3xl"
              )}
            >
              <img
                src={img}
                alt={`${title} - View ${i + 2}`}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
      <Button 
        variant="outline" 
        className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md border-none shadow-sm hover:bg-white flex items-center gap-2 font-bold px-4 py-2 rounded-xl"
      >
        <Grid className="w-4 h-4" /> Show all photos
      </Button>
    </div>
  );
}
// Helper needed as it was used in ImageGallery
import { cn } from "@/lib/utils";