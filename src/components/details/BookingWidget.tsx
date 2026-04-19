import React, { useState, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Calendar as CalendarIcon, Info, ChevronDown } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useMutation, useConvexAuth } from "convex/react";
import { api } from "@convex/_generated/api";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

interface BookingWidgetProps {
  price: number;
  type: "car" | "apartment";
  listingId: string;
}
export function BookingWidget({ price, type, listingId }: BookingWidgetProps) {
  const [dates, setDates] = useState({ start: new Date(), end: new Date(Date.now() + 86400000 * 3) });
  const days = Math.max(1, Math.ceil((dates.end.getTime() - dates.start.getTime()) / (1000 * 60 * 60 * 24)));
  const serviceFee = Math.floor(price * 0.12);
  const total = (price * days) + serviceFee;
  
  const { isAuthenticated } = useConvexAuth();
  const createBooking = useMutation(api.bookings.createBooking);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleBooking = useCallback(async () => {
    if (!isAuthenticated) {
      toast.error("Please sign in to complete your booking.");
      return;
    }
    setIsSubmitting(true);
    try {
      await createBooking({
        listingId,
        listingType: type,
        startDate: dates.start.getTime(),
        endDate: dates.end.getTime(),
        totalPrice: total,
      });
      toast.success("Reservation confirmed! Check your dashboard.");
      navigate("/dashboard");
    } catch (err) {
      toast.error("Booking failed. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  }, [isAuthenticated, createBooking, dates, listingId, type, total, navigate]);

  return (
    <Card className="sticky top-28 border-none shadow-glass rounded-3xl overflow-hidden">
      <CardContent className="p-8 space-y-6">
        <div className="flex items-baseline justify-between mb-4">
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-primary">${price}</span>
            <span className="text-slate-400 font-medium">{type === "car" ? "/day" : "/night"}</span>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-0 rounded-xl border border-slate-200 overflow-hidden">
          <button className="flex flex-col items-start p-4 border-b border-slate-200 hover:bg-slate-50 transition-colors text-left">
            <Label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">
              {type === "car" ? "Pick-up Date" : "Check-in"}
            </Label>
            <div className="flex items-center gap-2 font-bold text-sm text-primary">
              <CalendarIcon className="w-4 h-4 text-amber-500" />
              {format(dates.start, "MMM dd, yyyy")}
            </div>
          </button>
          <button className="flex flex-col items-start p-4 hover:bg-slate-50 transition-colors text-left">
            <Label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">
              {type === "car" ? "Return Date" : "Check-out"}
            </Label>
            <div className="flex items-center gap-2 font-bold text-sm text-primary">
              <CalendarIcon className="w-4 h-4 text-amber-500" />
              {format(dates.end, "MMM dd, yyyy")}
            </div>
          </button>
        </div>
        <div className="space-y-4">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500 underline decoration-slate-300 underline-offset-4 font-medium">
              ${price} x {days} {type === "car" ? "days" : "nights"}
            </span>
            <span className="text-primary font-bold">${price * days}</span>
          </div>
          <div className="flex justify-between text-sm">
            <div className="flex items-center gap-1 text-slate-500 underline decoration-slate-300 underline-offset-4 font-medium">
              Voya service fee <Info className="w-3.5 h-3.5" />
            </div>
            <span className="text-primary font-bold">${serviceFee}</span>
          </div>
          <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
            <span className="text-lg font-bold text-primary">Total</span>
            <span className="text-lg font-bold text-primary">${total}</span>
          </div>
        </div>
        <Button 
          disabled={isSubmitting}
          onClick={handleBooking}
          className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-7 rounded-2xl text-lg shadow-lg shadow-amber-200 transition-all active:scale-95"
        >
          {isSubmitting ? "Processing..." : "Reserve Now"}
        </Button>
        <p className="text-center text-xs text-slate-400 font-medium">
          You won't be charged yet
        </p>
      </CardContent>
    </Card>
  );
}