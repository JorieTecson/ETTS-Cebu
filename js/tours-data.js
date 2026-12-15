/* =====================================================================
   ELISSE TOURS - TOURS AND PROMOS
   To add a tour: copy one whole { ... } block below, paste it after the last one
   (put a comma between blocks), then change the words.
   To hide a tour: change status to "draft", or delete its block.
   Promos hide by themselves after "promoEnd" (use year-month-day, like "2027-03-31").
   Pictures: put files in images/tours/ and write their paths in "image" and "images".
   "category" must be one of: domestic, local, international, land-tours, educational, team-building, honeymoon
   "departure" must be: Cebu or Manila
   ===================================================================== */
window.ELISSE_TOURS = [

  {
    slug: "korea-5d4n",                  // letters, numbers and dashes only. Must be different for each tour.
    title: "Korea 5D4N Tour Package",
    category: "international",
    destination: "South Korea",
    departure: "Cebu",
    duration: "5D4N",
    airline: "",
    price: 48888,                         // starting price per person
    promoPrice: null,                     // sale price, or null
    surchargeNotes: "Surcharge applies on some travel dates. See the dates below.",
    description: "SAMPLE DATA. Replace this text with the real tour details.",
    image: "",                            // main picture, example: "images/tours/korea.jpg"
    images: [],                           // more pictures, example: ["images/tours/korea-1.jpg", "images/tours/korea-2.jpg"]
    newRoute: true,
    hotDeal: true,
    featured: true,                       // true = shows on the home page
    promoStart: "",                       // optional, like "2027-01-01"
    promoEnd: "",                         // optional, like "2027-03-31"
    status: "published",                  // "published" or "draft"
    dates: [
      { date: "2027-03-12", surcharge: null, note: "" },
      { date: "2027-04-09", surcharge: 2000, note: "Holiday week surcharge (sample)" }
    ],
    itinerary: [
      { day: 1, title: "Departure and arrival", activities: "Sample: Fly from Cebu. Arrive and transfer to hotel.", meals: "" },
      { day: 2, title: "City tour",             activities: "Sample: Guided city tour.",                           meals: "Breakfast, Lunch" },
      { day: 3, title: "Tour day",              activities: "Sample: Tour day.",                                   meals: "Breakfast, Lunch" },
      { day: 4, title: "Free day",              activities: "Sample: Free time.",                                  meals: "Breakfast" },
      { day: 5, title: "Return flight",         activities: "Sample: Transfer to airport and fly home.",           meals: "Breakfast" }
    ],
    inclusions: ["Round-trip airfare (sample)", "Hotel accommodation (sample)", "Airport transfers (sample)"],
    exclusions: ["Personal expenses (sample)", "Tips for guide and driver (sample)"],
    deposit: null,                        // deposit per person, or null
    fullPaymentDaysBefore: 45,
    conditions: ""                        // leave blank to use the standard booking conditions
  },

  {
    slug: "osaka-5d4n",
    title: "Osaka 5D4N Tour Package",
    category: "international",
    destination: "Japan",
    departure: "Cebu",
    duration: "5D4N",
    airline: "",
    price: 104000,
    promoPrice: null,
    surchargeNotes: "",
    description: "SAMPLE DATA. Replace this text with the real tour details.",
    image: "",
    images: [],
    newRoute: false,
    hotDeal: false,
    featured: true,
    promoStart: "",
    promoEnd: "",
    status: "published",
    dates: [
      { date: "2027-04-02", surcharge: null, note: "" },
      { date: "2027-05-14", surcharge: null, note: "" }
    ],
    itinerary: [
      { day: 1, title: "Departure and arrival", activities: "Sample: Fly from Cebu. Arrive in Osaka and transfer to hotel.", meals: "" },
      { day: 2, title: "City tour",             activities: "Sample: Guided city tour.",                                   meals: "Breakfast, Lunch" },
      { day: 3, title: "Tour day",              activities: "Sample: Tour day.",                                           meals: "Breakfast, Lunch" },
      { day: 4, title: "Free day",              activities: "Sample: Free time.",                                          meals: "Breakfast" },
      { day: 5, title: "Return flight",         activities: "Sample: Transfer to airport and fly home.",                   meals: "Breakfast" }
    ],
    inclusions: ["Round-trip airfare (sample)", "Hotel accommodation (sample)", "Airport transfers (sample)"],
    exclusions: ["Personal expenses (sample)"],
    deposit: null,
    fullPaymentDaysBefore: 45,
    conditions: ""
  }

];
