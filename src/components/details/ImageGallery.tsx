import React, { useState } from "react";
import { Grid, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
interface ImageGalleryProps {
  images: string[];
  title: string;
}
export function ImageGallery({ images, title }: ImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const primaryImage = images[0];
  const sideImages = images.slice(1, 5);
  return (
    <div className="relative group">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 md:h-[500px]">
        {/* Main large image */}
        <Dialog>
          <DialogTrigger asChild>
            <div className="md:col-span-2 h-[350px] md:h-full relative overflow-hidden rounded-2xl md:rounded-l-3xl cursor-pointer group/main">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.7 }}
                src={primaryImage}
                alt={`${title} - Primary`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/10 group-hover/main:bg-black/0 transition-colors" />
            </div>
          </DialogTrigger>
          <DialogContent className="max-w-[95vw] h-[90vh] p-0 border-none bg-transparent shadow-none flex items-center justify-center">
            <FullGallery images={images} title={title} initialIndex={0} />
          </DialogContent>
        </Dialog>
        {/* Side grid - 2 columns of 2 */}
        <div className="hidden md:grid col-span-2 grid-cols-2 gap-3 h-full">
          {sideImages.map((img, i) => (
            <Dialog key={i}>
              <DialogTrigger asChild>
                <div
                  className={cn(
                    "relative overflow-hidden cursor-pointer group/side",
                    i === 1 && "rounded-tr-3xl",
                    i === 3 && "rounded-br-3xl"
                  )}
                >
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    src={img}
                    alt={`${title} - View ${i + 2}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover/side:bg-black/0 transition-colors" />
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-[95vw] h-[90vh] p-0 border-none bg-transparent shadow-none">
                <FullGallery images={images} title={title} initialIndex={i + 1} />
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
      <Dialog>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md border-none shadow-md hover:bg-white flex items-center gap-2 font-bold px-5 py-2.5 rounded-xl transition-all hover:scale-105 active:scale-95"
          >
            <Grid className="w-4 h-4" /> Show all photos
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-7xl h-[90vh] p-0 overflow-y-auto bg-white rounded-3xl">
          <div className="p-8">
            <h2 className="text-3xl font-bold mb-8 text-primary">All Photos - {title}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {images.map((img, idx) => (
                <div key={idx} className="aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer hover:opacity-90 transition-opacity">
                  <img src={img} className="w-full h-full object-cover" alt={`${title} ${idx}`} />
                </div>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
function FullGallery({ images, title, initialIndex }: { images: string[]; title: string; initialIndex: number }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const next = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center p-4">
      <div className="absolute top-4 left-4 text-white font-bold text-lg drop-shadow-md">
        {currentIndex + 1} / {images.length} — {title}
      </div>
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          src={images[currentIndex]}
          className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl"
          alt={title}
        />
      </AnimatePresence>
      <div className="absolute inset-y-0 left-4 flex items-center">
        <Button size="icon" variant="ghost" className="rounded-full bg-white/10 hover:bg-white/20 text-white h-12 w-12" onClick={prev}>
          <ChevronLeft className="h-8 w-8" />
        </Button>
      </div>
      <div className="absolute inset-y-0 right-4 flex items-center">
        <Button size="icon" variant="ghost" className="rounded-full bg-white/10 hover:bg-white/20 text-white h-12 w-12" onClick={next}>
          <ChevronRight className="h-8 w-8" />
        </Button>
      </div>
      <div className="mt-8 flex gap-3 overflow-x-auto pb-4 max-w-full px-4 scrollbar-hide">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={cn(
              "shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-all",
              currentIndex === idx ? "border-amber-500 scale-110 opacity-100" : "border-transparent opacity-50"
            )}
          >
            <img src={img} className="w-full h-full object-cover" alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}