import React from "react";
import { Authenticated, useQuery, useMutation } from "convex/react";
import { api } from "@convex/_generated/api";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, CreditCard, ChevronRight, XCircle } from "lucide-react";
import { format } from "date-fns";
import { Link } from "react-router-dom";
import { toast } from "sonner";
export function DashboardPage() {
  const bookings = useQuery(api.bookings.listUserBookings);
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
  const BookingCard = ({ booking }: { booking: any }) => (
    <Card className="overflow-hidden border-none shadow-soft hover:shadow-md transition-all rounded-2xl mb-6">
      <CardContent className="p-0 flex flex-col md:flex-row">
        <div className="w-full md:w-64 h-48 md:h-auto overflow-hidden">
          <img 
            src={booking.listingDetails?.images?.[0] || "https://images.unsplash.com/photo-1449156001446-d4099ce11963"} 
            alt="Listing" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-2">
              <Badge variant="outline" className={cn("capitalize font-bold text-[10px]", 
                booking.status === 'confirmed' ? "text-green-600 border-green-200 bg-green-50" : "text-slate-400 border-slate-200 bg-slate-50")}>
                {booking.status}
              </Badge>
              <span className="text-xl font-bold text-primary">${booking.totalPrice}</span>
            </div>
            <h3 className="text-xl font-bold text-primary mb-2">
              {booking.listingType === "car" 
                ? `${booking.listingDetails?.brand} ${booking.listingDetails?.model}` 
                : booking.listingDetails?.name}
            </h3>
            <div className="flex items-center gap-4 text-slate-500 text-sm mb-4">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {format(booking.startDate, "MMM dd")} - {format(booking.endDate, "MMM dd, yyyy")}
              </div>
              <div className="flex items-center gap-1 capitalize">
                <MapPin className="w-4 h-4" />
                {booking.listingDetails?.location || "Global"}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="rounded-xl font-bold" asChild>
              <Link to={`/listing/${booking.listingType}/${booking.listingId}`}>View Details</Link>
            </Button>
            {booking.status === "confirmed" && booking.startDate > Date.now() && (
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-destructive hover:text-destructive hover:bg-destructive/10 rounded-xl font-bold gap-2"
                onClick={() => handleCancel(booking._id)}
              >
                <XCircle className="w-4 h-4" /> Cancel
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-10 lg:py-12">
        <Authenticated>
          <div className="mb-12">
            <h1 className="text-4xl font-display font-bold text-primary">Your Journeys</h1>
            <p className="text-slate-500 mt-2">Manage your luxury stays and elite rentals.</p>
          </div>
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="bg-slate-100/50 p-1 rounded-2xl mb-8">
              <TabsTrigger value="upcoming" className="rounded-xl px-8 py-2.5 font-bold data-[state=active]:bg-white">
                Upcoming Trips ({upcoming.length})
              </TabsTrigger>
              <TabsTrigger value="history" className="rounded-xl px-8 py-2.5 font-bold data-[state=active]:bg-white">
                Past & Cancelled ({history.length})
              </TabsTrigger>
            </TabsList>
            <TabsContent value="upcoming">
              {upcoming.length > 0 ? (
                upcoming.map(b => <BookingCard key={b._id} booking={b} />)
              ) : (
                <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                  <h3 className="text-xl font-bold text-primary mb-2">No upcoming trips</h3>
                  <p className="text-slate-500 mb-6">Your next premium experience awaits discovery.</p>
                  <Button asChild className="bg-amber-500 hover:bg-amber-600 text-white rounded-xl px-8">
                    <Link to="/">Start Exploring</Link>
                  </Button>
                </div>
              )}
            </TabsContent>
            <TabsContent value="history">
              {history.length > 0 ? (
                history.map(b => <BookingCard key={b._id} booking={b} />)
              ) : (
                <div className="text-center py-20 text-slate-400">
                  <p>Your journey history will appear here.</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </Authenticated>
      </div>
    </div>
  );
}
import { cn } from "@/lib/utils";