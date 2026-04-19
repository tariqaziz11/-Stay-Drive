import { v } from "convex/values";
import { query } from "./_generated/server";
export const listCars = query({
  args: {
    minRating: v.optional(v.number()),
    maxPrice: v.optional(v.number()),
    category: v.optional(v.string()),
    location: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let carsQuery = ctx.db.query("cars");
    
    if (args.category) {
      carsQuery = ctx.db.query("cars").withIndex("by_category", (q) => q.eq("category", args.category!));
    }

    // Simple filtering in JS for demo, or refine with indexes for production
    const cars = await carsQuery.collect();
    return cars.filter(car => {
      const matchesRating = args.minRating ? car.rating >= args.minRating : true;
      const matchesPrice = args.maxPrice ? car.pricePerDay <= args.maxPrice : true;
      const matchesLocation = args.location ? car.location.toLowerCase().includes(args.location.toLowerCase()) : true;
      return matchesRating && matchesPrice && matchesLocation;
    });
  },
});
export const listApartments = query({
  args: {
    minRating: v.optional(v.number()),
    maxPrice: v.optional(v.number()),
    type: v.optional(v.string()),
    location: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let aptQuery = ctx.db.query("apartments");
    
    if (args.type) {
      aptQuery = ctx.db.query("apartments").withIndex("by_type", (q) => q.eq("type", args.type!));
    }

    const apartments = await aptQuery.collect();
    return apartments.filter(apt => {
      const matchesRating = args.minRating ? apt.rating >= args.minRating : true;
      const matchesPrice = args.maxPrice ? apt.pricePerNight <= args.maxPrice : true;
      const matchesLocation = args.location ? apt.location.toLowerCase().includes(args.location.toLowerCase()) : true;
      return matchesRating && matchesPrice && matchesLocation;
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