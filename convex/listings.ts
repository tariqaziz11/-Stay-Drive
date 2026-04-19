import { v } from "convex/values";
import { query } from "./_generated/server";
import { Doc, Id } from "./_generated/dataModel";
export const listCars = query({
  args: {
    minRating: v.optional(v.number()),
    maxPrice: v.optional(v.number()),
    category: v.optional(v.string()),
    location: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let cars: Doc<"cars">[];
    if (args.category) {
      cars = await ctx.db
        .query("cars")
        .withIndex("by_category", (q) => q.eq("category", args.category!))
        .collect();
    } else {
      cars = await ctx.db.query("cars").collect();
    }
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
    let apartments: Doc<"apartments">[];
    if (args.type) {
      apartments = await ctx.db
        .query("apartments")
        .withIndex("by_type", (q) => q.eq("type", args.type!))
        .collect();
    } else {
      apartments = await ctx.db.query("apartments").collect();
    }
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
      return await ctx.db.get(args.id as Id<"cars">);
    } else {
      return await ctx.db.get(args.id as Id<"apartments">);
    }
  },
});