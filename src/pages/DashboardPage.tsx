import React from "react";
import { Authenticated, useQuery, useMutation } from "convex/react";
import { api } from "@convex/_generated/api";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, XCircle, Clock, Map as MapIcon } from "lucide-react";
import { format } from "date-fns";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
export function DashboardPage() {
  const bookings = useQuery(api.bookings.listUserBookings, {});
  const cancelBooking = useMutation(api.bookings.cancelBooking);
  const upcoming = bookings?.filter(b => b.status === "confirmed" && b.startDate > Date.now()) || [];
  const history = bookings?.filter(b => b.status === "cancelled" || b.startDate <= Date.now()) || [];
  const handleCancel = async (id: any) => {
    try {
      await cancelBooking({ bookingId: id });
      toast.success("Booking cancelled successfully.");
    } catch (err) {
      toast.error("Failed to cancel booking.");
    }
  };
  const BookingCard = ({ booking }: { booking: any }) => {
    const isPast = booking.startDate <= Date.now();
    const isCancelled = booking.status === "cancelled";
    return (
      <Card className="overflow-hidden border-none shadow-soft hover:shadow-hover transition-all duration-300 rounded-3xl mb-8 group">
        <CardContent className="p-0 flex flex-col md:flex-row">
          <div className="w-full md:w-80 h-56 md:h-auto overflow-hidden relative">
            <img
              src={booking.listingDetails?.images?.[0] || "https://images.unsplash.com/photo-1449156001446-d4099ce11963"}
              alt="Listing"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            {isCancelled && (
              <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center">
                <span className="text-white font-bold uppercase tracking-[0.2em] text-sm border-2 border-white/50 px-4 py-1">Cancelled</span>
              </div>
            )}
          </div>
          <div className="flex-1 p-8 flex flex-col justify-between bg-white">
            <div>
              <div className="flex justify-between items-start mb-4">
                <Badge 
                  className={cn(
                    "capitalize font-bold text-[10px] tracking-widest px-3 py-1 border-none",
                    booking.status === 'confirmed' 
                      ? "bg-emerald-100 text-emerald-700" 
                      : "bg-slate-100 text-slate-500"
                  )}
                >
                  {booking.status}
                </Badge>
                <div className="text-right">
                  <span className="text-2xl font-bold text-primary">${booking.totalPrice}</span>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Total Paid</p>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-amber-600 transition-colors">
                {booking.listingType === "car"
                  ? `${booking.listingDetails?.brand} ${booking.listingDetails?.model}`
                  : booking.listingDetails?.name}
              </h3>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2 text-slate-500">
                  <Calendar className="w-4 h-4 text-amber-500" />
                  <span className="text-sm font-semibold whitespace-nowrap">
                    {format(booking.startDate, "MMM dd")} - {format(booking.endDate, "MMM dd, yyyy")}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-500 capitalize">
                  <MapPin className="w-4 h-4 text-amber-500" />
                  <span className="text-sm font-semibold truncate">
                    {booking.listingDetails?.location || "Global Destination"}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 pt-6 border-t border-slate-50">
              <Button variant="outline" className="rounded-2xl font-bold border-slate-200 px-6" asChild>
                <Link to={`/listing/${booking.listingType}/${booking.listingId}`}>View Listing</Link>
              </Button>
              {booking.status === "confirmed" && booking.startDate > Date.now() && (
                <Button
                  variant="ghost"
                  className="text-destructive hover:text-destructive hover:bg-destructive/10 rounded-2xl font-bold gap-2 px-6"
                  onClick={() => handleCancel(booking._id)}
                >
                  <XCircle className="w-4 h-4" /> Cancel Booking
                </Button>
              )}
              {isPast && !isCancelled && (
                <Button variant="ghost" className="text-amber-600 font-bold ml-auto flex gap-2">
                  Leave a Review
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-10 lg:py-12">
        <Authenticated>
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-5xl font-display font-bold text-primary tracking-tight">Personal <span className="text-amber-500">Voyas</span></h1>
              <p className="text-slate-500 mt-3 text-lg font-medium italic">Your collection of elite transportation and high-end stays.</p>
            </div>
            <div className="flex gap-4">
               <div className="bg-slate-100/50 p-4 rounded-3xl border border-slate-200 flex items-center gap-3">
                  <Clock className="w-5 h-5 text-amber-500" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Status</p>
                    <p className="text-sm font-bold text-primary">Voya Platinum</p>
                  </div>
               </div>
               <div className="bg-slate-100/50 p-4 rounded-3xl border border-slate-200 flex items-center gap-3">
                  <MapIcon className="w-5 h-5 text-amber-500" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Exp</p>
                    <p className="text-sm font-bold text-primary">Global Access</p>
                  </div>
               </div>
            </div>
          </div>
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="bg-slate-100/80 p-1.5 rounded-3xl mb-12 flex w-fit">
              <TabsTrigger value="upcoming" className="rounded-2xl px-10 py-3 font-bold text-base data-[state=active]:bg-white data-[state=active]:shadow-md transition-all">
                Upcoming ({upcoming.length})
              </TabsTrigger>
              <TabsTrigger value="history" className="rounded-2xl px-10 py-3 font-bold text-base data-[state=active]:bg-white data-[state=active]:shadow-md transition-all">
                Archive ({history.length})
              </TabsTrigger>
            </TabsList>
            <TabsContent value="upcoming" className="outline-none">
              {upcoming.length > 0 ? (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                  {upcoming.map(b => <BookingCard key={b._id} booking={b} />)}
                </div>
              ) : (
                <div className="text-center py-32 bg-slate-50/50 rounded-[3rem] border-2 border-dashed border-slate-200">
                  <div className="max-w-md mx-auto">
                    <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <MapPin className="w-10 h-10 text-slate-300" />
                    </div>
                    <h3 className="text-2xl font-bold text-primary mb-3">Your itinerary is empty</h3>
                    <p className="text-slate-500 mb-8 text-lg font-medium leading-relaxed">
                      Every great journey begins with a single search. Start exploring our elite fleet and premium stays.
                    </p>
                    <Button asChild className="bg-amber-500 hover:bg-amber-600 text-white rounded-2xl px-10 py-7 text-lg font-bold shadow-lg shadow-amber-200 transition-all hover:scale-105 active:scale-95">
                      <Link to="/">Discover Destinations</Link>
                    </Button>
                  </div>
                </div>
              )}
            </TabsContent>
            <TabsContent value="history" className="outline-none">
              {history.length > 0 ? (
                <div className="animate-in fade-in duration-700">
                  {history.map(b => <BookingCard key={b._id} booking={b} />)}
                </div>
              ) : (
                <div className="text-center py-24 text-slate-400 bg-slate-50/30 rounded-[3rem] border border-slate-100">
                  <p className="text-xl font-medium">Your historical records will be meticulously archived here.</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </Authenticated>
      </div>
    </div>
  );
}