import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";
export const createBooking = mutation({
  args: {
    listingId: v.string(),
    listingType: v.union(v.literal("car"), v.literal("apartment")),
    startDate: v.number(),
    endDate: v.number(),
    totalPrice: v.number(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("User must be authenticated to book.");
    }
    const bookingId = await ctx.db.insert("bookings", {
      userId,
      listingId: args.listingId as any,
      listingType: args.listingType,
      startDate: args.startDate,
      endDate: args.endDate,
      totalPrice: args.totalPrice,
      status: "confirmed",
    });
    return bookingId;
  },
});
export const listUserBookings = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];
    const bookings = await ctx.db
      .query("bookings")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .order("desc")
      .collect();
    return await Promise.all(
      bookings.map(async (booking) => {
        let details = null;
        if (booking.listingType === "car") {
          details = await ctx.db.get(booking.listingId as any);
        } else {
          details = await ctx.db.get(booking.listingId as any);
        }
        return {
          ...booking,
          listingDetails: details,
        };
      })
    );
  },
});
export const cancelBooking = mutation({
  args: { bookingId: v.id("bookings") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Unauthorized");
    const booking = await ctx.db.get(args.bookingId);
    if (!booking || booking.userId !== userId) throw new Error("Booking not found");
    await ctx.db.patch(args.bookingId, { status: "cancelled" });
  },
});