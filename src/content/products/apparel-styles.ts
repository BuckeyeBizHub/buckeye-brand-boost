import type { GarmentStyle } from "../types";

// Popular blanks, re-picked 2026-10-26 (better-known brands, no budget lines).
// Brand, style number, name and in-stock colors only. Never add a price or a
// cost here: this file ships to the browser. No pictures: never load or copy a
// distributor's photos unless David confirms we're allowed to.

export const T_SHIRT_STYLES: GarmentStyle[] = [
  {
    brand: "BELLA + CANVAS",
    style: "3001",
    name: "Jersey Tee",
    colors: ["Black", "White", "Navy", "True Royal", "Red", "Forest"],
  },
  {
    brand: "Next Level",
    style: "3600",
    name: "Unisex Cotton Tee",
    colors: ["Black", "White", "Royal", "Red", "Heather Grey", "Forest Green"],
  },
  {
    brand: "Comfort Colors",
    style: "1717",
    name: "Unisex Garment-Dyed Heavyweight T-Shirt",
    colors: ["Black", "White", "Navy", "True Navy", "Red", "Khaki"],
  },
  {
    brand: "Comfort Colors",
    style: "6030",
    name: "Unisex Garment-Dyed Heavyweight Pocket T-Shirt",
    colors: ["Black", "White", "True Navy", "Red", "Khaki", "Ivory"],
  },
  {
    brand: "Dickies",
    style: "WS50-D",
    name: "Men's Traditional Heavyweight T-Shirt",
    colors: ["Black", "Heather Grey", "Charcoal", "Dark Navy", "Desert Sand"],
  },
  {
    brand: "Kishigo",
    style: "9118-9119",
    name: "Unisex Class 3 T-Shirt",
    colors: ["Lime"],
  },
  {
    brand: "Red Kap",
    style: "SVY4",
    name: "Men's High Visibility Short Sleeve T-Shirt",
    colors: ["Fluorescent Yellow"],
  },
];

export const POLO_STYLES: GarmentStyle[] = [
  {
    brand: "Harriton",
    style: "M200",
    name: "Men's Pique Polo",
    colors: ["Black", "White", "Navy", "True Royal", "Red", "Grey Heather"],
  },
  {
    brand: "CORE365",
    style: "88181",
    name: "Men's Origin Performance Piqué Polo",
    colors: ["Black", "White", "True Royal", "Forest", "Safety Yellow", "Classic Navy"],
  },
  {
    brand: "Team 365",
    style: "TT51",
    name: "Men's Zone Performance Polo",
    colors: ["Black", "White", "Sport Dark Navy", "Sport Graphite", "Sport Royal", "Sport Red"],
  },
  {
    brand: "Team 365",
    style: "TT21",
    name: "Men's Command Snag Protection Polo",
    colors: ["Black", "White", "Safety Yellow", "Sport Dark Navy", "Sport Royal", "Sport Graphite"],
  },
  {
    brand: "Adidas",
    style: "A230",
    name: "Men's Performance Polo",
    colors: ["Black", "White", "Navy", "Maroon", "Orange", "Collegiate Royal"],
  },
];

export const JACKET_STYLES: GarmentStyle[] = [
  {
    brand: "Harriton",
    style: "M990",
    name: "Men's Full-Zip Fleece",
    colors: ["Black", "Navy", "True Royal", "Red", "Charcoal", "Safety Orange"],
  },
  {
    brand: "CORE365",
    style: "88190",
    name: "Men's Journey Fleece Jacket",
    colors: ["Black", "True Royal", "Heather Charcoal", "Classic Navy", "Burgundy"],
  },
  {
    brand: "CORE365",
    style: "88184",
    name: "Men's Cruise Two-Layer Fleece Bonded Soft Shell Jacket",
    colors: ["Black", "Carbon", "Classic Navy", "Classic Red"],
  },
  {
    brand: "CORE365",
    style: "CE708",
    name: "Men's Techno Lite Three-Layer Knit Tech-Shell",
    colors: ["Black", "True Royal", "Safety Yellow", "Carbon", "Classic Navy", "Classic Red"],
  },
  {
    brand: "DRI DUCK",
    style: "5350",
    name: "Men's Motion Soft Shell Jacket",
    colors: ["Black", "Charcoal", "Black Heather/ Black", "Saddle", "Deep Blue/ Charcoal", "Red/ Charcoal"],
  },
  {
    brand: "DRI DUCK",
    style: "5090",
    name: "Men's Laredo Boulder Cloth Canvas Jacket with Thermal Lining",
    colors: ["Black", "Tobacco"],
  },
];

export const HAT_STYLES: GarmentStyle[] = [
  {
    brand: "Richardson",
    style: "112",
    name: "Snapback Trucker Cap",
    colors: ["Black", "White", "Navy", "Royal", "Red", "Kelly Green"],
  },
  {
    brand: "YP Classics",
    style: "6006",
    name: "Classic Five-Panel Trucker Cap",
    colors: ["Black", "White", "Navy", "Red", "Charcoal", "Black/ White"],
  },
  {
    brand: "Flexfit",
    style: "6277",
    name: "Cotton Blend Cap",
    colors: ["Black", "White", "Navy", "Red", "Maroon", "Orange"],
  },
  {
    brand: "Richardson",
    style: "220",
    name: "Relaxed Performance Lite Cap",
    colors: ["Black", "Red", "Charcoal", "Maroon", "Stone", "Smoke Blue"],
  },
  {
    brand: "YP Classics",
    style: "1501KC",
    name: "Cuffed Beanie",
    colors: ["Black", "White", "Navy", "Royal", "Red", "Maroon"],
  },
  {
    brand: "Richardson",
    style: "146R",
    name: "Waffle Cuffed Beanie",
    colors: ["Black", "Navy", "Heather Grey", "Heather Charcoal", "Birch", "Rust"],
  },
  {
    brand: "Columbia",
    style: "191132",
    name: "Whirlibird Cuffed Beanie",
    colors: ["Black", "White Marled", "Dark Nocturnal", "Black/ Graphite", "City Grey", "Delta"],
  },
  {
    brand: "DRI DUCK",
    style: "3562",
    name: "Basecamp Performance Cuffed Beanie",
    colors: ["Black", "Charcoal", "Deep Blue"],
  },
];

export const PULLOVER_STYLES: GarmentStyle[] = [
  {
    brand: "Independent Trading Co.",
    style: "SS4500",
    name: "Unisex 8.5 oz. Midweight Hooded Sweatshirt",
    colors: ["Black", "White", "Royal", "Red", "Grey Heather", "Charcoal"],
  },
  {
    brand: "Champion",
    style: "S700",
    name: "Unisex Powerblend Hooded Sweatshirt",
    colors: ["Black", "White", "Navy", "Maroon", "Orange", "Light Steel"],
  },
  {
    brand: "BELLA + CANVAS",
    style: "3719",
    name: "Unisex Sponge Fleece Hoodie Sweatshirt",
    colors: ["Black", "White", "Navy", "True Royal", "Red", "Athletic Heather"],
  },
  {
    brand: "Independent Trading Co.",
    style: "SS4600QZ",
    name: "Unisex 8.5 oz. Midweight Quarter-Zip Pullover",
    colors: ["Black", "Grey Heather", "Alpine Green", "Asphalt", "Cement", "Bone"],
  },
  {
    brand: "Team 365",
    style: "TT31",
    name: "Men's Zone Performance Quarter-Zip Pullover",
    colors: ["Black", "White", "Sport Royal", "Sport Graphite", "Sport Dark Navy", "Sport Red"],
  },
  {
    brand: "CORE365",
    style: "CE405",
    name: "Men's Fusion ChromaSoft Pique Quarter-Zip Pullover",
    colors: ["Black", "White", "True Royal", "Forest", "Electric Blue", "Carbon Heather"],
  },
  {
    brand: "Adidas",
    style: "A401",
    name: "Men's Ultimate365 Lightweight Quarter-Zip Pullover",
    colors: ["Black", "White", "Collegiate Navy", "Black Heather", "Power Red", "Grey Three"],
  },
];
