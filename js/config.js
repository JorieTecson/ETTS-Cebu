/* =====================================================================
   ELISSE TOURS - SITE SETTINGS
   This is the one file to edit for phone numbers, emails, addresses,
   services, team, awards, clients, FAQ, news, and gallery.
   Tours are in js/tours-data.js.
   Rules: keep the quote marks "like this" and the commas at the end of each line.
   ===================================================================== */
window.ELISSE = {

  company: {
    name: "Elisse Tours and Transport Services",
    altName: "Elisse Travel & Tours Services",
    tagline: "We are here to get you there!",
    since: 2018,
    logo: ""                      // example: "images/logo.png" (leave blank to show the name as text)
  },

  contact: {
    phone1: "+63 967 401 1417",   // Telegram, Viber, WhatsApp
    phone2: "+63 926 752 9990",
    phone3: "+63 46 404 9872",
    chatNumber: "639674011417",   // for Viber and WhatsApp buttons: digits only, start with 63
    messengerUrl: "",             // example: "https://m.me/yourpage" (button appears when filled)
    email: "elissetts@gmail.com",
    visaEmail: "visa.elissetts@gmail.com",
    mainAddress: "253 Governor's Drive, Langkaan 1, Dasmariñas, Cavite 4114",
    branchAddress: "HRS Bldg., Brgy. San Roque, Talisay City, Cebu 6045"
  },

  social: {
    facebookName: "Elisse Travel & Tours Services – Cebu",
    facebookUrl: "",              // paste the Facebook page link here
    instagramUrl: "https://www.instagram.com/elissetoursandtravel.svcs/",
    xUrl: "https://x.com/Elisse_tour"
  },

  /* Inquiry forms. With this left blank, the form opens the visitor's email app (and offers WhatsApp).
     To receive inquiries without the visitor's email app, make a free form at https://formspree.io
     and paste its link here, for example "https://formspree.io/f/abcdwxyz". */
  formEndpoint: "",

  /* Tour categories (used in menus and filters). Keep "slug" the same as in tours-data.js */
  categories: [
    { slug: "domestic",      name: "Domestic Tours",      desc: "Island getaways across the Philippines: Batanes, Bohol, Boracay, Cebu, Davao, Siargao, Palawan and more." },
    { slug: "local",         name: "Local Tours",         desc: "Trips close to Manila and Luzon: Baguio, Ilocos, Sagada, Subic, Batangas, Tagaytay and more." },
    { slug: "international", name: "International Tours", desc: "Singapore, Malaysia, Hong Kong, Japan, South Korea, Thailand, Vietnam, Dubai, Europe and more." },
    { slug: "land-tours",    name: "Land Tours",          desc: "Road trips around North and South Luzon." },
    { slug: "educational",   name: "Educational Tours",   desc: "Learning trips for schools and groups." },
    { slug: "team-building", name: "Team Building",       desc: "Fun, well-planned team building for companies and groups." },
    { slug: "honeymoon",     name: "Honeymoon",           desc: "Romantic trips for newlyweds." }
  ],

  /* Services. "menu" is the short name used in the menu. */
  services: [
    { slug: "airline-ticketing", menu: "Airline Ticketing", title: "Airline Ticketing", icon: "bi-airplane-fill",
      short: "Domestic and international flight tickets at good prices.",
      long: "We book your domestic and international flights. Tell us where and when you want to fly and we will find you good options." },
    { slug: "hotel-reservation", menu: "Hotel Reservation", title: "Hotel Reservation", icon: "bi-building",
      short: "Hotels and resorts booked for you, in the Philippines and abroad.",
      long: "We reserve hotels and resorts that fit your budget and your travel dates." },
    { slug: "airport-transfer", menu: "Airport Transfer", title: "Airport Transfer", icon: "bi-taxi-front-fill",
      short: "Safe pick-up and drop-off at the airport.",
      long: "Our drivers meet you at the airport and take you to your hotel, and bring you back when your trip ends." },
    { slug: "van-car-rental", menu: "Van/Car Rental", title: "Van and Car Rental", icon: "bi-truck-front-fill",
      short: "Vans and cars with drivers for family trips and group outings.",
      long: "Rent a van or car for tours, events, and company outings. Ask us for the best vehicle for your group size." },
    { slug: "travel-insurance", menu: "Travel Insurance", title: "Travel Insurance", icon: "bi-shield-check",
      short: "Be covered while you travel.",
      long: "We can arrange travel insurance so you and your family are protected during your trip." },
    { slug: "visa-assistance", menu: "Visa Assistance", title: "Visa Assistance", icon: "bi-globe-americas",
      short: "Help with visa requirements and applications.",
      long: "We guide you through the visa requirements for many countries and help you prepare your papers.", page: "visa.html" },
    { slug: "passport-appointment", menu: "Passport Online Appointment Assistance", title: "Passport Online Appointment Assistance", icon: "bi-calendar-check",
      short: "We help you book your passport appointment online.",
      long: "Having trouble getting a passport appointment slot? We help you book it online step by step." },
    { slug: "cruise-ferry", menu: "Cruise & Ferry", title: "Cruise and Ferry", icon: "bi-water",
      short: "Ferry and cruise bookings.",
      long: "We book ferry trips and cruises for island hopping and sea travel." }
  ],

  team: [
    { name: "Aron Advincula",        role: "Operations Manager",          photo: "" },   // photo example: "images/team/aron.jpg"
    { name: "Melissa De Castro",     role: "Marketing & Finance",         photo: "" },
    { name: "Russell Drilon",        role: "Liaison Officer",             photo: "" },
    { name: "Kenrich G. Valenzuela", role: "Liaison Officer",             photo: "" },
    { name: "Art Raven Constantino", role: "Marketing & Admin Assistant", photo: "" }
  ],

  awards: [
    { title: "Certificate of Recognition",   by: "City of Dasmariñas Tourism Office", year: 2023, type: "Award", label: "Recognition", image: "" },
    { title: "Tourism Excellence Award",     by: "Provincial Government of Cavite",   year: 2022, type: "Award",         image: "" },
    { title: "DOT-Accredited Travel Agency", by: "Department of Tourism",             year: "",   type: "Accreditation", image: "" }
  ],

  /* Travel partner logos (optional). Example: { name: "Partner name", logo: "images/partners/partner.png" }, */
  partners: [],

  clients: [
    { name: "Awesome Smile Dental Clinic / Prime Dental", logo: "" },   // logo example: "images/clients/prime.png"
    { name: "Marinduquena Manpower Agency",               logo: "" },
    { name: "Sta. Cruz Elementary School",                logo: "" },
    { name: "Kirl Eliza Airconditioning Services",        logo: "" },
    { name: "Ascend Phils. Lending Corp",                 logo: "" },
    { name: "Kape Philippines",                           logo: "" }
  ],

  /* Client feedback. Add real feedback here. The section stays hidden while this list is empty.
     Example: { name: "Maria Santos", company: "Sta. Cruz Elementary School", text: "Everything was smooth and on time." }, */
  testimonials: [],

  /* Photo gallery. Put pictures in images/gallery/ and list them here.
     Example: { src: "images/gallery/boracay.jpg", title: "Boracay" }, */
  gallery: [],

  /* News and travel tips. Newest first. */
  posts: [
    { title: "Check your passport before you book", type: "Travel Tip", date: "2026-12-01",
      text: "Many countries ask that your passport is valid for at least six months after your trip. Check the date on your passport first, so you can renew early if you need to." },
    { title: "Start your visa early", type: "Travel Tip", date: "2026-12-01",
      text: "Visa processing can take time, and it is longer in busy seasons. Message us as soon as you know where you want to go, and we will tell you what to prepare." }
  ],

  faqs: [
    { q: "How do I book a tour?", a: "Send us an inquiry using the form, or call or message us on Viber or WhatsApp. Tell us where you want to go, your dates, and how many are traveling. We will reply with prices and options. When you are ready, we confirm your booking with a deposit." },
    { q: "How do I pay?", a: "A non-refundable deposit is needed when your booking is confirmed. Full payment is due 45 days before departure. Ask us for our payment options." },
    { q: "Can I cancel or change my booking?", a: "Deposits are non-refundable. Because airlines, hotels, and tour partners have their own rules, please message us as early as possible if you need to change your plans, and we will tell you what can be done." },
    { q: "What is the difference between your packages?", a: "The Complete package has flight, airport transfer, hotel, and tour. Land Arrangement has airport transfer, hotel, and tour. We also offer Hotel only, Flight ticket only, and Tour only. See the Packages page." },
    { q: "Do you help with visas and passports?", a: "Yes. We help with visa requirements for many countries and with booking your passport appointment online. See the Visa Assistance page." },
    { q: "Do you do group trips and company outings?", a: "Yes. We plan group travel, team building, educational tours, and company outings. Send us a group quote request on the Corporate page." },
    { q: "Where are your offices?", a: "Our main office is in Dasmariñas, Cavite and our branch is in Talisay City, Cebu. See the Contact page for the addresses and maps." }
  ],

  /* Visa Assistance */
  visa: {
    countries: ["Austria","Belgium","Canada","China","Croatia","Czech","Denmark","Finland","France","Germany","Greece","Hungary","Iceland","India","Ireland","Italy","Japan","Korea","Netherlands","New Zealand","Norway","Poland","Portugal","Spain","Swiss","UK","US"],
    /* Shown for every country that has no list of its own below. */
    generic: [
      "Passport valid for at least 6 months, with blank pages",
      "Completed visa application form",
      "Recent passport-size photos",
      "Proof of work or school (certificate of employment, business papers, or school ID)",
      "Bank certificate and recent bank statements",
      "Flight and hotel booking details",
      "Travel itinerary"
    ],
    /* Add a country's own list like this, using the exact country name above:
       "Japan": ["Passport", "Visa application form", "Photo"],  */
    overrides: {}
  }
};
