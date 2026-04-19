import { defineSchema, defineTable } from "convex/server";
import { authTables } from "@convex-dev/auth/server";
import { v } from "convex/values";
const applicationTables = {
  cars: defineTable({
    brand: v.string(),
    model: v.string(),
    year: v.number(),
    transmission: v.union(v.literal("Automatic"), v.literal("Manual")),
    seats: v.number(),
    fuelType: v.union(v.literal("Petrol"), v.literal("Diesel"), v.literal("Electric"), v.literal("Hybrid")),
    pricePerDay: v.number(),
    images: v.array(v.string()),
    rating: v.number(),
    location: v.string(),
    description: v.string(),
    features: v.array(v.string()),
    category: v.string(), // SUV, Sports, etc.
  })
    .index("by_category", ["category"])
    .index("by_location", ["location"]),
  apartments: defineTable({
    name: v.string(),
    location: v.string(),
    bedrooms: v.number(),
    pricePerNight: v.number(),
    images: v.array(v.string()),
    rating: v.number(),
    amenities: v.array(v.string()),
    description: v.string(),
    type: v.string(), // Penthouse, Villa, etc.
  })
    .index("by_type", ["type"])
    .index("by_location", ["location"]),
  bookings: defineTable({
    userId: v.id("users"),
    listingId: v.union(v.id("cars"), v.id("apartments")),
    listingType: v.union(v.literal("car"), v.literal("apartment")),
    startDate: v.number(), // Timestamp
    endDate: v.number(), // Timestamp
    totalPrice: v.number(),
    status: v.union(v.literal("pending"), v.literal("confirmed"), v.literal("cancelled")),
  })
    .index("by_userId", ["userId"])
    .index("by_listingId", ["listingId"]),
  reviews: defineTable({
    userId: v.id("users"),
    listingId: v.union(v.id("cars"), v.id("apartments")),
    rating: v.number(),
    comment: v.string(),
  }).index("by_listingId", ["listingId"]),
  files: defineTable({
    userId: v.id("users"),
    storageId: v.id("_storage"),
    filename: v.string(),
    mimeType: v.string(),
    size: v.number(),
    description: v.optional(v.string()),
    uploadedAt: v.number(),
  })
    .index("by_userId_uploadedAt", ["userId", "uploadedAt"])
    .index("by_userId_storageId", ["userId", "storageId"]),
};
export default defineSchema({
  ...authTables,
  ...applicationTables,
});