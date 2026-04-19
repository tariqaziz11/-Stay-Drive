import { internalMutation, mutation } from "./_generated/server";
import { v } from "convex/values";
export const seedData = mutation({
  args: {},
  handler: async (ctx) => {
    const existingCars = await ctx.db.query("cars").first();
    const existingApts = await ctx.db.query("apartments").first();
    if (existingCars || existingApts) return "Already seeded";
    // Seed Cars
    const cars = [
      {
        brand: "Porsche",
        model: "911 Carrera S",
        year: 2024,
        transmission: "Automatic" as const,
        seats: 2,
        fuelType: "Petrol" as const,
        pricePerDay: 350,
        rating: 4.9,
        location: "Los Angeles",
        category: "Sports Car",
        description: "The benchmark for sports cars, offering pure performance and iconic design.",
        features: ["Sport Chrono Package", "Bose Sound System", "Premium Leather"],
        images: ["https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200"]
      },
      {
        brand: "Tesla",
        model: "Model S Plaid",
        year: 2023,
        transmission: "Automatic" as const,
        seats: 5,
        fuelType: "Electric" as const,
        pricePerDay: 280,
        rating: 4.8,
        location: "San Francisco",
        category: "Sedan",
        description: "Beyond Ludicrous speed with three high-performance motors.",
        features: ["Autopilot", "Panoramic Roof", "1020 Horsepower"],
        images: ["https://images.unsplash.com/photo-1617788138017-80ad42243c59?auto=format&fit=crop&q=80&w=1200"]
      },
      {
        brand: "Land Rover",
        model: "Range Rover Sport",
        year: 2024,
        transmission: "Automatic" as const,
        seats: 5,
        fuelType: "Hybrid" as const,
        pricePerDay: 220,
        rating: 4.7,
        location: "Miami",
        category: "SUV",
        description: "The most dynamic Range Rover ever, combining luxury with off-road capability.",
        features: ["All-Wheel Drive", "Air Suspension", "Meridian Sound"],
        images: ["https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1200"]
      }
    ];
    for (const car of cars) {
      await ctx.db.insert("cars", car);
    }
    // Seed Apartments
    const apartments = [
      {
        name: "Skyline Glass Penthouse",
        location: "New York",
        bedrooms: 3,
        pricePerNight: 850,
        rating: 5.0,
        type: "Penthouse",
        description: "Floating above the city with floor-to-ceiling glass and 360-degree views.",
        amenities: ["Private Elevator", "Gym", "Concierge", "High-Speed WiFi"],
        images: ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1200"]
      },
      {
        name: "Minimalist Villa Oasis",
        location: "Ibiza",
        bedrooms: 4,
        pricePerNight: 600,
        rating: 4.9,
        type: "Villa",
        description: "A serene escape with white-washed walls and a private infinity pool.",
        amenities: ["Pool", "Private Chef", "Beach Access", "Sauna"],
        images: ["https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200"]
      },
      {
        name: "Chic Parisian Studio",
        location: "Paris",
        bedrooms: 1,
        pricePerNight: 320,
        rating: 4.8,
        type: "Studio",
        description: "Classic Haussmann style meets modern Parisian luxury in the 1st Arrondissement.",
        amenities: ["Balcony", "Coffee Bar", "Smart Home", "Central Heating"],
        images: ["https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=1200"]
      }
    ];
    for (const apt of apartments) {
      await ctx.db.insert("apartments", apt);
    }
    return "Seeding successful";
  }
});