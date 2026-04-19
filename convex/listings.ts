import { v } from "convex/values";
import { query } from "./_generated/server";
export const listCars = query({
  args: {
    minRating: v.optional(v.number()),
    maxPrice: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    let carsQuery = ctx.db.query("cars");
    // Simple filtering in JS for demo, or refine with indexes for production
    const cars = await carsQuery.collect();
    return cars.filter(car => {
      const matchesRating = args.minRating ? car.rating >= args.minRating : true;
      const matchesPrice = args.maxPrice ? car.pricePerDay <= args.maxPrice : true;
      return matchesRating && matchesPrice;
    });
  },
});
export const listApartments = query({
  args: {
    minRating: v.optional(v.number()),
    maxPrice: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const apartments = await ctx.db.query("apartments").collect();
    return apartments.filter(apt => {
      const matchesRating = args.minRating ? apt.rating >= args.minRating : true;
      const matchesPrice = args.maxPrice ? apt.pricePerNight <= args.maxPrice : true;
      return matchesRating && matchesPrice;
    });
  },
});
export const getListing = query({
  args: {
    id: v.string(),
    type: v.union(v.literal("car"), v.literal("apartment")),
  },
  handler: async (ctx, args) => {
    if (args.type === "car") {
      return await ctx.db.get(args.id as any);
    } else {
      return await ctx.db.get(args.id as any);
    }
  },
});