// ==========================================================================
// HYDERABAD TRIP PLANNER - MASTER APPLICATION CONTROLLER
// 5-Screen Unified Architecture & Interactive Dynamic Timeline Engine
// Screen 1.0: Dashboard (Home Screen)
// Screen 2.0: Plan A New Trip (Single-Page Setup)
// Screen 3.0: Live Itinerary (Timeline Ground Companion with Day Switching,
//             Drag & Drop Reordering, Cluster-Strict Swapping & Food Radars)
// Screen 4.0: Curated Stays (Accommodations Finder)
// Screen 5.0: Experience Explorer (Self-Planning Workspace)
// ==========================================================================

let activeDateTarget = "arrival";
let activeExperienceChoice = "1st-timer";
const selectedCustomPlaces = new Set();
window.selectedCustomPlaces = selectedCustomPlaces;
let currentActiveDay = 1;
let swappingStopIndex = null;
let draggedStopIndex = null;

// Calendar & Dynamic Planning Global State
const _todayNow = new Date();
let calArrivalDate = new Date(_todayNow.getFullYear(), _todayNow.getMonth(), _todayNow.getDate());
let calReturnDate = new Date(_todayNow.getFullYear(), _todayNow.getMonth(), _todayNow.getDate() + 3);
let calViewMonth = _todayNow.getMonth();
let calViewYear = _todayNow.getFullYear();
let activeCalTarget = "arrival"; // "arrival" | "return"
let activePlanDuration = 4; // Days calculated from Arrival and Return
let currentPlanDynamic = "Solo";
let currentPlanBudgetTier = "budget-friendly";
let hasConfirmedTripDates = false;
let hasSelectedBudget = false;

function normalizeBudgetTier(tier) {
  if (!tier) return "budget-friendly";
  const t = String(tier).toLowerCase().trim();
  if (t === "exclusive" || t === "luxury" || t.includes("lux") || t.includes("exclus") || t.includes("palatial")) {
    return "luxury";
  }
  if (t === "premium" || t.includes("prem") || t.includes("boutique")) {
    return "premium";
  }
  return "budget-friendly";
}

function normalizeTravelDynamic(dyn) {
  if (!dyn) return "Solo";
  const d = String(dyn).trim();
  if (d.toLowerCase().includes("duo") || d.toLowerCase().includes("couple")) return "Duo";
  if (d.toLowerCase().includes("fam") || d.toLowerCase().includes("group")) return "Family";
  return "Solo";
}

// Master Dynamic Itinerary Data by Day (Predefined Cluster Data)
const ITINERARY_DAYS_DATA = {
  1: {
    dayNum: 1,
    name: "Old City Heritage Day",
    clusterName: "Old City Heritage Core",
    subtitle: "Old City Heritage Cluster • 1.8 km Cluster",
    stops: [
      {
        id: "day1-stop1",
        name: "Charminar & Laad Bazaar",
        image: "assets/places/charminar.jpg",
        entry: "🎟️ ₹25 Entry",
        dwell: "🕒 Dwell: 1.5 hrs",
        status: "Open Now • Closes 5:30 PM",
        skipped: false,
        foodBreak: {
          title: "Feeling Hungry?",
          options: [
            { name: "Nimrah Cafe", price: "₹50 – ₹100", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Legendary Irani Chai & Osmania Biscuits" },
            { name: "Shadab", price: "₹100 – ₹200", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Authentic Hyderabadi Dum Biryani" }
          ]
        }
      },
      {
        id: "day1-stop2",
        name: "Chowmahalla Palace",
        image: "assets/places/chowmahalla-palace.jpg",
        entry: "🎟️ ₹100 Entry",
        dwell: "🕒 Dwell: 2 hrs",
        status: "Open Now",
        skipped: false,
        foodBreak: {
          title: "Feeling Hungry?",
          options: [
            { name: "Subhan Bakery & Cafe", price: "₹60 – ₹120", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=150&q=80", desc: "Fresh Osmania Biscuits, Plum Cake & Kadak Chai" },
            { name: "Matwale Doodh Ghar", price: "₹40 – ₹90", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Rich Malai Lassi & Pista Rabdi" }
          ]
        }
      },
      {
        id: "day1-stop3",
        name: "Laad Bazaar",
        image: "assets/places/laad-bazaar.jpg",
        entry: "🎟️ Free Entry",
        dwell: "🕒 Dwell: 1 hr",
        status: "Open Now • Closes 10:00 PM",
        skipped: false,
        foodBreak: {
          title: "Feeling Hungry?",
          options: [
            { name: "Govind Dosa Bandi", price: "₹40 – ₹90", img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=150&q=80", desc: "Butter Tawa Dosa with Podi Chutney" },
            { name: "Famous Ice Cream Mozamjahi", price: "₹40 – ₹80", img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=150&q=80", desc: "Hand-churned Seasonal Fruit Ice Cream" }
          ]
        }
      }
    ],
    nextStop: {
      name: "Chowmahalla Palace",
      eta: "~ 10 min away • 850m",
      image: "assets/places/chowmahalla-palace.jpg"
    },
    swappables: [
      { name: "Mecca Masjid", meta: "Heritage • Faith • 300m away • Free Entry", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 45 mins", hours: "🟢 Open Now • Closes 9:00 PM", image: "assets/places/mecca-masjid.jpg" },
      { name: "Salar Jung Museum", meta: "World Art Museum • 800m away • ₹50 Entry", entry: "🎫 ₹50 Entry", dwell: "🕒 Dwell: 3.0 hrs", hours: "🟢 Open Now • Closes 5:00 PM", image: "assets/places/salar-jung-museum.jpg" },
      { name: "Badshahi Ashurkhana", meta: "Enamel Tilework • 900m away • Free Entry", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 45 mins", hours: "🟢 Open Now • Closes 7:00 PM", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=400&q=80" },
      { name: "British Residency (Koti)", meta: "Colonial Palladian Mansion • 1.2 km away", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 1.0 hr", hours: "🟢 Open Now • Closes 4:30 PM", image: "assets/places/british-residency.jpg" }
    ]
  },
  2: {
    dayNum: 2,
    name: "Western Forts & Royal Tombs",
    clusterName: "Western Fort & Royal Tombs",
    subtitle: "Western Fort & Royal Tombs • 3.2 km Cluster",
    stops: [
      {
        id: "day2-stop1",
        name: "Golconda Fort",
        image: "assets/places/golconda-fort.jpg",
        entry: "🎫 ₹25 Entry",
        dwell: "🕒 Dwell: 3.0 hrs",
        status: "🟢 Open Now • Closes 5:30 PM",
        skipped: false,
        foodBreak: {
          title: "Feeling Hungry? (Within 500m)",
          options: [
            { name: "Al-Rabea Al-Arabi", price: "₹150 – ₹300", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Authentic Arabian Mutton Mandi & Shawarma" },
            { name: "Shah Ghouse Golconda", price: "₹120 – ₹220", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Famous Hyderabadi Dum Biryani & Haleem" }
          ]
        }
      },
      {
        id: "day2-stop2",
        name: "Qutb Shahi Tombs",
        image: "assets/places/qutb-shahi-tombs.jpg",
        entry: "🎫 ₹25 Entry",
        dwell: "🕒 Dwell: 2.0 hrs",
        status: "🟢 Open Now • Closes 6:30 PM",
        skipped: false,
        foodBreak: {
          title: "Feeling Hungry? (Within 500m)",
          options: [
            { name: "Pista House Tolichowki", price: "₹100 – ₹220", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=150&q=80", desc: "Zafrani Chai, Osmania Biscuits & Haleem" },
            { name: "Rumaan Restaurant", price: "₹110 – ₹200", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Crispy Chicken 65, Rumali Roti & Kebab" }
          ]
        }
      },
      {
        id: "day2-stop3",
        name: "Taramati Baradari",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=400&q=80",
        entry: "🎫 Free Entry",
        dwell: "🕒 Dwell: 1.5 hrs",
        status: "🟢 Open Now • Closes 6:00 PM",
        skipped: false,
        foodBreak: {
          title: "Feeling Hungry? (Within 500m)",
          options: [
            { name: "Baradari Heritage Cafe", price: "₹80 – ₹180", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Fresh Filter Coffee, Mirchi Bajji & Samosas" },
            { name: "4 Seasons Tolichowki", price: "₹180 – ₹350", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Lebanese Kebabs & Mughlai Platters" }
          ]
        }
      }
    ],
    nextStop: {
      name: "Qutb Shahi Tombs",
      eta: "~ 12 min away • 2.4 km",
      image: "assets/places/qutb-shahi-tombs.jpg"
    },
    swappables: [
      { name: "Hayat Bakshi Begum Mosque", meta: "Grand 17th-c. Mosque • 1 km away • Free", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 45 mins", hours: "🟢 Open Now • Closes 8:00 PM", image: "https://images.unsplash.com/photo-1585123388867-3bfe6dd4bdbf?auto=format&fit=crop&w=400&q=80" },
      { name: "Bhagirathi Arts & Crafts", meta: "Telangana Handicrafts Center • 1.2 km away", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 1.0 hr", hours: "🟢 Open Now • Closes 7:30 PM", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=400&q=80" },
      { name: "Premavathi Nritya Mandir", meta: "Historic Royal Dance Pavilion • 800m away", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 45 mins", hours: "🟢 Open Now • Closes 6:30 PM", image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=400&q=80" }
    ]
  },
  3: {
    dayNum: 3,
    name: "Cyberabad Modern Corridor",
    clusterName: "Hitec City Corridor",
    subtitle: "Hitec City & Modern Cyberabad • 2.5 km Cluster",
    stops: [
      {
        id: "day3-stop1",
        name: "Durgam Cheruvu & Cable Bridge",
        image: "assets/places/durgam-cheruvu.jpg",
        entry: "🎫 Free Entry",
        dwell: "🕒 Dwell: 2.0 hrs",
        status: "🟢 Open Now • Closes 8:00 PM",
        skipped: false,
        foodBreak: {
          title: "Feeling Hungry? (Within 500m)",
          options: [
            { name: "Olive Bistro Lakefront", price: "₹250 – ₹500", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=150&q=80", desc: "White-walled Mediterranean Cafe & Gelato" },
            { name: "Concu Patisserie", price: "₹150 – ₹300", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=150&q=80", desc: "Artisanal Pastries, Tarts & Specialty Brews" }
          ]
        }
      },
      {
        id: "day3-stop2",
        name: "Shilparamam Arts & Crafts Village",
        image: "assets/places/shilparamam.jpg",
        entry: "🎫 ₹60 Entry",
        dwell: "🕒 Dwell: 2.5 hrs",
        status: "🟢 Open Now • Closes 8:30 PM",
        skipped: false,
        foodBreak: {
          title: "Feeling Hungry? (Within 500m)",
          options: [
            { name: "Chutneys Cyber Towers", price: "₹120 – ₹240", img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=150&q=80", desc: "Steamed Guntur Idli with 6 Special Chutneys" },
            { name: "Rayalaseema Ruchulu", price: "₹200 – ₹400", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Fiery Gongura Mutton & Traditional Ragi Sankati" }
          ]
        }
      },
      {
        id: "day3-stop3",
        name: "Raidurg Skywalk & Knowledge City",
        image: "assets/places/raidurg-skywalk.jpg",
        entry: "🎫 Free Entry",
        dwell: "🕒 Dwell: 1.0 hr",
        status: "🟢 Open Now • Open 24 Hours",
        skipped: false,
        foodBreak: {
          title: "Feeling Hungry? (Within 500m)",
          options: [
            { name: "Roastery Coffee House", price: "₹150 – ₹280", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Cold Brews, Specialty Pour-overs & Bagels" },
            { name: "Hard Rock Cafe Hitec", price: "₹300 – ₹700", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "American Burgers, Fries & Signature Drinks" }
          ]
        }
      }
    ],
    nextStop: {
      name: "Shilparamam Arts & Crafts Village",
      eta: "~ 10 min away • 2.5 km",
      image: "assets/places/shilparamam.jpg"
    },
    swappables: [
      { name: "State Gallery of Art", meta: "Modern Indian Art • 1.5 km away • Free", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 1.0 hr", hours: "🟢 Open Now • Closes 7:00 PM", image: "assets/places/state-art-gallery.jpg" },
      { name: "Inorbit Mall Lake Terrace", meta: "Retail & Overlook Boardwalk • 800m away", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 1.5 hrs", hours: "🟢 Open Now • Closes 10:00 PM", image: "assets/places/inorbit-mall.jpg" },
      { name: "Cyber Gateway Tech Plaza", meta: "Iconic Tech Hub Gateway • 600m away", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 30 mins", hours: "🟢 Open Now • Open 24 Hours", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80" }
    ]
  },
  4: {
    dayNum: 4,
    name: "Hussainsagar Cultural Loop",
    clusterName: "Hussainsagar Cultural Belt",
    subtitle: "Hussainsagar & Cultural Belt • 2.0 km Cluster",
    stops: [
      {
        id: "day4-stop1",
        name: "Hussain Sagar Lake & Buddha Statue",
        image: "assets/places/hussain-sagar-lake.jpg",
        entry: "🎫 ₹20 Boat Ride",
        dwell: "🕒 Dwell: 1.5 hrs",
        status: "🟢 Open Now • Closes 8:30 PM",
        skipped: false,
        foodBreak: {
          title: "Feeling Hungry? (Within 500m)",
          options: [
            { name: "Eat Street Tank Bund", price: "₹80 – ₹160", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Lakefront Street Snacks & Pav Bhaji" },
            { name: "Paradise Secunderabad", price: "₹140 – ₹250", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Flagship Hyderabadi Dum Biryani" }
          ]
        }
      },
      {
        id: "day4-stop2",
        name: "Birla Mandir & Planetarium",
        image: "assets/places/birla-mandir.jpg",
        entry: "🎫 Free Entry",
        dwell: "🕒 Dwell: 1.5 hrs",
        status: "🟢 Open Now • Closes 9:00 PM",
        skipped: false,
        foodBreak: {
          title: "Feeling Hungry? (Within 500m)",
          options: [
            { name: "Minerva Coffee Shop", price: "₹100 – ₹200", img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=150&q=80", desc: "Crispy Medu Vada & Filter Coffee" },
            { name: "Taj Mahal Hotel Abids", price: "₹90 – ₹180", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=150&q=80", desc: "Classic South Indian Thali & Sweets" }
          ]
        }
      },
      {
        id: "day4-stop3",
        name: "Lumbini Park & Musical Fountain",
        image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=400&q=80",
        entry: "🎫 ₹20 Entry",
        dwell: "🕒 Dwell: 1.5 hrs",
        status: "🟢 Open Now • Closes 9:00 PM",
        skipped: false,
        foodBreak: {
          title: "Feeling Hungry? (Within 500m)",
          options: [
            { name: "Waterfront Lake Lounge", price: "₹250 – ₹500", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=150&q=80", desc: "Scenic Lakeside Indian & Continental" },
            { name: "Ohri's Gufaa", price: "₹220 – ₹450", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Themed Cave Dining & Mughlai Delicacies" }
          ]
        }
      }
    ],
    nextStop: {
      name: "Birla Mandir & Planetarium",
      eta: "~ 10 min away • 2.0 km",
      image: "assets/places/birla-mandir.jpg"
    },
    swappables: [
      { name: "Sanjeevaiah Park", meta: "Lakeside Rose & Rock Gardens • 1 km away", entry: "🎫 ₹20 Entry", dwell: "🕒 Dwell: 1.0 hr", hours: "🟢 Open Now • Closes 7:00 PM", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=400&q=80" },
      { name: "B.M. Birla Science Museum", meta: "Interactive Science & Dinosaur Fossils", entry: "🎫 ₹50 Entry", dwell: "🕒 Dwell: 2.0 hrs", hours: "🟢 Open Now • Closes 8:00 PM", image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=400&q=80" },
      { name: "Necklace Road Promenade", meta: "Open Waterfront Boulevard • 500m away", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 1.0 hr", hours: "🟢 Open Now • Open 24 Hours", image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=400&q=80" }
    ]
  }
};

// Deep copy of active itinerary state for live mutations (reorder, swap, skip)
let activeItineraryState = JSON.parse(JSON.stringify(ITINERARY_DAYS_DATA));

document.addEventListener("DOMContentLoaded", () => {
  setupScreenNavigation();
  setupDestinationAutocomplete();
  setupBudgetAccordions();
  setupDynamicAndExperience();
  setupBottomTabsNavigation();
  setupEmergencySOS();
  setupItineraryInteractions();
  setupStaysScreen();
  setupExperienceExplorer();
  startHeroBgSlideshow();
  initCalendar();

  // Render Day 1 and default Solo budget stays
  renderItineraryDay(1);
  renderCuratedStays("Solo", "budget-friendly");
});

// --------------------------------------------------------------------------
// 1. Master Screen Routing Engine
// --------------------------------------------------------------------------
function validatePlanTripForm() {
  const destVal = document.getElementById("input-destination-city")?.value?.trim() || "";
  const arrText = document.getElementById("label-arrival-date")?.textContent?.trim() || "";
  const retText = document.getElementById("label-return-date")?.textContent?.trim() || "";
  const hasDates = hasConfirmedTripDates && arrText && arrText !== "Arrival Date" && retText && retText !== "Return Date";
  const hasDynamic = Boolean(document.querySelector(".dynamic-option-card.active"));
  const hasBudget = hasSelectedBudget && Boolean(document.querySelector(".subrange-tier-item.selected"));
  const hasExperience = Boolean(document.querySelector(".experience-card-illustrated.active"));

  if (!destVal || !hasDates || !hasDynamic || !hasBudget || !hasExperience) {
    openModal("modal-details-required");
    return false;
  }

  return true;
}

function setupScreenNavigation() {
  // Screen 1.0 (Dashboard) actions
  document.getElementById("btn-open-itinerary-home")?.addEventListener("click", () => {
    switchAppScreen("screen-itinerary");
    setActiveBottomTab("itinerary");
    renderItineraryDay(currentActiveDay);
  });

  document.getElementById("banner-plan-new-trip-promo")?.addEventListener("click", () => {
    switchAppScreen("screen-plan-trip");
  });

  // Screen 2.0 (Plan a New Trip) back action
  document.getElementById("btn-back-plan-to-home")?.addEventListener("click", () => {
    switchAppScreen("screen-dashboard");
    setActiveBottomTab("home");
  });

  // Screen 2.0 Generate CTA (Intelligent Dynamic Generator)
  document.getElementById("btn-generate-plan-submit")?.addEventListener("click", () => {
    if (!validatePlanTripForm()) {
      return;
    }

    // 1. Synchronize live user selections from Screen 2.0
    const dynamicCard = document.querySelector(".dynamic-option-card.active");
    if (dynamicCard) currentPlanDynamic = normalizeTravelDynamic(dynamicCard.dataset.dyn);

    const selectedSub = document.querySelector(".subrange-tier-item.selected");
    const openBudgetCard = selectedSub ? selectedSub.closest(".budget-tier-expand-card") : (document.querySelector(".budget-tier-expand-card.open") || document.querySelector(".budget-tier-expand-card"));
    if (openBudgetCard) currentPlanBudgetTier = normalizeBudgetTier(openBudgetCard.dataset.tier);

    const durationDays = Math.min(4, Math.max(1, Math.round((calReturnDate - calArrivalDate) / (1000 * 60 * 60 * 24)) + 1));
    activePlanDuration = durationDays;

    // Immediately pre-render Curated Stays to reflect dynamic & budget
    renderCuratedStays(currentPlanDynamic, currentPlanBudgetTier);

    if (activeExperienceChoice === "1st-timer") {
      generateIntelligentItinerary();
    } else {
      switchAppScreen("screen-experience-explorer");
      setActiveBottomTab("explore");
    }
  });

  // Screen 3.0 View Stays Banner (leads into Screen 4.0)
  document.getElementById("banner-view-stays-card")?.addEventListener("click", () => {
    renderCuratedStays(currentPlanDynamic, currentPlanBudgetTier);
    switchAppScreen("screen-stays");
  });

  // Screen 4.0 Back button (leads back to Screen 3.0)
  document.getElementById("btn-stays-back")?.addEventListener("click", () => {
    switchAppScreen("screen-itinerary");
    setActiveBottomTab("itinerary");
  });

  // Screen 5.0 Back button (leads back to Screen 2.0)
  document.getElementById("btn-back-exp-to-plan")?.addEventListener("click", () => {
    switchAppScreen("screen-plan-trip");
  });

  // Screen 6.0 (Saved Itinerary) Navigation
  document.getElementById("btn-back-saved-to-home")?.addEventListener("click", () => {
    switchAppScreen("screen-dashboard");
    setActiveBottomTab("home");
  });

  document.getElementById("btn-launch-live-itin-from-saved")?.addEventListener("click", () => {
    switchAppScreen("screen-itinerary");
    setActiveBottomTab("itinerary");
    renderItineraryDay(1);
  });
}

function switchAppScreen(screenId) {
  document.querySelectorAll(".app-screen").forEach(s => s.classList.remove("active"));
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add("active");
  }

  const viewport = document.getElementById("app-viewport");
  if (viewport) viewport.scrollTop = 0;
}

// --------------------------------------------------------------------------
// 2. Section 1: Destination Autocomplete
// --------------------------------------------------------------------------
function setupDestinationAutocomplete() {
  const input = document.getElementById("input-destination-city");
  const dropdown = document.getElementById("dropdown-city-autocomplete");

  input?.addEventListener("focus", () => {
    dropdown?.classList.add("show");
  });

  input?.addEventListener("input", (e) => {
    const val = e.target.value.toLowerCase().trim();
    dropdown?.classList.add("show");
    const items = dropdown?.querySelectorAll(".autocomplete-item");
    items?.forEach(item => {
      const cityText = item.dataset.city.toLowerCase();
      item.style.display = cityText.includes(val) ? "block" : "none";
    });
  });

  dropdown?.querySelectorAll(".autocomplete-item").forEach(item => {
    item.addEventListener("click", () => {
      if (input) input.value = item.dataset.city;
      dropdown.classList.remove("show");
      const currentLoc = document.getElementById("current-location-label");
      if (currentLoc) currentLoc.textContent = item.dataset.city;
    });
  });

  document.addEventListener("click", (e) => {
    if (!input?.contains(e.target) && !dropdown?.contains(e.target)) {
      dropdown?.classList.remove("show");
    }
  });
}

window.selectDestinationQuick = function(cityName) {
  const input = document.getElementById("input-destination-city");
  if (input) input.value = cityName;
  const currentLoc = document.getElementById("current-location-label");
  if (currentLoc) currentLoc.textContent = cityName;
  switchAppScreen("screen-plan-trip");
};

// --------------------------------------------------------------------------
// 3. Section 2: Interactive Pop-up Calendar Engine (Date, Month, Year)
// --------------------------------------------------------------------------
const MONTH_NAMES_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDateDisplay(d) {
  if (!d) return "";
  const day = d.getDate();
  const month = MONTH_NAMES_SHORT[d.getMonth()];
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
}

function initCalendar() {
  const mSelect = document.getElementById("cal-month-select");
  const ySelect = document.getElementById("cal-year-select");
  if (mSelect) mSelect.value = calViewMonth;
  if (ySelect) ySelect.value = calViewYear;
  updateCalendarTabLabels();
  renderCalendarDays();
}

function updateCalendarTabLabels() {
  const arrVal = document.getElementById("cal-tab-arrival-val");
  const retVal = document.getElementById("cal-tab-return-val");
  if (arrVal) arrVal.textContent = formatDateDisplay(calArrivalDate);
  if (retVal) retVal.textContent = formatDateDisplay(calReturnDate);
  
  const diffDays = Math.max(1, Math.round((calReturnDate - calArrivalDate) / (1000 * 60 * 60 * 24)) + 1);
  const nights = Math.max(0, diffDays - 1);
  const durPreview = document.getElementById("cal-duration-preview-text");
  if (durPreview) {
    durPreview.textContent = `🗓️ Trip Duration: ${diffDays} Days (${nights} ${nights === 1 ? 'Night' : 'Nights'})`;
  }
}

window.openDateModal = function(targetType) {
  activeCalTarget = targetType;
  const targetDate = targetType === "arrival" ? calArrivalDate : calReturnDate;
  calViewMonth = targetDate.getMonth();
  calViewYear = targetDate.getFullYear();
  
  const mSelect = document.getElementById("cal-month-select");
  const ySelect = document.getElementById("cal-year-select");
  if (mSelect) mSelect.value = calViewMonth;
  if (ySelect) ySelect.value = calViewYear;
  
  switchCalendarTarget(targetType);
  openModal("modal-date-picker");
};

window.switchCalendarTarget = function(targetType) {
  activeCalTarget = targetType;
  document.getElementById("tab-cal-arrival")?.classList.toggle("active", targetType === "arrival");
  document.getElementById("tab-cal-return")?.classList.toggle("active", targetType === "return");
  const modalTitle = document.getElementById("modal-date-title");
  if (modalTitle) {
    modalTitle.textContent = targetType === "arrival" ? "Select Arrival Date" : "Select Return Date";
  }
  renderCalendarDays();
};

window.navCalendarMonth = function(delta) {
  calViewMonth += delta;
  if (calViewMonth > 11) {
    calViewMonth = 0;
    calViewYear++;
  } else if (calViewMonth < 0) {
    calViewMonth = 11;
    calViewYear--;
  }
  const mSelect = document.getElementById("cal-month-select");
  const ySelect = document.getElementById("cal-year-select");
  if (mSelect) mSelect.value = calViewMonth;
  if (ySelect) ySelect.value = calViewYear;
  renderCalendarDays();
};

window.onCalendarDropdownChange = function() {
  const mSelect = document.getElementById("cal-month-select");
  const ySelect = document.getElementById("cal-year-select");
  if (mSelect) calViewMonth = parseInt(mSelect.value, 10);
  if (ySelect) calViewYear = parseInt(ySelect.value, 10);
  renderCalendarDays();
};

function renderCalendarDays() {
  const grid = document.getElementById("calendar-days-grid");
  if (!grid) return;
  grid.innerHTML = "";

  const firstDayIndex = new Date(calViewYear, calViewMonth, 1).getDay();
  const totalDaysInMonth = new Date(calViewYear, calViewMonth + 1, 0).getDate();
  const prevMonthDays = new Date(calViewYear, calViewMonth, 0).getDate();

  // Previous month padding days
  for (let i = firstDayIndex - 1; i >= 0; i--) {
    const dayNum = prevMonthDays - i;
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "cal-day-cell other-month";
    cell.textContent = dayNum;
    grid.appendChild(cell);
  }

  // Current month days
  const now = new Date();
  const todayTime = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const arrTime = new Date(calArrivalDate.getFullYear(), calArrivalDate.getMonth(), calArrivalDate.getDate()).getTime();
  const retTime = new Date(calReturnDate.getFullYear(), calReturnDate.getMonth(), calReturnDate.getDate()).getTime();

  for (let day = 1; day <= totalDaysInMonth; day++) {
    const currentCellDate = new Date(calViewYear, calViewMonth, day);
    const cellTime = currentCellDate.getTime();
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "cal-day-cell";
    cell.textContent = day;

    const isPastDate = cellTime < todayTime;
    if (isPastDate) {
      cell.classList.add("past-date");
      cell.disabled = true;
      cell.setAttribute("aria-disabled", "true");
    } else {
      const isArrival = cellTime === arrTime;
      const isReturn = cellTime === retTime;
      const inRange = cellTime > arrTime && cellTime < retTime;

      if (isArrival) cell.classList.add("selected-arrival");
      if (isReturn) cell.classList.add("selected-return");
      if (inRange) cell.classList.add("in-range");

      cell.addEventListener("click", () => {
        if (activeCalTarget === "arrival") {
          calArrivalDate = currentCellDate;
          if (calReturnDate.getTime() <= calArrivalDate.getTime()) {
            calReturnDate = new Date(calArrivalDate.getTime() + 86400000 * 3); // 4 days trip
          }
          // Auto-switch to Return tab for smooth workflow
          switchCalendarTarget("return");
        } else {
          if (currentCellDate.getTime() < calArrivalDate.getTime()) {
            calArrivalDate = currentCellDate;
            switchCalendarTarget("return");
          } else {
            calReturnDate = currentCellDate;
          }
        }
        updateCalendarTabLabels();
        renderCalendarDays();
      });
    }

    grid.appendChild(cell);
  }

  // Next month padding days to fill grid row
  const totalRendered = firstDayIndex + totalDaysInMonth;
  const nextMonthPadding = (7 - (totalRendered % 7)) % 7;
  for (let n = 1; n <= nextMonthPadding; n++) {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "cal-day-cell other-month";
    cell.textContent = n;
    grid.appendChild(cell);
  }

  updateCalendarTabLabels();
}

window.openLiveTripMap = function() {
  openModal("modal-live-map");
  const statusEl = document.getElementById("live-map-status");
  const canvasEl = document.getElementById("live-map-canvas");
  const listEl = document.getElementById("live-map-list");
  if (!canvasEl || !listEl) return;

  const PLACE_COORDS = {
    "Charminar": [17.3616, 78.4747],
    "Charminar & Laad Bazaar": [17.3616, 78.4747],
    "Charminar & Clock Tower": [17.3616, 78.4747],
    "Laad Bazaar": [17.3612, 78.4735],
    "Chowmahalla Palace": [17.3578, 78.4717],
    "Chowmahalla Palace Gardens": [17.3578, 78.4717],
    "Chowmahalla Palace & Vintage Cars": [17.3578, 78.4717],
    "Mecca Masjid": [17.3604, 78.4736],
    "Salar Jung Museum": [17.3714, 78.4804],
    "Golconda Fort": [17.3833, 78.4011],
    "Qutb Shahi Tombs": [17.3949, 78.3967],
    "Taramati Baradari": [17.3752, 78.3746],
    "Durgam Cheruvu Lake": [17.4293, 78.3879],
    "Durgam Cheruvu & Cable Bridge": [17.4293, 78.3879],
    "Shilparamam": [17.4526, 78.3787],
    "Shilparamam Arts Village": [17.4526, 78.3787],
    "Raidurg Skywalk": [17.4422, 78.3772],
    "Hussain Sagar Lake": [17.4239, 78.4738],
    "Hussain Sagar Lake & Buddha Statue": [17.4156, 78.4750],
    "Birla Mandir": [17.4062, 78.4691],
    "Birla Mandir & Planetarium": [17.4062, 78.4691],
    "Maula Ali Hill": [17.4639, 78.5625],
    "Paigah Tombs": [17.3426, 78.5015],
    "Ramoji Film City": [17.2543, 78.6808]
  };

  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function renderMapWithOrigin(userLat, userLon, isLive, selectedDay = 1) {
    if (statusEl) {
      statusEl.textContent = isLive
        ? `Live GPS (${userLat.toFixed(3)}, ${userLon.toFixed(3)})`
        : "Showing distances from Hyderabad Center";
    }

    const totalDays = Math.min(4, Math.max(1, activePlanDuration || 3));
    const dayTabsEl = document.getElementById("live-map-day-tabs");
    if (dayTabsEl) {
      dayTabsEl.innerHTML = "";
      for (let d = 1; d <= totalDays; d++) {
        const btn = document.createElement("button");
        btn.type = "button";
        const isActive = d === selectedDay;
        btn.textContent = `Day ${d}`;
        btn.style.cssText = `padding:5px 12px; border-radius:999px; font-family:var(--font-inter); font-size:11.5px; font-weight:${isActive ? "700" : "400"}; border:1px solid ${isActive ? "#E96830" : "#EFD9C7"}; background:${isActive ? "#E96830" : "#FFF5EA"}; color:${isActive ? "#FFFFFF" : "#34333A"}; cursor:pointer; white-space:nowrap;`;
        btn.addEventListener("click", () => renderMapWithOrigin(userLat, userLon, isLive, d));
        dayTabsEl.appendChild(btn);
      }
    }

    const stops = [];
    const seen = new Set();
    const dayData = activeItineraryState[selectedDay];
    if (dayData && dayData.stops) {
      dayData.stops.forEach(s => {
        if (!s.skipped && !seen.has(s.name)) {
          seen.add(s.name);
          const coords = PLACE_COORDS[s.name] || PLACE_COORDS[s.name.split("&")[0].trim()] || [17.3850 + (stops.length * 0.01), 78.4867 + (stops.length * 0.01)];
          const distKm = haversineKm(userLat, userLon, coords[0], coords[1]);
          stops.push({ name: s.name, lat: coords[0], lon: coords[1], distKm });
        }
      });
    }

    const allLats = [userLat, ...stops.map(s => s.lat)];
    const allLons = [userLon, ...stops.map(s => s.lon)];
    const minLat = Math.min(...allLats) - 0.015;
    const maxLat = Math.max(...allLats) + 0.015;
    const minLon = Math.min(...allLons) - 0.015;
    const maxLon = Math.max(...allLons) + 0.015;

    const toX = lon => 14 + ((lon - minLon) / Math.max(0.001, maxLon - minLon)) * 72;
    const toY = lat => 84 - ((lat - minLat) / Math.max(0.001, maxLat - minLat)) * 68;

    const ux = toX(userLon);
    const uy = toY(userLat);

    let pinsHtml = `<div class="live-map-pin-wrap" style="position:absolute; left:${ux}%; top:${uy}%; transform:translate(-50%,-100%); z-index:4; cursor:pointer;" onclick="this.querySelector('.live-map-pin-label').classList.toggle('visible')">
      <span class="live-map-pin-label visible" style="position:absolute; bottom:100%; left:50%; transform:translateX(-50%); margin-bottom:3px; background:#20263B; color:#FFF; font-family:var(--font-inter); font-size:9.5px; font-weight:700; padding:2px 6px; border-radius:6px; white-space:nowrap; box-shadow:0 2px 6px rgba(0,0,0,0.18);">You</span>
      <svg width="22" height="28" viewBox="0 0 24 30" fill="none"><path d="M12 0C5.37 0 0 5.37 0 12c0 8.25 12 18 12 18s12-9.75 12-18c0-6.63-5.37-12-12-12z" fill="#E96830"/><circle cx="12" cy="11.5" r="4.2" fill="#FFFFFF"/></svg>
    </div>`;

    stops.forEach(s => {
      const px = toX(s.lon);
      const py = toY(s.lat);
      pinsHtml += `<button type="button" class="live-map-pin-btn" style="position:absolute; left:${px}%; top:${py}%; transform:translate(-50%,-100%); z-index:3; background:none; border:none; padding:0; cursor:pointer;" title="${s.name}">
        <span class="live-map-pin-label" style="display:none; position:absolute; bottom:100%; left:50%; transform:translateX(-50%); margin-bottom:3px; background:#FFF5EA; color:#20263B; border:1px solid #B85C36; font-family:var(--font-inter); font-size:9.5px; font-weight:700; padding:2px 7px; border-radius:6px; white-space:nowrap; box-shadow:0 2px 6px rgba(0,0,0,0.14);">${s.name}</span>
        <svg width="20" height="26" viewBox="0 0 24 30" fill="none"><path d="M12 0C5.37 0 0 5.37 0 12c0 8.25 12 18 12 18s12-9.75 12-18c0-6.63-5.37-12-12-12z" fill="#B85C36"/><circle cx="12" cy="11.5" r="4.2" fill="#FFFFFF"/></svg>
      </button>`;
    });

    canvasEl.innerHTML = pinsHtml;

    canvasEl.querySelectorAll(".live-map-pin-btn").forEach(pin => {
      pin.addEventListener("click", e => {
        e.stopPropagation();
        const label = pin.querySelector(".live-map-pin-label");
        const isShown = label.style.display === "block";
        canvasEl.querySelectorAll(".live-map-pin-btn .live-map-pin-label").forEach(l => l.style.display = "none");
        label.style.display = isShown ? "none" : "block";
      });
    });

    listEl.innerHTML = stops.map(s => {
      const distLabel = s.distKm < 1 ? `${Math.round(s.distKm * 1000)} m away` : `${s.distKm.toFixed(1)} km away`;
      return `<div style="display:flex; justify-content:space-between; align-items:center; background:#FFF5EA; border:1px solid #EFD9C7; border-radius:10px; padding:7px 10px;">
        <span style="font-family:var(--font-inter); font-size:12px; font-weight:600; color:#20263B;">${s.name}</span>
        <span style="font-family:var(--font-inter); font-size:11px; font-weight:700; color:#B85C36;">${distLabel}</span>
      </div>`;
    }).join("");
  }

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      pos => renderMapWithOrigin(pos.coords.latitude, pos.coords.longitude, true),
      () => renderMapWithOrigin(17.3850, 78.4867, false),
      { timeout: 4000 }
    );
  } else {
    renderMapWithOrigin(17.3850, 78.4867, false);
  }
};

window.confirmCalendarDates = function() {
  document.getElementById("label-arrival-date").textContent = formatDateDisplay(calArrivalDate);
  document.getElementById("label-return-date").textContent = formatDateDisplay(calReturnDate);
  hasConfirmedTripDates = true;
  activePlanDuration = Math.min(4, Math.max(1, Math.round((calReturnDate - calArrivalDate) / (1000 * 60 * 60 * 24)) + 1));
  renderCuratedStays(currentPlanDynamic, currentPlanBudgetTier);
  closeModal("modal-date-picker");
};

// --------------------------------------------------------------------------
// 3b. Background Slideshow Controller (Screen 2.0 Hero)
// --------------------------------------------------------------------------
function startHeroBgSlideshow() {
  const slides = document.querySelectorAll("#plan-bg-slideshow .plan-bg-slide");
  if (!slides || slides.length === 0) return;
  let currentSlide = 0;
  setInterval(() => {
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("active");
  }, 4000);
}

// --------------------------------------------------------------------------
// 4. Section 3 & 5: Dynamic and Experience Selection
// --------------------------------------------------------------------------
function setupDynamicAndExperience() {
  // Travel Dynamic Segmented Pills
  document.querySelectorAll(".dynamic-option-card").forEach(card => {
    card.addEventListener("click", () => {
      document.querySelectorAll(".dynamic-option-card").forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      currentPlanDynamic = normalizeTravelDynamic(card.dataset.dyn);
      renderCuratedStays(currentPlanDynamic, currentPlanBudgetTier);
    });
  });

  // Experience Choice Illustrated Cards
  document.querySelectorAll(".experience-card-illustrated").forEach(card => {
    card.addEventListener("click", () => {
      document.querySelectorAll(".experience-card-illustrated").forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      activeExperienceChoice = card.dataset.exp;
    });
  });
}

// --------------------------------------------------------------------------
// 5. Section 4: Budget Range Accordion Logic
// --------------------------------------------------------------------------
function setupBudgetAccordions() {
  document.querySelectorAll(".budget-tier-expand-card").forEach(card => {
    const bar = card.querySelector(".budget-tier-bar");
    bar?.addEventListener("click", () => {
      const isOpen = card.classList.contains("open");
      document.querySelectorAll(".budget-tier-expand-card").forEach(c => c.classList.remove("open"));
      if (!isOpen) {
        card.classList.add("open");
        currentPlanBudgetTier = normalizeBudgetTier(card.dataset.tier);
        // Auto-select first subrange in this card if none selected
        if (!card.querySelector(".subrange-tier-item.selected")) {
          document.querySelectorAll(".subrange-tier-item").forEach(i => i.classList.remove("selected"));
          const firstSub = card.querySelector(".subrange-tier-item");
          if (firstSub) firstSub.classList.add("selected");
        }
        hasSelectedBudget = true;
        renderCuratedStays(currentPlanDynamic, currentPlanBudgetTier);
      }
    });

    card.querySelectorAll(".subrange-tier-item").forEach(item => {
      item.addEventListener("click", (e) => {
        e.stopPropagation();
        document.querySelectorAll(".subrange-tier-item").forEach(i => i.classList.remove("selected"));
        item.classList.add("selected");
        document.querySelectorAll(".budget-tier-expand-card").forEach(c => c.classList.remove("open"));
        card.classList.add("open");
        currentPlanBudgetTier = normalizeBudgetTier(card.dataset.tier);
        hasSelectedBudget = true;
        renderCuratedStays(currentPlanDynamic, currentPlanBudgetTier);
      });
    });
  });
}

// --------------------------------------------------------------------------
// 6. Bottom Navigation Tabs
// --------------------------------------------------------------------------
function setupBottomTabsNavigation() {
  document.querySelectorAll(".tab-btn").forEach(tab => {
    tab.addEventListener("click", () => {
      const navTarget = tab.dataset.nav;
      setActiveBottomTab(navTarget);

      if (navTarget === "home") {
        switchAppScreen("screen-dashboard");
      } else if (navTarget === "itinerary") {
        switchAppScreen("screen-itinerary");
        renderItineraryDay(currentActiveDay);
      } else if (navTarget === "saved") {
        switchAppScreen("screen-saved-itinerary");
        renderSavedItinerary();
      }
    });
  });
}

function setActiveBottomTab(navName) {
  document.querySelectorAll(".tab-btn").forEach(tab => {
    tab.classList.toggle("active", tab.dataset.nav === navName);
  });
}

// --------------------------------------------------------------------------
// 7. Modals, Overlays & General Helpers
// --------------------------------------------------------------------------
function setupEmergencySOS() {
  document.getElementById("btn-top-sos")?.addEventListener("click", () => {
    openModal("modal-sos-overlay");
  });
}

window.openModal = function(id) {
  const m = document.getElementById(id);
  if (m) m.classList.add("active");
};

window.closeModal = function(id) {
  const m = document.getElementById(id);
  if (m) m.classList.remove("active");
};

// --------------------------------------------------------------------------
// 7b. Dynamic Itinerary & Stays Intelligent Synthesizer
// --------------------------------------------------------------------------
function generateIntelligentItinerary() {
  const dynamicCard = document.querySelector(".dynamic-option-card.active");
  const travelDynamic = normalizeTravelDynamic(dynamicCard ? dynamicCard.dataset.dyn : currentPlanDynamic);

  const selectedSub = document.querySelector(".subrange-tier-item.selected");
  const openBudgetCard = selectedSub ? selectedSub.closest(".budget-tier-expand-card") : (document.querySelector(".budget-tier-expand-card.open") || document.querySelector(".budget-tier-expand-card"));
  const budgetTier = normalizeBudgetTier(openBudgetCard ? openBudgetCard.dataset.tier : currentPlanBudgetTier);

  const durationDays = Math.min(4, Math.max(1, Math.round((calReturnDate - calArrivalDate) / (1000 * 60 * 60 * 24)) + 1));
  activePlanDuration = durationDays;
  currentPlanDynamic = travelDynamic;
  currentPlanBudgetTier = budgetTier;

  // Build tailor-made days data based on travelDynamic and budgetTier
  activeItineraryState = buildCustomItinerary(travelDynamic, budgetTier, durationDays);

  // Keep View Stays banner subtitle clean as per design reference
  const staysSub = document.getElementById("view-stays-banner-subtitle");
  if (staysSub) {
    staysSub.textContent = "Find the best stays nearby";
  }

  // Render Curated Stays dynamically proportionate to user's daily budget & dynamic & duration
  renderCuratedStays(currentPlanDynamic, currentPlanBudgetTier);

  // Update Screen 1.0 (Dashboard Ongoing Trip)
  const homeOngoingTitle = document.querySelector(".ongoing-trip-title");
  if (homeOngoingTitle) {
    homeOngoingTitle.textContent = `Day 1: ${activeItineraryState[1].clusterName} (${travelDynamic})`;
  }

  // Switch to Screen 3.0 and render Day 1
  switchAppScreen("screen-itinerary");
  setActiveBottomTab("itinerary");
  renderItineraryDay(1);
}

// Master Featured Stays Exactly Matching Reference Screen 4.0 (media_1795496755533_35d05810.jpg)
const FEATURED_STAYS_REFERENCE = [
  {
    name: "Zostel Hyderabad",
    location: "Old City, Abids • 2.2 km from Charminar",
    rating: "4.6",
    amenities: ["🛏️ Dorms & Rooms", "📶 Free Wi-Fi", "🍽️ Cafe On-Site", "🍃 Eco-Friendly"],
    price: "₹799",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80",
    tier: "budget"
  },
  {
    name: "Hotel Name",
    location: "Hitech City • 4.4 km from Charminar",
    rating: "4.4",
    amenities: ["❄️ AC Rooms", "🏊 Swimming Pool", "🍽️ In-Room Dining", "📶 Free Wi-Fi"],
    price: "₹1,999",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
    tier: "premium"
  },
  {
    name: "Taj Falaknuma Palace",
    location: "Falaknuma • 7.1 km from Charminar",
    rating: "4.8",
    amenities: ["👑 Luxury Stay", "🏛️ Heritage Property", "🍽️ Fine Dining", "💆 Spa & Wellness"],
    price: "₹12,999",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80",
    tier: "exclusive"
  }
];

function getAmenitySvg(text) {
  const t = text.toLowerCase();
  if (t.includes("wi-fi") || t.includes("wifi") || t.includes("internet")) {
    return `<svg class="amenity-svg-icon" viewBox="0 0 24 24" width="12" height="12" fill="#A8A09A" aria-hidden="true"><path d="M12 4c-4.97 0-9.49 2.02-12.73 5.27l2.12 2.12C4.1 8.67 7.84 7 12 7s7.9 1.67 10.61 4.39l2.12-2.12C21.49 6.02 16.97 4 12 4zm0 6c-3.31 0-6.32 1.35-8.49 3.51l2.12 2.12C7.26 14.01 9.49 13 12 13s4.74 1.01 6.37 2.63l2.12-2.12C18.32 11.35 15.31 10 12 10zm0 6c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>`;
  } else if (t.includes("cafe") || t.includes("chai") || t.includes("tea") || t.includes("coffee") || t.includes("espresso")) {
    return `<svg class="amenity-svg-icon" viewBox="0 0 24 24" width="12" height="12" fill="#A8A09A" aria-hidden="true"><path d="M20 3H4v10c0 2.21 1.79 4 4 4h6c2.21 0 4-1.79 4-4v-3h2c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 5h-2V5h2v3zM2 21h18v-2H2v2z"/></svg>`;
  } else if (t.includes("eco") || t.includes("green") || t.includes("garden") || t.includes("courtyard") || t.includes("nature") || t.includes("lawn")) {
    return `<svg class="amenity-svg-icon" viewBox="0 0 24 24" width="12" height="12" fill="#A8A09A" aria-hidden="true"><path d="M12.44 2.56a1 1 0 0 0-1.07-.23C6.73 4.15 3.5 8.78 3.5 14c0 4.69 3.81 8.5 8.5 8.5 5.22 0 9.85-3.23 11.67-7.87a1 1 0 0 0-.23-1.07L12.44 2.56zM12 20.5c-3.59 0-6.5-2.91-6.5-6.5 0-3.32 1.94-6.31 4.93-7.66l9.23 9.23c-1.35 2.99-4.34 4.93-7.66 4.93z"/></svg>`;
  } else if (t.includes("lock") || t.includes("safe") || t.includes("luggage") || t.includes("storage") || t.includes("security")) {
    return `<svg class="amenity-svg-icon" viewBox="0 0 24 24" width="12" height="12" fill="#A8A09A" aria-hidden="true"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm3 10c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/></svg>`;
  } else if (t.includes("ac") || t.includes("climate") || t.includes("air condition")) {
    return `<svg class="amenity-svg-icon" viewBox="0 0 24 24" width="12" height="12" fill="#A8A09A" aria-hidden="true"><path d="M22 11h-4.17l2.58-2.59-1.42-1.41-3.67 3.68c-.23-.27-.51-.5-.83-.68V6.5l2.79-2.79-1.41-1.42L13 5.17V2h-2v3.17L8.12 2.29 6.71 3.71 9.5 6.5v3.5c-.32.18-.6.41-.83.68L5 7 3.59 8.41 6.17 11H2v2h4.17l-2.58 2.59 1.41 1.41 3.68-3.67c.22.26.5.49.82.67v3.5l-2.79 2.79 1.41 1.42L11 18.83V22h2v-3.17l2.88 2.88 1.41-1.41-2.79-2.8v-3.5c.32-.18.6-.41.83-.68l3.67 3.68 1.41-1.41L17.83 13H22v-2z"/></svg>`;
  } else if (t.includes("pool") || t.includes("swim") || t.includes("jacuzzi") || t.includes("plunge")) {
    return `<svg class="amenity-svg-icon" viewBox="0 0 24 24" width="12" height="12" fill="#A8A09A" aria-hidden="true"><path d="M22 18c-1.25 0-2.45-.29-3.53-.84l-.47-.24-.47.24C16.45 17.71 15.25 18 14 18s-2.45-.29-3.53-.84l-.47-.24-.47.24C8.45 17.71 7.25 18 6 18s-2.45-.29-3.53-.84l-.47-.24V14.5l.47.24C3.55 15.29 4.75 15.58 6 15.58s2.45-.29 3.53-.84l.47-.24.47.24c1.08.55 2.28.84 3.53.84v2.42zM12 9c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3z"/></svg>`;
  } else if (t.includes("dining") || t.includes("food") || t.includes("restaurant") || t.includes("bistro") || t.includes("breakfast") || t.includes("kitchen") || t.includes("chef") || t.includes("banquet") || t.includes("brunch") || t.includes("buffet") || t.includes("room service")) {
    return `<svg class="amenity-svg-icon" viewBox="0 0 24 24" width="12" height="12" fill="#A8A09A" aria-hidden="true"><path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/></svg>`;
  } else if (t.includes("spa") || t.includes("wellness") || t.includes("massage")) {
    return `<svg class="amenity-svg-icon" viewBox="0 0 24 24" width="12" height="12" fill="#A8A09A" aria-hidden="true"><path d="M12 2c-1.1 2.3-2.5 5-2.5 7.5 0 2.2 1.1 3.5 2.5 3.5s2.5-1.3 2.5-3.5C14.5 7 13.1 4.3 12 2zm6.2 5.3c-.9 1-2.4 2.2-4.2 3.1 1.2 1.6 1.8 3.1 1.8 4.6 0 2.5-1.6 4-3.8 4s-3.8-1.5-3.8-4c0-1.5.6-3 1.8-4.6-1.8-.9-3.3-2.1-4.2-3.1-1.3 1.8-2 3.9-2 6.1 0 4.4 3.6 8 8 8s8-3.6 8-8c0-2.2-.7-4.3-2-6.1z"/></svg>`;
  } else if (t.includes("parking") || t.includes("car") || t.includes("chauffeur") || t.includes("valet") || t.includes("tour") || t.includes("travel") || t.includes("taxi")) {
    return `<svg class="amenity-svg-icon" viewBox="0 0 24 24" width="12" height="12" fill="#A8A09A" aria-hidden="true"><path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/></svg>`;
  } else if (t.includes("shower") || t.includes("water") || t.includes("bath") || t.includes("geyser")) {
    return `<svg class="amenity-svg-icon" viewBox="0 0 24 24" width="12" height="12" fill="#A8A09A" aria-hidden="true"><path d="M12 2C8.7 2 6 4.7 6 8v1h12V8c0-3.3-2.7-6-6-6zm0 10c-.55 0-1 .45-1 1v7c0 .55.45 1 1 1s1-.45 1-1v-7c0-.55-.45-1-1-1zm-4 2c-.55 0-1 .45-1 1v5c0 .55.45 1 1 1s1-.45 1-1v-5c0-.55-.45-1-1-1zm8 0c-.55 0-1 .45-1 1v5c0 .55.45 1 1 1s1-.45 1-1v-5c0-.55-.45-1-1-1z"/></svg>`;
  } else if (t.includes("royal") || t.includes("luxury") || t.includes("palace") || t.includes("heritage") || t.includes("nizam") || t.includes("king") || t.includes("queen")) {
    return `<svg class="amenity-svg-icon" viewBox="0 0 24 24" width="12" height="12" fill="#A8A09A" aria-hidden="true"><path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .55-.45 1-1 1H6c-.55 0-1-.45-1-1v-1h14v1z"/></svg>`;
  } else if (t.includes("dorm") || t.includes("room") || t.includes("bed") || t.includes("pod") || t.includes("capsule") || t.includes("bunk") || t.includes("suite") || t.includes("unit") || t.includes("stay")) {
    return `<svg class="amenity-svg-icon" viewBox="0 0 24 24" width="12" height="12" fill="#A8A09A" aria-hidden="true"><path d="M20 9.5V7c0-1.1-.9-2-2-2H6c-1.1 0-2 .9-2 2v2.5C2.8 10.1 2 11.2 2 12.5V17h2v2h2v-2h12v2h2v-2h2v-4.5c0-1.3-.8-2.4-2-3zm-11-2.5h3v2H9V7zm4 0h3v2h-3V7zM4 14v-1.5c0-.8.7-1.5 1.5-1.5h13c.8 0 1.5.7 1.5 1.5V14H4z"/></svg>`;
  }
  return `<svg class="amenity-svg-icon" viewBox="0 0 24 24" width="12" height="12" fill="#A8A09A" aria-hidden="true"><circle cx="12" cy="12" r="3.5"/></svg>`;
}

window.renderCuratedStays = function(travelDynamic = currentPlanDynamic, budgetTier = currentPlanBudgetTier) {
  const normDyn = normalizeTravelDynamic(travelDynamic);
  const normTier = normalizeBudgetTier(budgetTier);

  const container = document.getElementById("stays-feed-container");
  if (!container) return;
  container.innerHTML = "";

  // Calculate nights from user's selected trip dates
  const diffDays = Math.round((calReturnDate.getTime() - calArrivalDate.getTime()) / (1000 * 60 * 60 * 24));
  const nights = Math.max(1, diffDays);

  let staysToShow = [];

  // Dynamically populate stays tailored strictly to user's selected budget tier and travel dynamic
  if (normTier === "budget-friendly") {
    const refStay = FEATURED_STAYS_REFERENCE.find(s => s.tier === "budget");
    if (refStay) staysToShow.push(refStay);
    const budgetCatalog = DYNAMIC_STAYS_CATALOG["budget-friendly"]?.[normDyn] || [];
    budgetCatalog.forEach(s => {
      if (!staysToShow.find(item => item.name === s.name)) staysToShow.push(s);
    });
  } else if (normTier === "premium") {
    const refStay = FEATURED_STAYS_REFERENCE.find(s => s.tier === "premium");
    if (refStay) staysToShow.push(refStay);
    const premCatalog = DYNAMIC_STAYS_CATALOG["premium"]?.[normDyn] || [];
    premCatalog.forEach(s => {
      if (!staysToShow.find(item => item.name === s.name)) staysToShow.push(s);
    });
  } else {
    // Luxury / Exclusive
    const refStay = FEATURED_STAYS_REFERENCE.find(s => s.tier === "exclusive");
    if (refStay) staysToShow.push(refStay);
    const luxCatalog = (DYNAMIC_STAYS_CATALOG["luxury"] || DYNAMIC_STAYS_CATALOG["exclusive"])?.[normDyn] || [];
    luxCatalog.forEach(s => {
      if (!staysToShow.find(item => item.name === s.name)) staysToShow.push(s);
    });
  }

  staysToShow.forEach(stay => {
    const card = document.createElement("div");
    card.className = "stay-listing-card";
    card.dataset.stayTier = stay.tier;

    // Clean location: extract primary locality name, strip distances and metro text
    const cleanLocation = (stay.location || "").split("•")[0].trim().replace(/^[📍\s]+/, "");

    // Clean amenities: single-colored #A8A09A vector SVG + label without emoji
    const chipsHtml = stay.amenities.map(a => {
      const cleanLabel = a.replace(/^[^\w\s&–-]+/, '').trim();
      return `<span class="amenity-chip">${getAmenitySvg(cleanLabel)}<span>${cleanLabel}</span></span>`;
    }).join("");

    card.innerHTML = `
      <div class="stay-photo-slider-box">
        <img src="${stay.image}" alt="${stay.name}" class="stay-photo-slider-img" />
        <div class="stay-dots-indicator">
          <span class="stay-dot active"></span>
          <span class="stay-dot"></span>
          <span class="stay-dot"></span>
          <span class="stay-dot"></span>
          <span class="stay-dot"></span>
          <span class="stay-dot"></span>
        </div>
      </div>
      <div class="stay-card-info-col">
        <div class="stay-card-top-row">
          <h2 class="stay-name-title">${stay.name}</h2>
          <div class="stay-rating-badge">★ ${stay.rating}</div>
        </div>
        <div class="stay-location-sub">
          ${cleanLocation}
        </div>
        <div class="stay-amenities-2x2-grid">
          ${chipsHtml}
        </div>
        <div class="stay-footer-row">
          <div class="stay-price-group">
            <div class="stay-price-main-line">
              <span class="stay-price-bold">${stay.price}</span>
              <span class="stay-price-sub"> / night</span>
            </div>
          </div>
          <button class="btn-stay-details-cta" onclick="alert('Viewing verified booking details for ${stay.name} (${stay.price}/night).')">
            View Details →
          </button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
};

function buildCustomItinerary(travelDynamic, budgetTier, durationDays) {
  const normDyn = normalizeTravelDynamic(travelDynamic);
  const normTier = normalizeBudgetTier(budgetTier);
  const result = {};

  // Dining catalog segmented by budget tier
  const diningCatalog = {
    "budget-friendly": {
      d1: [
        { name: "Nimrah Cafe", price: "₹50 – ₹100", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Legendary Irani Chai & Osmania Biscuits" },
        { name: "Hotel Shadab", price: "₹100 – ₹200", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Authentic Hyderabadi Dum Biryani" },
        { name: "Govind Dosa Bandi", price: "₹40 – ₹90", img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=150&q=80", desc: "Butter Tawa Dosa with Podi Chutney" }
      ],
      d2: [
        { name: "Shah Ghouse Golconda", price: "₹120 – ₹220", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Dum Biryani, Mutton Haleem & Chai" },
        { name: "Pista House Tolichowki", price: "₹100 – ₹200", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=150&q=80", desc: "Zafrani Chai, Osmania Biscuits & Snacks" },
        { name: "Baradari Tea Stall", price: "₹40 – ₹80", img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=150&q=80", desc: "Hot Cutting Chai & Mirchi Bajji" }
      ],
      d3: [
        { name: "Chutneys Cyber Towers", price: "₹120 – ₹240", img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=150&q=80", desc: "Steamed Guntur Idli with 6 Chutneys" },
        { name: "Rayalaseema Ruchulu", price: "₹180 – ₹320", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Traditional Andhra Thali & Ragi Sankati" },
        { name: "Cyber Cafe Bandi", price: "₹50 – ₹100", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Filter Coffee & Bun Maska" }
      ],
      d4: [
        { name: "Eat Street Tank Bund", price: "₹80 – ₹160", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Lakefront Street Snacks & Pav Bhaji" },
        { name: "Paradise Secunderabad", price: "₹140 – ₹250", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Flagship Hyderabadi Dum Biryani" },
        { name: "Minerva Coffee Shop", price: "₹100 – ₹200", img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=150&q=80", desc: "Crispy Medu Vada & Filter Coffee" }
      ]
    },
    "premium": {
      d1: [
        { name: "Cafe Niloufer Lounge", price: "₹180 – ₹350", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Special Malai Chai & Mawa Cake" },
        { name: "Jewel of Nizam - The Minar", price: "₹900 – ₹1,800", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Royal Nizami Kebabs & Dum Biryani" },
        { name: "Hameedi Confectioners Heritage", price: "₹150 – ₹300", img: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=150&q=80", desc: "Nizam-favored Jouzi Halwa & Pistachio Sweets" }
      ],
      d2: [
        { name: "4 Seasons Tolichowki", price: "₹350 – ₹650", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Lebanese Kebabs & Mutton Mandi Platter" },
        { name: "Concu Jubilee Hills", price: "₹300 – ₹600", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=150&q=80", desc: "Specialty Coffee & Artisanal French Pastries" },
        { name: "Baradari Heritage Open-Air Cafe", price: "₹200 – ₹450", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Sunset Refreshments & Nizam Appetizers" }
      ],
      d3: [
        { name: "Olive Bistro Lakefront", price: "₹600 – ₹1,200", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=150&q=80", desc: "White-walled Mediterranean Lakeside Dining" },
        { name: "Roastery Coffee House", price: "₹250 – ₹550", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Specialty Cold Brews & Gourmet Bagels" },
        { name: "Farzi Cafe Cyber Hub", price: "₹500 – ₹1,100", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Modern Molecular Indian Gastronomy" }
      ],
      d4: [
        { name: "Waterfront Lake Lounge", price: "₹600 – ₹1,100", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=150&q=80", desc: "Scenic Lakeside Indian & Continental" },
        { name: "Ohri's Gufaa", price: "₹450 – ₹900", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Themed Cave Dining & Mughlai Delicacies" },
        { name: "Sanctuary Bar & Kitchen", price: "₹550 – ₹1,200", img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=150&q=80", desc: "Artisan Mocktails & Modern Heritage Plates" }
      ]
    },
    "luxury": {
      d1: [
        { name: "Adaa at Taj Falaknuma", price: "₹4,500 – ₹8,000", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=150&q=80", desc: "Royal Nizam 6-Course Degustation" },
        { name: "The Jade Room Afternoon Tea", price: "₹3,000 – ₹6,000", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "High Tea Served on Nizam Silverware" },
        { name: "The Golconda Pavilion (ITC)", price: "₹2,500 – ₹5,000", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Handcrafted Deccani Luxury Feast" }
      ],
      d2: [
        { name: "Private Nizam Verandah Dining", price: "₹3,500 – ₹7,000", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Slow-cooked Dum Pukht Biryani by Master Chefs" },
        { name: "Ottimo at ITC Kohenur", price: "₹3,000 – ₹6,000", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=150&q=80", desc: "Pan-Italian Fine Dining & Truffle Risotto" },
        { name: "Skyline Heritage Lounge", price: "₹2,500 – ₹5,500", img: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=150&q=80", desc: "Handcrafted Heritage Elixirs & Sunset View" }
      ],
      d3: [
        { name: "Yi Jing at ITC Kohenur", price: "₹3,500 – ₹6,500", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Contemporary Chinese Tasting Experience" },
        { name: "Falaknuma Champagne Terrace", price: "₹5,000 – ₹10,000", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=150&q=80", desc: "Sunset Reserve Champagne & Nizam Caviar" },
        { name: "Tre-Forni at Park Hyatt", price: "₹3,500 – ₹6,500", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=150&q=80", desc: "Authentic Wood-fired Italian Grills" }
      ],
      d4: [
        { name: "Dakshin at ITC Kakatiya", price: "₹3,500 – ₹7,000", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Grand South Indian Royal Thali Experience" },
        { name: "Aish Fine Dining", price: "₹3,000 – ₹6,000", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=150&q=80", desc: "Historic Nizami Recipes in Palatial Silver Interior" },
        { name: "Glasshouse at Sheraton", price: "₹2,500 – ₹5,000", img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=150&q=80", desc: "Panoramic Sky Dining & Chef's Special Table" }
      ]
    }
  };

  diningCatalog["exclusive"] = diningCatalog["luxury"];
  const diningTier = diningCatalog[normTier] || diningCatalog["budget-friendly"];

  // Base day templates customized by travel dynamic
  for (let d = 1; d <= durationDays; d++) {
    const dKey = `d${d}`;
    const foods = diningTier[dKey] || diningTier.d1;

    if (d === 1) {
      let stops = [];
      if (normDyn === "Solo") {
        stops = [
          { id: "day1-stop1", name: "Charminar & Laad Bazaar", image: "assets/places/charminar.jpg", entry: "🎟️ ₹25 Entry", dwell: "🕒 Dwell: 1.5 hrs", status: "Open Now • Closes 5:30 PM", skipped: false, foodBreak: { title: "Feeling Hungry?", options: [foods[0], foods[1]] } },
          { id: "day1-stop2", name: "Chowmahalla Palace", image: "assets/places/chowmahalla-palace.jpg", entry: "🎟️ ₹100 Entry", dwell: "🕒 Dwell: 2 hrs", status: "Open Now", skipped: false, foodBreak: { title: "Feeling Hungry?", options: [foods[1], foods[2] || foods[0]] } },
          { id: "day1-stop3", name: "Laad Bazaar", image: "assets/places/laad-bazaar.jpg", entry: "🎟️ Free Entry", dwell: "🕒 Dwell: 1 hr", status: "Open Now • Closes 10:00 PM", skipped: false, foodBreak: { title: "Feeling Hungry?", options: [foods[2] || foods[0], foods[1]] } }
        ];
      } else if (normDyn === "Duo") {
        stops = [
          { id: "day1-stop1", name: "Charminar & Clock Tower", image: "assets/places/charminar.jpg", entry: "🎟️ ₹25 Entry", dwell: "🕒 Dwell: 1.5 hrs", status: "Open Now • Closes 5:30 PM", skipped: false, foodBreak: { title: "Feeling Hungry?", options: [foods[0], foods[1]] } },
          { id: "day1-stop2", name: "Chowmahalla Palace Gardens", image: "assets/places/chowmahalla-palace.jpg", entry: "🎟️ ₹100 Entry", dwell: "🕒 Dwell: 2 hrs", status: "Open Now", skipped: false, foodBreak: { title: "Feeling Hungry?", options: [foods[1], foods[2] || foods[0]] } },
          { id: "day1-stop3", name: "Laad Bazaar Sunset Stroll", image: "assets/places/laad-bazaar.jpg", entry: "🎟️ Free Entry", dwell: "🕒 Dwell: 1 hr", status: "Open Now • Closes 10:00 PM", skipped: false, foodBreak: { title: "Feeling Hungry?", options: [foods[2] || foods[0], foods[1]] } }
        ];
      } else {
        stops = [
          { id: "day1-stop1", name: "Chowmahalla Palace & Vintage Cars", image: "assets/places/chowmahalla-palace.jpg", entry: "🎟️ ₹100 Entry", dwell: "🕒 Dwell: 2 hrs", status: "Open Now", skipped: false, foodBreak: { title: "Feeling Hungry?", options: [foods[0], foods[1]] } },
          { id: "day1-stop2", name: "Salar Jung Museum", image: "assets/places/salar-jung-museum.jpg", entry: "🎟️ ₹50 Entry", dwell: "🕒 Dwell: 2.5 hrs", status: "Open Now • Closes 5:00 PM", skipped: false, foodBreak: { title: "Feeling Hungry?", options: [foods[1], foods[2] || foods[0]] } },
          { id: "day1-stop3", name: "Charminar & Laad Bazaar", image: "assets/places/charminar.jpg", entry: "🎟️ ₹25 Entry", dwell: "🕒 Dwell: 1 hr", status: "Open Now • Closes 10:00 PM", skipped: false, foodBreak: { title: "Feeling Hungry?", options: [foods[2] || foods[0], foods[1]] } }
        ];
      }
      result[1] = {
        dayNum: 1,
        name: "Old City Heritage Day",
        clusterName: "Old City Heritage Core",
        subtitle: "Old City Heritage Cluster • 1.8 km Cluster",
        stops: stops,
        nextStop: { name: "Chowmahalla Palace", eta: "~ 10 min away • 850m", image: "assets/places/chowmahalla-palace.jpg" },
        swappables: ITINERARY_DAYS_DATA[1].swappables
      };
    } else if (d === 2) {
      let stops = [];
      if (normDyn === "Solo") {
        stops = [
          { id: "day2-stop1", name: "Golconda Fort Citadel Trek", image: "assets/places/golconda-fort.jpg", entry: "🎫 ₹25 Entry", dwell: "🕒 Dwell: 3.0 hrs", status: "🟢 Open Now • Closes 5:30 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[0], foods[1]] } },
          { id: "day2-stop2", name: "Qutb Shahi Tombs", image: "assets/places/qutb-shahi-tombs.jpg", entry: "🎫 ₹25 Entry", dwell: "🕒 Dwell: 2.0 hrs", status: "🟢 Open Now • Closes 6:30 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[1], foods[2] || foods[0]] } },
          { id: "day2-stop3", name: "Taramati Baradari", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=400&q=80", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 1.5 hrs", status: "🟢 Open Now • Closes 6:00 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[0], foods[2] || foods[1]] } }
        ];
      } else if (normDyn === "Duo") {
        stops = [
          { id: "day2-stop1", name: "Taramati Baradari Sunset Pavilion", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=400&q=80", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 1.5 hrs", status: "🟢 Open Now • Closes 6:00 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[0], foods[1]] } },
          { id: "day2-stop2", name: "Qutb Shahi Tombs Heritage Garden", image: "assets/places/qutb-shahi-tombs.jpg", entry: "🎫 ₹25 Entry", dwell: "🕒 Dwell: 2.0 hrs", status: "🟢 Open Now • Closes 6:30 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[1], foods[2] || foods[0]] } },
          { id: "day2-stop3", name: "Golconda Fort Scenic Outlook", image: "assets/places/golconda-fort.jpg", entry: "🎫 ₹25 Entry", dwell: "🕒 Dwell: 2.0 hrs", status: "🟢 Open Now • Closes 5:30 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[0], foods[2] || foods[1]] } }
        ];
      } else {
        stops = [
          { id: "day2-stop1", name: "Golconda Fort & Royal Tombs", image: "assets/places/golconda-fort.jpg", entry: "🎫 ₹25 Entry", dwell: "🕒 Dwell: 2.5 hrs", status: "🟢 Open Now • Closes 5:30 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[0], foods[1]] } },
          { id: "day2-stop2", name: "Qutb Shahi Tombs Serene Grounds", image: "assets/places/qutb-shahi-tombs.jpg", entry: "🎫 ₹25 Entry", dwell: "🕒 Dwell: 2.0 hrs", status: "🟢 Open Now • Closes 6:30 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[1], foods[2] || foods[0]] } },
          { id: "day2-stop3", name: "Taramati Baradari", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=400&q=80", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 1.5 hrs", status: "🟢 Open Now • Closes 6:00 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[0], foods[2] || foods[1]] } }
        ];
      }
      result[2] = {
        dayNum: 2,
        name: "Western Forts & Royal Tombs",
        clusterName: "Western Fort & Royal Tombs",
        subtitle: "Western Fort & Royal Tombs • 3.2 km Cluster",
        stops: stops,
        nextStop: { name: "Qutb Shahi Tombs", eta: "~ 12 min away • 2.4 km", image: "assets/places/qutb-shahi-tombs.jpg" },
        swappables: ITINERARY_DAYS_DATA[2].swappables
      };
    } else if (d === 3) {
      let stops = [];
      if (normDyn === "Solo") {
        stops = [
          { id: "day3-stop1", name: "Durgam Cheruvu Walkway & Cable Bridge", image: "assets/places/durgam-cheruvu.jpg", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 2.0 hrs", status: "🟢 Open Now • Closes 8:00 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[0], foods[1]] } },
          { id: "day3-stop2", name: "Shilparamam Craft Village", image: "assets/places/shilparamam.jpg", entry: "🎫 ₹60 Entry", dwell: "🕒 Dwell: 2.5 hrs", status: "🟢 Open Now • Closes 8:30 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[1], foods[2] || foods[0]] } },
          { id: "day3-stop3", name: "Raidurg Skywalk & Knowledge City", image: "assets/places/raidurg-skywalk.jpg", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 1.0 hr", status: "🟢 Open Now • Open 24 Hours", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[0], foods[2] || foods[1]] } }
        ];
      } else if (normDyn === "Duo") {
        stops = [
          { id: "day3-stop1", name: "Durgam Cheruvu Lake Promenade", image: "assets/places/durgam-cheruvu.jpg", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 2.0 hrs", status: "🟢 Open Now • Closes 8:00 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[0], foods[1]] } },
          { id: "day3-stop2", name: "Inorbit Lake Terrace", image: "assets/places/inorbit-mall.jpg", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 1.5 hrs", status: "🟢 Open Now • Closes 10:00 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[1], foods[2] || foods[0]] } },
          { id: "day3-stop3", name: "Raidurg Skywalk Illumination", image: "assets/places/raidurg-skywalk.jpg", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 1.0 hr", status: "🟢 Open Now • Open 24 Hours", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[0], foods[2] || foods[1]] } }
        ];
      } else {
        stops = [
          { id: "day3-stop1", name: "Shilparamam Arts & Crafts Village", image: "assets/places/shilparamam.jpg", entry: "🎫 ₹60 Entry", dwell: "🕒 Dwell: 2.5 hrs", status: "🟢 Open Now • Closes 8:30 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[0], foods[1]] } },
          { id: "day3-stop2", name: "Durgam Cheruvu Family Park", image: "assets/places/durgam-cheruvu.jpg", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 2.0 hrs", status: "🟢 Open Now • Closes 8:00 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[1], foods[2] || foods[0]] } },
          { id: "day3-stop3", name: "Raidurg Skywalk & Knowledge City", image: "assets/places/raidurg-skywalk.jpg", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 1.0 hr", status: "🟢 Open Now • Open 24 Hours", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[0], foods[2] || foods[1]] } }
        ];
      }
      result[3] = {
        dayNum: 3,
        name: "Cyberabad Modern Corridor",
        clusterName: "Hitec City Corridor",
        subtitle: "Hitec City & Modern Cyberabad • 2.5 km Cluster",
        stops: stops,
        nextStop: { name: "Shilparamam Arts & Crafts Village", eta: "~ 10 min away • 2.5 km", image: "assets/places/shilparamam.jpg" },
        swappables: ITINERARY_DAYS_DATA[3].swappables
      };
    } else if (d === 4) {
      let stops = [];
      if (normDyn === "Solo") {
        stops = [
          { id: "day4-stop1", name: "Hussain Sagar Lake & Buddha Statue", image: "assets/places/hussain-sagar-lake.jpg", entry: "🎫 ₹20 Boat Ride", dwell: "🕒 Dwell: 1.5 hrs", status: "🟢 Open Now • Closes 8:30 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[0], foods[1]] } },
          { id: "day4-stop2", name: "Birla Mandir & Planetarium", image: "assets/places/birla-mandir.jpg", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 1.5 hrs", status: "🟢 Open Now • Closes 9:00 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[1], foods[2] || foods[0]] } },
          { id: "day4-stop3", name: "Tank Bund Promenade", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=400&q=80", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 1.0 hr", status: "🟢 Open Now • Open 24 Hours", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[0], foods[2] || foods[1]] } }
        ];
      } else if (normDyn === "Duo") {
        stops = [
          { id: "day4-stop1", name: "Hussainsagar Sunset Boat Cruise", image: "assets/places/hussain-sagar-lake.jpg", entry: "🎫 ₹50 Speedboat", dwell: "🕒 Dwell: 1.5 hrs", status: "🟢 Open Now • Closes 8:30 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[0], foods[1]] } },
          { id: "day4-stop2", name: "Lumbini Park Musical Fountain", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=400&q=80", entry: "🎫 ₹20 Entry", dwell: "🕒 Dwell: 1.5 hrs", status: "🟢 Open Now • Closes 9:00 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[1], foods[2] || foods[0]] } },
          { id: "day4-stop3", name: "Birla Mandir Hilltop View", image: "assets/places/birla-mandir.jpg", entry: "🎫 Free Entry", dwell: "🕒 Dwell: 1.5 hrs", status: "🟢 Open Now • Closes 9:00 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[0], foods[2] || foods[1]] } }
        ];
      } else {
        stops = [
          { id: "day4-stop1", name: "Birla Science Museum & Planetarium", image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=400&q=80", entry: "🎫 ₹50 Entry", dwell: "🕒 Dwell: 2.0 hrs", status: "🟢 Open Now • Closes 8:00 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[0], foods[1]] } },
          { id: "day4-stop2", name: "Buddha Statue Lake Boat Ride", image: "assets/places/hussain-sagar-lake.jpg", entry: "🎫 ₹20 Boat Ride", dwell: "🕒 Dwell: 1.5 hrs", status: "🟢 Open Now • Closes 8:30 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[1], foods[2] || foods[0]] } },
          { id: "day4-stop3", name: "Lumbini Park & Laser Show", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=400&q=80", entry: "🎫 ₹20 Entry", dwell: "🕒 Dwell: 1.5 hrs", status: "🟢 Open Now • Closes 9:00 PM", skipped: false, foodBreak: { title: "Feeling Hungry? (Within 500m)", options: [foods[0], foods[2] || foods[1]] } }
        ];
      }
      result[4] = {
        dayNum: 4,
        name: "Hussainsagar Cultural Loop",
        clusterName: "Hussainsagar Cultural Belt",
        subtitle: "Hussainsagar & Cultural Belt • 2.0 km Cluster",
        stops: stops,
        nextStop: { name: "Birla Mandir & Planetarium", eta: "~ 10 min away • 2.0 km", image: "assets/places/birla-mandir.jpg" },
        swappables: ITINERARY_DAYS_DATA[4].swappables
      };
    }
  }

  return result;
}

// --------------------------------------------------------------------------
// 8. Screen 3.0: Dynamic Itinerary Engine (Day Switch, Reorder, Swap, Skip)
// --------------------------------------------------------------------------
function setupItineraryInteractions() {
  // Back button returns to Dashboard
  document.getElementById("btn-itinerary-back")?.addEventListener("click", () => {
    switchAppScreen("screen-dashboard");
    setActiveBottomTab("home");
  });

  // SOS button in Itinerary header
  document.getElementById("btn-itinerary-sos")?.addEventListener("click", () => {
    openModal("modal-sos-overlay");
  });

  // Day switcher pills
  document.querySelectorAll(".itin-day-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      const dayNum = parseInt(pill.dataset.day, 10);
      renderItineraryDay(dayNum);
    });
  });
}

// --------------------------------------------------------------------------
// Master Dining Radar Catalog by Day and Stop Index
// Contextual Cafe & Restaurant options nearby after EVERY stop per budget & dynamic
// --------------------------------------------------------------------------
const DINING_RADAR_BY_STOP = {
  1: { // Day 1: Old City Heritage
    0: { // Stop 1: Charminar & Laad Bazaar
      "budget-friendly": [
        { name: "Nimrah Cafe", price: "₹50 – ₹100", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Legendary Irani Chai & Osmania Biscuits (100m away)" },
        { name: "Shadab", price: "₹100 – ₹200", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Authentic Hyderabadi Dum Biryani & Kebabs (350m away)" }
      ],
      "premium": [
        { name: "Cafe Niloufer Lounge", price: "₹180 – ₹350", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Special Malai Chai, Mawa Cake & Bun Maska (450m away)" },
        { name: "Jewel of Nizam", price: "₹900 – ₹1,800", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Royal Nizami Kebabs & Deccani Platter" }
      ],
      "luxury": [
        { name: "Adaa at Taj Falaknuma", price: "₹4,500 – ₹8,000", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=150&q=80", desc: "Royal Nizam 6-Course Degustation with Palace View" },
        { name: "The Jade Room High Tea", price: "₹3,000 – ₹6,000", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Imperial Tea Service on Historic Silverware" }
      ]
    },
    1: { // Stop 2: Chowmahalla Palace
      "budget-friendly": [
        { name: "Subhan Bakery & Cafe", price: "₹60 – ₹120", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=150&q=80", desc: "Fresh Osmania Biscuits, Plum Cake & Kadak Chai (300m away)" },
        { name: "Matwale Doodh Ghar", price: "₹40 – ₹90", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Rich Malai Lassi & Pista Rabdi (250m away)" }
      ],
      "premium": [
        { name: "Grand Hotel Abids", price: "₹200 – ₹450", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Heritage Mughlai Curries & Mutton Biryani (400m away)" },
        { name: "Pista House Charminar", price: "₹150 – ₹320", img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=150&q=80", desc: "Zafrani Chai, Mutton Haleem & Sheermal (350m away)" }
      ],
      "luxury": [
        { name: "The Golconda Pavilion (ITC)", price: "₹2,500 – ₹5,000", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Handcrafted Deccani Luxury Feast & Shahi Tukda" },
        { name: "Falaknuma Palace Verandah", price: "₹3,500 – ₹7,000", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=150&q=80", desc: "Sunset Nizam Refreshments & Royal Kebabs" }
      ]
    },
    2: { // Stop 3: Laad Bazaar / Night Market
      "budget-friendly": [
        { name: "Govind Dosa Bandi", price: "₹40 – ₹90", img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=150&q=80", desc: "Butter Tawa Dosa with Podi Chutney (150m away)" },
        { name: "Famous Ice Cream Mozamjahi", price: "₹40 – ₹80", img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=150&q=80", desc: "Hand-churned Seasonal Mango & Sapota Ice Cream (400m away)" }
      ],
      "premium": [
        { name: "Bilal Ice Cream & Cafe", price: "₹100 – ₹220", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=150&q=80", desc: "Artisanal Natural Fruit Ice Creams & Falooda (350m away)" },
        { name: "Hameedi Confectioners", price: "₹120 – ₹260", img: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=150&q=80", desc: "Historic Nizam-Favored Jouzi Halwa & Sweets (300m away)" }
      ],
      "luxury": [
        { name: "Private Nizam Courtyard Dining", price: "₹3,000 – ₹6,000", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=150&q=80", desc: "Imperial Deccani Candlelit Dinner & Live Sitar" },
        { name: "Aish Fine Dining", price: "₹3,000 – ₹6,000", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Historic Nizami Recipes in Palatial Silver Interior" }
      ]
    }
  },
  2: { // Day 2: Western Forts
    0: { // Stop 1: Golconda Fort
      "budget-friendly": [
        { name: "Shah Ghouse Golconda", price: "₹120 – ₹220", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Famous Hyderabadi Dum Biryani & Haleem (200m away)" },
        { name: "Al-Rabea Al-Arabi", price: "₹150 – ₹300", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Authentic Arabian Mutton Mandi & Shawarma (400m away)" }
      ],
      "premium": [
        { name: "4 Seasons Tolichowki", price: "₹350 – ₹650", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Lebanese Kebabs & Mughlai Platters (500m away)" },
        { name: "Spice 6 Arabian Nights", price: "₹300 – ₹600", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=150&q=80", desc: "Smoky Charcoal Kebabs & Mandi (450m away)" }
      ],
      "luxury": [
        { name: "Private Nizam Verandah Dining", price: "₹3,500 – ₹7,000", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Slow-cooked Dum Pukht Biryani by Master Chefs" },
        { name: "Ottimo at ITC Kohenur", price: "₹3,000 – ₹6,000", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=150&q=80", desc: "Pan-Italian Fine Dining & Truffle Risotto" }
      ]
    },
    1: { // Stop 2: Qutb Shahi Tombs
      "budget-friendly": [
        { name: "Pista House Tolichowki", price: "₹100 – ₹200", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=150&q=80", desc: "Zafrani Chai, Osmania Biscuits & Snacks (300m away)" },
        { name: "Rumaan Restaurant", price: "₹110 – ₹200", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Crispy Chicken 65, Rumali Roti & Kebab (400m away)" }
      ],
      "premium": [
        { name: "Concu Jubilee Hills", price: "₹300 – ₹600", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=150&q=80", desc: "Specialty Coffee & Artisanal French Pastries (500m away)" },
        { name: "Terrassen Cafe", price: "₹250 – ₹500", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Organic Teas, Vegan Bakes & Quiet Garden (450m away)" }
      ],
      "luxury": [
        { name: "Tre-Forni at Park Hyatt", price: "₹3,500 – ₹6,500", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=150&q=80", desc: "Authentic Wood-fired Italian Grills" },
        { name: "Falaknuma Sunset Terrace", price: "₹4,500 – ₹8,000", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=150&q=80", desc: "Reserve Champagne & Nizam Appetizers" }
      ]
    },
    2: { // Stop 3: Taramati Baradari
      "budget-friendly": [
        { name: "Baradari Heritage Cafe", price: "₹80 – ₹180", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Fresh Filter Coffee, Mirchi Bajji & Samosas (100m away)" },
        { name: "Shahi Dastarkhwan", price: "₹120 – ₹220", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Traditional Dum Chai & Kebabs (350m away)" }
      ],
      "premium": [
        { name: "Baradari Open-Air Lounge", price: "₹200 – ₹450", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Sunset Refreshments & Nizam Appetizers (Adjacent)" },
        { name: "Farzi Cafe Cyber Hub", price: "₹500 – ₹1,100", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Modern Molecular Indian Gastronomy" }
      ],
      "luxury": [
        { name: "Skyline Heritage Lounge", price: "₹2,500 – ₹5,500", img: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=150&q=80", desc: "Handcrafted Heritage Elixirs & Sunset View" },
        { name: "The Flying Elephant", price: "₹3,000 – ₹6,000", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=150&q=80", desc: "Multi-Level Global Gastronomic Experience" }
      ]
    }
  },
  3: { // Day 3: Cyberabad
    0: { // Stop 1: Durgam Cheruvu
      "budget-friendly": [
        { name: "Lakeview Chai Bandi", price: "₹40 – ₹90", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Cutting Chai, Bun Maska & Puffs (150m away)" },
        { name: "Chai Point Inorbit", price: "₹60 – ₹120", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=150&q=80", desc: "Ginger Chai & Banana Walnut Cake (400m away)" }
      ],
      "premium": [
        { name: "Olive Bistro Lakefront", price: "₹600 – ₹1,200", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=150&q=80", desc: "White-walled Mediterranean Cafe & Gelato (200m away)" },
        { name: "Concu Patisserie", price: "₹250 – ₹500", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=150&q=80", desc: "Artisanal Pastries, Tarts & Specialty Brews (350m away)" }
      ],
      "luxury": [
        { name: "Yi Jing at ITC Kohenur", price: "₹3,500 – ₹6,500", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Contemporary Chinese Tasting Experience" },
        { name: "Falaknuma Champagne Terrace", price: "₹5,000 – ₹10,000", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=150&q=80", desc: "Sunset Reserve Champagne & Nizam Caviar" }
      ]
    },
    1: { // Stop 2: Shilparamam
      "budget-friendly": [
        { name: "Chutneys Cyber Towers", price: "₹120 – ₹240", img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=150&q=80", desc: "Steamed Guntur Idli with 6 Special Chutneys (250m away)" },
        { name: "Village Dosa Kiosk", price: "₹50 – ₹100", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Crispy Ghee Roast Dosa & Filter Coffee (Inside Village)" }
      ],
      "premium": [
        { name: "Rayalaseema Ruchulu", price: "₹200 – ₹450", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Fiery Gongura Mutton & Traditional Ragi Sankati (350m away)" },
        { name: "Roastery Coffee House", price: "₹250 – ₹550", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Specialty Cold Brews, Pour-overs & Bagels (400m away)" }
      ],
      "luxury": [
        { name: "Ottimo Pan-Italian Kohenur", price: "₹3,000 – ₹6,000", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=150&q=80", desc: "Hand-rolled Pasta & Artisanal Italian Truffle Pizza" },
        { name: "Aidu Artisanal South Indian", price: "₹2,500 – ₹5,000", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Modern Interpretations of Coastal Telugu Delicacies" }
      ]
    },
    2: { // Stop 3: Raidurg Skywalk
      "budget-friendly": [
        { name: "Cyber Cafe Bandi", price: "₹50 – ₹110", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Filter Coffee, Bun Maska & Egg Puff (150m away)" },
        { name: "Chai Kings Knowledge City", price: "₹60 – ₹120", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=150&q=80", desc: "Ginger Cardamom Chai & Hot Samosas (200m away)" }
      ],
      "premium": [
        { name: "Hard Rock Cafe Hitec", price: "₹400 – ₹900", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "American Burgers, Fries & Signature Drinks (300m away)" },
        { name: "SodaBottleOpenerWala", price: "₹350 – ₹700", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=150&q=80", desc: "Parsi Cafe Specialties, Berry Pulao & Chai (350m away)" }
      ],
      "luxury": [
        { name: "Glasshouse at Sheraton", price: "₹2,500 – ₹5,000", img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=150&q=80", desc: "Panoramic Sky Dining & Chef's Special Degustation" },
        { name: "Seasonal Tastes The Westin", price: "₹3,000 – ₹6,000", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=150&q=80", desc: "Gourmet Global Buffet & Handcrafted Desserts" }
      ]
    }
  },
  4: { // Day 4: Hussainsagar
    0: { // Stop 1: Hussain Sagar Lake
      "budget-friendly": [
        { name: "Eat Street Tank Bund", price: "₹80 – ₹160", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Lakefront Street Snacks, Chaat & Pav Bhaji (150m away)" },
        { name: "Boat Club Chai Bandi", price: "₹40 – ₹80", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=150&q=80", desc: "Cutting Chai & Sweet Corn Chaat (200m away)" }
      ],
      "premium": [
        { name: "Waterfront Lake Lounge", price: "₹600 – ₹1,200", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=150&q=80", desc: "Scenic Lakeside Indian & Continental Dining (300m away)" },
        { name: "Minerva Coffee Shop", price: "₹150 – ₹300", img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=150&q=80", desc: "Crispy Medu Vada & Filter Kaapi (400m away)" }
      ],
      "luxury": [
        { name: "Dakshin at ITC Kakatiya", price: "₹3,500 – ₹7,000", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Grand South Indian Royal Thali Experience" },
        { name: "The Jade Room High Tea", price: "₹3,000 – ₹6,000", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Lakeside Imperial Afternoon Tea" }
      ]
    },
    1: { // Stop 2: Birla Mandir
      "budget-friendly": [
        { name: "Taj Mahal Hotel Abids", price: "₹90 – ₹180", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=150&q=80", desc: "Classic South Indian Pure Veg Thali & Sweets (350m away)" },
        { name: "Venkateshwara Tiffin Center", price: "₹50 – ₹100", img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=150&q=80", desc: "Ghee Karam Dosa & Filter Coffee (200m away)" }
      ],
      "premium": [
        { name: "Ohri's Gufaa", price: "₹450 – ₹900", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Themed Cave Dining & Mughlai Delicacies (400m away)" },
        { name: "Chutneys Banjara Hills", price: "₹200 – ₹400", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Signature 7 Chutneys & Steamed Babai Idli (500m away)" }
      ],
      "luxury": [
        { name: "Aish at The Park", price: "₹3,000 – ₹6,000", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=150&q=80", desc: "Historic Nizami Recipes in Palatial Silver Interior" },
        { name: "Encilia at Vivanta", price: "₹2,500 – ₹5,000", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=150&q=80", desc: "Hilltop Vista Continental & Mediterranean Dining" }
      ]
    },
    2: { // Stop 3: Lumbini Park / Tank Bund
      "budget-friendly": [
        { name: "Paradise Secunderabad", price: "₹140 – ₹250", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Flagship Hyderabadi Dum Biryani (450m away)" },
        { name: "Tank Bund Pav Bhaji Bandi", price: "₹50 – ₹90", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Hot Butter Pav Bhaji & Fresh Lime Soda (150m away)" }
      ],
      "premium": [
        { name: "Sanctuary Bar & Kitchen", price: "₹550 – ₹1,200", img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=150&q=80", desc: "Artisan Mocktails & Modern Heritage Plates (400m away)" },
        { name: "Farzi Cafe Central", price: "₹500 – ₹1,100", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Modern Fusion Indian Tapas" }
      ],
      "luxury": [
        { name: "The Golconda Pavilion Luxury Feast", price: "₹3,000 – ₹6,000", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Palatial Royal Dining & Deccani Specialties" },
        { name: "Taj Krishna Verandah", price: "₹3,500 – ₹7,000", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=150&q=80", desc: "Lush Garden Verandah Dining & Chef's Tasting Table" }
      ]
    }
  }
};

// Helper: Contextual Food Break for ANY stop based on budget & dynamic
function getStopFoodRadar(dayNumber, stopIndex, stop, budgetTier, travelDynamic) {
  const normTier = normalizeBudgetTier(budgetTier);
  const normDyn = normalizeTravelDynamic(travelDynamic);

  const dayRadar = DINING_RADAR_BY_STOP[dayNumber];
  if (dayRadar && dayRadar[stopIndex]) {
    const tierOpts = dayRadar[stopIndex][normTier] || dayRadar[stopIndex]["budget-friendly"];
    let distLabel = "(Within 500m)";
    if (normDyn === "Family") distLabel = "(Within 500m • Family Friendly)";
    else if (normDyn === "Duo") distLabel = "(Within 500m • Cozy & Scenic)";
    return {
      title: "Feeling Hungry?",
      distSubtitle: distLabel,
      options: tierOpts
    };
  }

  // Dynamic fallback
  return {
    title: "Feeling Hungry?",
    distSubtitle: normDyn === "Family" ? "(Within 500m • Family Friendly)" : "(Within 500m)",
    options: [
      { name: "Nimrah Cafe", price: "₹50 – ₹100", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Legendary Irani Chai & Osmania Biscuits" },
      { name: "Hotel Shadab", price: "₹100 – ₹200", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Authentic Hyderabadi Dum Biryani" }
    ]
  };
}

// Helper: Sequential Next Stop strictly from this specific day's planned places
function getDaySequentialNextStop(dayData, dayNumber) {
  if (!dayData || !dayData.stops || dayData.stops.length === 0) return null;
  const activeStops = dayData.stops.filter(s => !s.skipped);
  if (activeStops.length >= 2) {
    const nextPlanned = activeStops[1];
    const targetIdx = dayData.stops.indexOf(nextPlanned);
    let distanceEta = "~ 10 min away • 850m";
    if (dayNumber === 2) distanceEta = "~ 12 min away • 2.4 km";
    else if (dayNumber === 3) distanceEta = "~ 10 min away • 2.5 km";
    else if (dayNumber === 4) distanceEta = "~ 10 min away • 2.0 km";

    return {
      name: nextPlanned.name.split('&')[0].trim(),
      fullName: nextPlanned.name,
      eta: distanceEta,
      image: nextPlanned.image,
      targetStopIndex: targetIdx
    };
  } else if (activeStops.length === 1) {
    return {
      name: "Conclude Day & Return to Stay",
      fullName: "Conclude Day & Return to Stay",
      eta: "~ 15 min away • Relaxation",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=200&q=80",
      targetStopIndex: null
    };
  }
  return null;
}

// Helper: Handle click on Next Stop banner to highlight & track next destination
window.handleNextStopBannerClick = function(fullName, eta, stopIndex) {
  if (stopIndex !== undefined && stopIndex !== null && stopIndex >= 0) {
    const targetEl = document.querySelector(`.timeline-stop-block[data-stop-index="${stopIndex}"]`);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      targetEl.style.transition = 'all 0.3s ease';
      targetEl.style.boxShadow = '0 0 0 3px var(--color-terracotta), 0 8px 24px rgba(217, 107, 67, 0.25)';
      setTimeout(() => { targetEl.style.boxShadow = ''; }, 2200);
      return;
    }
  }
  alert(`Proceeding to next planned stop: ${fullName} (${eta})`);
};

// Render dynamic stops, food breaks after EVERY stop, and sequential next stop based on active day
window.renderItineraryDay = function(dayNumber) {
  currentActiveDay = dayNumber;
  const dayData = activeItineraryState[dayNumber];
  if (!dayData) return;

  // 1. Update Day switcher pills active state and render buttons matching activePlanDuration
  const pillsContainer = document.querySelector(".itinerary-days-pill-row");
  if (pillsContainer) {
    pillsContainer.innerHTML = "";
    const totalDays = Math.min(4, Math.max(1, activePlanDuration || 3));
    for (let d = 1; d <= totalDays; d++) {
      const btn = document.createElement("button");
      btn.className = `itin-day-pill ${d === dayNumber ? "active" : ""}`;
      btn.dataset.day = d;
      btn.id = `day-pill-${d}`;
      let dayTitle = `Day ${d}`;
      if (d === 1) dayTitle = "Old City";
      else if (d === 2) dayTitle = "Western Forts";
      else if (d === 3) dayTitle = "Cyberabad";
      else if (d === 4) dayTitle = "Hussainsagar";

      btn.textContent = `Day ${d}: ${dayTitle}`;
      btn.addEventListener("click", () => renderItineraryDay(d));
      pillsContainer.appendChild(btn);
    }
  }

  // 2. Render stops and contextual food breaks after EVERY stop
  const container = document.getElementById("itinerary-stops-list");
  if (!container) return;
  container.innerHTML = "";

  if (dayData.stops.length === 0) {
    container.innerHTML = `
      <div style="padding:28px 18px; text-align:center; background:#FAF0EC; border-radius:18px; margin:16px 0; border:1px solid rgba(189, 83, 56, 0.2);">
        <div style="font-size:32px; margin-bottom:8px;">☕ 🌿</div>
        <div style="font-family:var(--font-serif); font-size:16px; font-weight:700; color:#222;">Leisure &amp; Free Exploration Day</div>
        <div style="font-size:12px; color:var(--color-slate); margin-top:4px;">No fixed stops scheduled for today. Relax at your stay, savor authentic cuisine, or wander the local neighborhood at your own pace.</div>
      </div>
    `;
    return;
  }

  dayData.stops.forEach((stop, idx) => {
    const isSkipped = stop.skipped;

    // A. Stop Block
    const stopBlock = document.createElement("div");
    stopBlock.className = `timeline-stop-block ${isSkipped ? "is-skipped" : ""}`;
    stopBlock.dataset.stopIndex = idx;
    stopBlock.draggable = !isSkipped; // Allow dragging only when active

    stopBlock.innerHTML = `
      <div class="timeline-node-badge ${isSkipped ? "skipped" : ""}">
        ${isSkipped ? "✕" : (idx + 1)}
      </div>
      <div class="itinerary-stop-card ${isSkipped ? "skipped" : ""}">
        <div class="stop-card-main-row">
          <img src="${stop.image}" alt="${stop.name}" class="stop-card-thumb" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80'" />
          <div class="stop-card-meta">
            <h2 class="stop-card-name">${stop.name}</h2>
            <div class="stop-card-badges-row">
              <span class="itin-badge-entry">
                <svg class="badge-svg-icon" viewBox="0 0 24 24" width="13" height="13" fill="#A8A09A" aria-hidden="true">
                  <path d="M22 10V6c0-1.11-.9-2-2-2H4c-1.1 0-1.99.89-1.99 2v4c1.1 0 1.99.9 1.99 2s-.89 2-2 2v4c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-4c-1.1 0-2-.9-2-2s.9-2 2-2zm-9 7.5h-2v-2h2v2zm0-4.5h-2v-2h2v2zm0-4.5h-2v-2h2v2z"/>
                </svg>
                <span>${(stop.entry || "").replace(/^[🎟️🎫\s]+/, "")}</span>
              </span>
              <span class="itin-badge-dwell">
                <svg class="badge-svg-icon" viewBox="0 0 24 24" width="13" height="13" fill="#A8A09A" aria-hidden="true">
                  <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
                </svg>
                <span>${(stop.dwell || "").replace(/^[🕒⏰\s]+/, "")}</span>
              </span>
            </div>
            ${
              isSkipped
                ? `<span class="itin-badge-skipped">🚫 Skipped from Route Plan</span>`
                : (stop.status ? `<span class="itin-badge-status"><span class="status-dot"></span> ${stop.status}</span>` : "")
            }
          </div>
        </div>
        <div class="stop-card-actions-grid">
          ${
            isSkipped
              ? `<button class="btn-undo-skip-pill" style="grid-column: span 3; justify-content: center;" onclick="undoSkipStop(${idx})">
                   <span>↩️</span> Undo Skip &amp; Restore Stop to Itinerary
                 </button>`
              : `<button class="itin-action-pill-btn" onclick="reorderStopInteractive(${idx})" title="Click or drag to reorder">
                   <span>↕</span> Reorder
                 </button>
                 <button class="itin-action-pill-btn" onclick="openSwapDialogForStop(${idx})">
                   <span>⇄</span> Swap
                 </button>
                 <button class="itin-action-pill-btn" onclick="skipStop(${idx})">
                   <span>✕</span> Skip Stop
                 </button>`
          }
        </div>
      </div>
    `;

    container.appendChild(stopBlock);

    // B. Contextual "Feeling Hungry? (Within 500m)" Card after EVERY stop
    let foodBreakData = getStopFoodRadar(dayNumber, idx, stop, currentPlanBudgetTier, currentPlanDynamic);
    if (!foodBreakData || !foodBreakData.options || foodBreakData.options.length === 0) {
      foodBreakData = stop.foodBreak;
    }

    if (foodBreakData && foodBreakData.options && foodBreakData.options.length > 0) {
      const foodBlock = document.createElement("div");
      foodBlock.className = "timeline-stop-block food-radar-block";
      foodBlock.style.margin = "12px 0 16px";

      const opt1 = foodBreakData.options[0];
      const opt2 = foodBreakData.options[1];
      const distSub = foodBreakData.distSubtitle || "(Within 500m)";

      foodBlock.innerHTML = `
        <div class="itinerary-food-radar-card">
          <div class="food-radar-top-row">
            <div class="food-radar-left-title">
              <div class="food-radar-icon-badge">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true">
                  <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/>
                </svg>
              </div>
              <div>
                <div class="food-radar-title-text">${foodBreakData.title || 'Feeling Hungry?'}</div>
                <div class="food-radar-dist-sub">${distSub}</div>
              </div>
            </div>
            <div class="food-radar-view-link" onclick="openFoodOptionsModalForStop(${idx})">
              View Options ›
            </div>
          </div>
          <div class="food-options-mini-grid">
            <div class="food-mini-choice-box" onclick="alert('${opt1.name}: ${opt1.desc} (${opt1.price})')">
              <img src="${opt1.img}" alt="${opt1.name}" class="food-mini-thumb" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80'" />
              <div>
                <div class="food-mini-name">${opt1.name}</div>
                <div class="food-mini-price-pill">${opt1.price}</div>
              </div>
            </div>
            ${
              opt2
                ? `<div class="food-mini-choice-box" onclick="alert('${opt2.name}: ${opt2.desc} (${opt2.price})')">
                     <img src="${opt2.img}" alt="${opt2.name}" class="food-mini-thumb" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80'" />
                     <div>
                       <div class="food-mini-name">${opt2.name}</div>
                       <div class="food-mini-price-pill">${opt2.price}</div>
                     </div>
                   </div>`
                : ""
            }
          </div>
        </div>
      `;
      container.appendChild(foodBlock);
    }
  });

  // 3. Render Next Stop Banner for active day strictly based on places planned on that specific day
  const nextContainer = document.getElementById("itinerary-next-stop-container");
  if (nextContainer) {
    const nextStopData = getDaySequentialNextStop(dayData, dayNumber);
    if (nextStopData) {
      nextContainer.innerHTML = `
        <div class="itinerary-next-stop-bar" onclick="handleNextStopBannerClick('${nextStopData.fullName}', '${nextStopData.eta}', ${nextStopData.targetStopIndex})">
          <img src="${nextStopData.image}" alt="${nextStopData.name}" class="next-stop-thumb" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=200&q=80'" />
          <div class="next-stop-info">
            <div class="next-stop-label">Next Stop</div>
            <div class="next-stop-destination">${nextStopData.name}</div>
          </div>
          <div class="next-stop-eta-pill">
            <span>${nextStopData.eta}</span>
          </div>
          <span class="next-stop-chevron">›</span>
        </div>
      `;
    } else {
      nextContainer.innerHTML = "";
    }
  }

  // 4. Initialize Drag & Drop Events on Stop Blocks
  setupDragAndDrop();
};

// --------------------------------------------------------------------------
// 9. Drag & Drop Reordering Logic
// --------------------------------------------------------------------------
function setupDragAndDrop() {
  const blocks = document.querySelectorAll(".timeline-stop-block[draggable='true']");

  blocks.forEach(block => {
    block.addEventListener("dragstart", (e) => {
      draggedStopIndex = parseInt(block.dataset.stopIndex, 10);
      block.classList.add("dragging");
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", draggedStopIndex);
    });

    block.addEventListener("dragend", () => {
      block.classList.remove("dragging");
      document.querySelectorAll(".timeline-stop-block").forEach(b => b.classList.remove("drag-over"));
    });

    block.addEventListener("dragover", (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      block.classList.add("drag-over");
    });

    block.addEventListener("dragleave", () => {
      block.classList.remove("drag-over");
    });

    block.addEventListener("drop", (e) => {
      e.preventDefault();
      block.classList.remove("drag-over");
      const targetIndex = parseInt(block.dataset.stopIndex, 10);

      if (draggedStopIndex !== null && targetIndex !== draggedStopIndex) {
        const stops = activeItineraryState[currentActiveDay].stops;
        const [movedItem] = stops.splice(draggedStopIndex, 1);
        stops.splice(targetIndex, 0, movedItem);

        renderItineraryDay(currentActiveDay);
      }
    });
  });
}

// Interactive Reorder Button (Moves stop downward or wraps to top)
window.reorderStopInteractive = function(index) {
  const stops = activeItineraryState[currentActiveDay].stops;
  if (stops.length > 1) {
    const nextIdx = (index + 1) % stops.length;
    const temp = stops[index];
    stops[index] = stops[nextIdx];
    stops[nextIdx] = temp;
    renderItineraryDay(currentActiveDay);
  }
};

// --------------------------------------------------------------------------
// 10. Stop Skipping & Restoring
// --------------------------------------------------------------------------
window.skipStop = function(index) {
  const stops = activeItineraryState[currentActiveDay].stops;
  if (stops[index]) {
    stops[index].skipped = true;
    renderItineraryDay(currentActiveDay);
  }
};

window.undoSkipStop = function(index) {
  const stops = activeItineraryState[currentActiveDay].stops;
  if (stops[index]) {
    stops[index].skipped = false;
    renderItineraryDay(currentActiveDay);
  }
};

// --------------------------------------------------------------------------
// 11. Cluster-Strict Stop Swapping
// --------------------------------------------------------------------------
window.openSwapDialogForStop = function(stopIndex) {
  swappingStopIndex = stopIndex;
  const dayData = activeItineraryState[currentActiveDay];
  if (!dayData) return;

  const currentStop = dayData.stops[stopIndex];
  const desc = document.getElementById("modal-swap-cluster-desc");
  if (desc) {
    desc.innerHTML = `Recommended alternatives strictly within <strong>${dayData.clusterName} (&lt; 1.5 km)</strong> to replace <em>${currentStop.name}</em>:`;
  }

  const listContainer = document.getElementById("modal-swap-places-list");
  if (listContainer) {
    listContainer.innerHTML = "";

    // Populate verified alternatives from that specific cluster
    dayData.swappables.forEach((item, swIdx) => {
      const itemDiv = document.createElement("div");
      itemDiv.style.cssText = "background:#FFF; padding:10px; border-radius:12px; border:1px solid var(--color-border); cursor:pointer; display:flex; justify-content:space-between; align-items:center;";
      itemDiv.innerHTML = `
        <div style="display:flex; align-items:center; gap:10px;">
          <img src="${item.image}" alt="${item.name}" style="width:42px; height:42px; border-radius:10px; object-fit:cover;" />
          <div>
            <strong style="font-size:13px; color:#1E1F22;">${item.name}</strong>
            <div style="font-size:10px; color:var(--color-slate);">${item.meta}</div>
          </div>
        </div>
        <span style="color:var(--color-terracotta); font-weight:700; font-size:11px;">Select ›</span>
      `;
      itemDiv.onclick = () => {
        applyClusterSwap(swIdx);
      };
      listContainer.appendChild(itemDiv);
    });

    // Cross-cluster demonstration warning item
    const warningDiv = document.createElement("div");
    warningDiv.style.cssText = "background:#FFF5F5; padding:10px; border-radius:12px; border:1px solid #FFD6D6; cursor:pointer; display:flex; justify-content:space-between; align-items:center; margin-top:4px;";
    warningDiv.innerHTML = `
      <div>
        <strong style="color:#C53030; font-size:12px;">⚠️ Explore Cross-City Landmark (Distant Cluster)</strong>
        <div style="font-size:10px; color:#A00;">Cross-Cluster: &gt; 12 km transit jump penalty</div>
      </div>
      <span style="color:#C53030; font-weight:700; font-size:11px;">Inspect ›</span>
    `;
    warningDiv.onclick = () => {
      triggerSpatialWarning(currentActiveDay === 1 ? "Golconda Fort (Western Cluster • 14 km away)" : "Charminar (Old City Cluster • 16 km away)");
    };
    listContainer.appendChild(warningDiv);
  }

  openModal("modal-swap-sheet");
};

window.applyClusterSwap = function(swappableIndex) {
  const dayData = activeItineraryState[currentActiveDay];
  if (!dayData || swappingStopIndex === null) return;

  const choice = dayData.swappables[swappableIndex];
  const oldName = dayData.stops[swappingStopIndex].name;

  // Replace stop details with verified cluster choice
  dayData.stops[swappingStopIndex].name = choice.name;
  dayData.stops[swappingStopIndex].image = choice.image;
  dayData.stops[swappingStopIndex].entry = choice.entry;
  dayData.stops[swappingStopIndex].dwell = choice.dwell;
  dayData.stops[swappingStopIndex].status = choice.hours;
  dayData.stops[swappingStopIndex].skipped = false;

  closeModal("modal-swap-sheet");
  renderItineraryDay(currentActiveDay);

  alert(`⇄ Swapped successfully!\n"${oldName}" replaced with "${choice.name}" within ${dayData.clusterName}.`);
};

window.triggerSpatialWarning = function(msg) {
  closeModal("modal-swap-sheet");
  const warnText = document.getElementById("spatial-warning-text");
  if (warnText) {
    warnText.textContent = `${msg} is located outside your active cluster! Adding this will add +45 mins of cross-city transit time and disrupt your schedule flow.`;
  }
  openModal("modal-spatial-warning");
};

window.confirmSpatialOverride = function() {
  closeModal("modal-spatial-warning");
  alert("⚠️ Cross-cluster swap applied with +45 min transit buffer added.");
};

window.openFoodOptionsModalForStop = function(stopIndex) {
  const dayData = activeItineraryState[currentActiveDay];
  if (!dayData || !dayData.stops || !dayData.stops[stopIndex]) return;
  const stop = dayData.stops[stopIndex];
  const foodBreak = stop.foodBreak || getStopFoodRadar(currentActiveDay, stopIndex, stop, currentPlanBudgetTier, currentPlanDynamic);
  if (!foodBreak || !foodBreak.options) return;
  const opts = foodBreak.options.map((o, i) => `• Spot ${i + 1}: ${o.name} (${o.price})\n  ${o.desc}`).join("\n\n");
  alert(`🍴 Nearby Dining Radar (< 500m of ${stop.name.split('&')[0].trim()}):\n\n${opts}\n\nAll recommendations verified for your ${currentPlanDynamic} trip & ${currentPlanBudgetTier} budget.`);
};

// --------------------------------------------------------------------------
// 12. Screen 4.0: Curated Stays Controller (Budget-Proportionate Engine)
// --------------------------------------------------------------------------
const DYNAMIC_STAYS_CATALOG = {
  "budget-friendly": {
    "Solo": [
      {
        name: "Zostel Hyderabad (Solo AC Pod)",
        location: "Old City, Abids • 1.8 km from Charminar",
        rating: "4.7",
        amenities: ["🛏️ Single AC Pod", "📶 Free Wi-Fi", "🔒 Secure Locker", "🍃 Eco-Friendly"],
        price: "₹599",
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80",
        tier: "budget"
      },
      {
        name: "Nomads Haven Backpacker Bunk",
        location: "Nampally • 2.5 km from Charminar",
        rating: "4.5",
        amenities: ["🛏️ Mixed Dorm Bed", "📶 Free Wi-Fi", "🍴 Cafe On-Site", "☕ Free Morning Chai"],
        price: "₹499",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80",
        tier: "budget"
      },
      {
        name: "Banjara Solo Capsule Stay",
        location: "Banjara Hills • Metro Connected",
        rating: "4.6",
        amenities: ["🛏️ Private Capsule", "❄️ Personal AC", "📶 High-Speed Wi-Fi", "🚿 Hot Shower"],
        price: "₹699",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
        tier: "budget"
      },
      {
        name: "The Heritage Bunk Abids",
        location: "Abids Heritage Core • 1.5 km from Charminar",
        rating: "4.4",
        amenities: ["🛏️ Single Bunk", "📶 Free Wi-Fi", "🔒 Luggage Storage", "☕ Tea Station"],
        price: "₹549",
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80",
        tier: "budget"
      },
      {
        name: "Koti Travelers Backpackers Inn",
        location: "Koti • Close to Old City & Metro",
        rating: "4.3",
        amenities: ["🛏️ Pod Dorm", "❄️ AC Rooms", "📶 Free Wi-Fi", "🚕 Tour Desk"],
        price: "₹520",
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80",
        tier: "budget"
      }
    ],
    "Duo": [
      {
        name: "Hotel Tourist Plaza - Standard Double",
        location: "Koti, Sultan Bazaar • Near Old City",
        rating: "4.5",
        amenities: ["🛏️ Double Bed", "❄️ AC Room", "📶 Free Wi-Fi", "🍳 Breakfast Available"],
        price: "₹999",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
        tier: "budget"
      },
      {
        name: "Abids Heritage Inn - Cozy Twin",
        location: "Abids • 2.0 km from Charminar",
        rating: "4.3",
        amenities: ["🛏️ 2 Twin Beds", "📶 Free Wi-Fi", "🍴 Room Service", "🚕 Travel Desk"],
        price: "₹899",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80",
        tier: "budget"
      },
      {
        name: "Treebo Trend Heritage Hub",
        location: "Nampally Station Road",
        rating: "4.6",
        amenities: ["🛏️ Queen Bed", "❄️ Central AC", "📶 Free Wi-Fi", "☕ Morning Tea/Coffee"],
        price: "₹1,199",
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80",
        tier: "budget"
      },
      {
        name: "Nampally Comfort Double Room",
        location: "Station Road • Central Connectivity",
        rating: "4.4",
        amenities: ["🛏️ King Bed", "❄️ Split AC", "📶 Free Wi-Fi", "🚿 Geyser Hot Water"],
        price: "₹849",
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80",
        tier: "budget"
      },
      {
        name: "Charminar Heritage Homestay (Twin)",
        location: "Pathergatti • Walking Distance to Charminar",
        rating: "4.5",
        amenities: ["🛏️ Twin Beds", "📶 Free Wi-Fi", "☕ Hyderabadi Chai", "🏛️ Heritage Courtyard"],
        price: "₹1,050",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80",
        tier: "budget"
      }
    ],
    "Family": [
      {
        name: "Hotel Royal Heritage - Family Quad",
        location: "Lakdikapool • Central & Accessible",
        rating: "4.5",
        amenities: ["👨‍👩‍👧‍👦 4 Beds Unit", "❄️ AC Suite", "🚗 Free Parking", "📶 Free Wi-Fi"],
        price: "₹1,399",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
        tier: "budget"
      },
      {
        name: "Golkonda Comfort Stay - Triple Suite",
        location: "Mehdipatnam • Near Fort & Tombs",
        rating: "4.4",
        amenities: ["🛏️ 3 Large Beds", "❄️ Split AC", "🍴 Family Dining On-Site", "👶 Child Friendly"],
        price: "₹1,249",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80",
        tier: "budget"
      },
      {
        name: "Abids Family Residency Suite",
        location: "Abids • 2 km from Charminar",
        rating: "4.6",
        amenities: ["👨‍👩‍👧 Family Unit", "❄️ AC Rooms", "🚿 24hr Hot Water", "📶 Free Wi-Fi"],
        price: "₹1,499",
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80",
        tier: "budget"
      },
      {
        name: "Lakdikapool Family Guest House",
        location: "Lakdikapool • Quiet Residential Lane",
        rating: "4.3",
        amenities: ["🛏️ 3 Double Beds", "❄️ AC", "🚗 Car Parking", "🍳 Home-style Kitchen"],
        price: "₹1,299",
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80",
        tier: "budget"
      },
      {
        name: "Charminar View Family Apartment",
        location: "Old City Core • Rooftop Monument Vista",
        rating: "4.5",
        amenities: ["👨‍👩‍👧‍👦 4-Person Suite", "❄️ AC Rooms", "📶 High-Speed Wi-Fi", "☕ Welcome Chai"],
        price: "₹1,599",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
        tier: "budget"
      }
    ]
  },
  "premium": {
    "Solo": [
      {
        name: "Courtyard Hub - Executive Solo Room",
        location: "Hitech City • Near Cyber Towers",
        rating: "4.6",
        amenities: ["🛏️ Queen Bed", "🏊 Swimming Pool", "💻 Work Desk", "📶 High-Speed Wi-Fi"],
        price: "₹1,899",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
        tier: "premium"
      },
      {
        name: "Daspalla Boutique Hotel - Deluxe",
        location: "Jubilee Hills Road 37",
        rating: "4.7",
        amenities: ["❄️ Climate Control", "🍴 Gourmet Breakfast", "🏋️ Fitness Center", "☕ In-Room Espresso"],
        price: "₹2,299",
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80",
        tier: "premium"
      },
      {
        name: "Mercure Banjara Hills Studio",
        location: "Banjara Hills Road 1",
        rating: "4.7",
        amenities: ["🛏️ Studio Bed", "📶 Free Wi-Fi", "🏊 Infinity Pool", "🍴 Rooftop Bistro"],
        price: "₹2,499",
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80",
        tier: "premium"
      },
      {
        name: "Lemon Tree Premier Hitec City",
        location: "Madhapur • Tech Corridor",
        rating: "4.6",
        amenities: ["🛏️ King Bed", "🏊 Pool", "🍴 Citrus Cafe", "📶 High-Speed Wi-Fi"],
        price: "₹2,199",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80",
        tier: "premium"
      }
    ],
    "Duo": [
      {
        name: "Courtyard Boutique Hotel - King Suite",
        location: "Gachibowli • Near Lakefront",
        rating: "4.7",
        amenities: ["🛏️ King Bed", "🏊 Rooftop Pool", "🍴 In-Room Dining", "🍸 Lounge Bar"],
        price: "₹2,499",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
        tier: "premium"
      },
      {
        name: "Mercure Hyderabad KCP - City View",
        location: "Banjara Hills • Overlooking Lake",
        rating: "4.8",
        amenities: ["🛏️ Panoramic View", "❄️ AC Room", "🍳 Buffet Breakfast", "💆 Spa Access"],
        price: "₹3,199",
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80",
        tier: "premium"
      },
      {
        name: "Radisson Hitec City Suite",
        location: "Hitec City • Knowledge Corridor",
        rating: "4.6",
        amenities: ["🛏️ Luxury Bedding", "🏊 Heated Pool", "🍴 24hr Dining", "📶 Free Wi-Fi"],
        price: "₹2,899",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80",
        tier: "premium"
      },
      {
        name: "Avasa Hotel - Club Deluxe",
        location: "Hitec City Metro Station",
        rating: "4.7",
        amenities: ["🛏️ Luxury Club Room", "🍸 Sky Lounge Access", "🏊 Rooftop Pool", "🍳 Buffet"],
        price: "₹3,499",
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80",
        tier: "premium"
      }
    ],
    "Family": [
      {
        name: "Courtyard Family Executive Suite",
        location: "Hitech City • Connected Rooms",
        rating: "4.7",
        amenities: ["👨‍👩‍👧‍👦 2 Interconnecting Rooms", "🏊 Kids Pool", "🍴 Multi-cuisine Dining", "🚗 Valet Parking"],
        price: "₹3,799",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
        tier: "premium"
      },
      {
        name: "Radisson Blu Plaza - Family Deluxe",
        location: "Banjara Hills Road 6",
        rating: "4.8",
        amenities: ["🛏️ 2 King Beds", "🍳 Super Breakfast", "🏊 Heated Pool", "👶 Kids Club"],
        price: "₹4,499",
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80",
        tier: "premium"
      },
      {
        name: "Novotel Hyderabad Convention Suite",
        location: "Hitec City • Serene Green Grounds",
        rating: "4.7",
        amenities: ["👨‍👩‍👦 Spacious Family Suite", "🌿 Garden Lawns", "🏊 Large Pool", "🍴 Family Brunch"],
        price: "₹4,199",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80",
        tier: "premium"
      },
      {
        name: "Lemon Tree Family Connected Rooms",
        location: "Gachibowli Hub • Near ORR",
        rating: "4.6",
        amenities: ["👨‍👩‍👧‍👦 Dual Interconnected Units", "🏊 Outdoor Pool", "🍳 Breakfast Included", "🚗 Parking"],
        price: "₹3,999",
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80",
        tier: "premium"
      }
    ]
  },
  "luxury": {
    "Solo": [
      {
        name: "Taj Falaknuma Palace - Historical Room",
        location: "Falaknuma • 7.1 km from Charminar",
        rating: "4.9",
        amenities: ["👑 Historical Palace Suite", "🏛️ Nizam Heritage Tour", "🍴 Royal Breakfast", "💆 Royal Jiva Spa"],
        price: "₹14,999",
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80",
        tier: "exclusive"
      },
      {
        name: "ITC Kohenur - Premium Lakefront Suite",
        location: "Knowledge City, Raidurg • Lake View",
        rating: "4.8",
        amenities: ["💎 Panoramic Lake View", "🤵 24hr Butler", "🏊 Sky Pool", "🍴 5 Signature Restaurants"],
        price: "₹12,499",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
        tier: "exclusive"
      },
      {
        name: "Taj Krishna - Club Heritage Room",
        location: "Banjara Hills Road 1",
        rating: "4.8",
        amenities: ["👑 Heritage Club Access", "🌿 Private Garden View", "🏊 Poolside Dining", "🚗 Chauffeur Service"],
        price: "₹11,999",
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80",
        tier: "exclusive"
      },
      {
        name: "Park Hyatt Hyderabad - Presidential Studio",
        location: "Banjara Hills Road 2",
        rating: "4.8",
        amenities: ["💎 Resident Butler", "💆 Spa & Thermal Suites", "🍴 The Flying Elephant", "🏊 Heated Pool"],
        price: "₹13,500",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80",
        tier: "exclusive"
      }
    ],
    "Duo": [
      {
        name: "Taj Falaknuma Palace - Royal Suite",
        location: "Falaknuma Engine Bowli",
        rating: "4.9",
        amenities: ["👑 Royal Palace Suite", "🏛️ Private Nizami High Tea", "🐎 Horse Carriage Ride", "💆 Couple Spa Session"],
        price: "₹16,999",
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80",
        tier: "exclusive"
      },
      {
        name: "ITC Kohenur - Grand Presidential Suite",
        location: "Knowledge City, Raidurg • Lake View",
        rating: "4.9",
        amenities: ["💎 Durgam Lake Panorama", "🤵 Personal Butler Service", "🏊 Private Jacuzzi", "🍴 Champagne Breakfast"],
        price: "₹14,500",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
        tier: "exclusive"
      },
      {
        name: "The Park Hyderabad - Aish Luxury Suite",
        location: "Somajiguda • Overlooking Hussain Sagar",
        rating: "4.7",
        amenities: ["🌊 Direct Lakefront View", "👑 Silver Nizami Decor", "🏊 Infinity Pool", "🍴 Fine Dining"],
        price: "₹10,999",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80",
        tier: "exclusive"
      }
    ],
    "Family": [
      {
        name: "Taj Falaknuma Palace - Royal Grand Suite",
        location: "Falaknuma Hilltop Palace",
        rating: "4.9",
        amenities: ["👑 2-Bedroom Palace Suite", "🐎 Horse Carriage Entry", "🍴 Royal Nizam Banquet", "💆 Full Spa Access"],
        price: "₹28,000",
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&q=80",
        tier: "exclusive"
      },
      {
        name: "Taj Krishna - Luxury Presidential Family Villa",
        location: "Banjara Hills Road 1",
        rating: "4.8",
        amenities: ["🏛️ Private Garden Villa", "🏊 Private Plunge Pool", "🤵 Dedicated Butler", "🚗 Airport Chauffeur"],
        price: "₹22,000",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
        tier: "exclusive"
      },
      {
        name: "ITC Kakatiya - Royal Luxury Pavilion",
        location: "Begumpet • Heritage Gardens",
        rating: "4.7",
        amenities: ["👨‍👩‍👧‍👦 3-Bedroom Family Suite", "🌿 Private Courtyard", "🏊 Swimming Pool", "🍴 Royal Nizami Banquet"],
        price: "₹18,500",
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80",
        tier: "exclusive"
      },
      {
        name: "ITC Kohenur - Presidential 2-Bedroom Suite",
        location: "Knowledge City, Raidurg • Lakefront",
        rating: "4.9",
        amenities: ["💎 2 Master Bedrooms", "🤵 24hr Butler Team", "🏊 Private Terrace Pool", "🍴 Private Chef Table"],
        price: "₹32,000",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
        tier: "exclusive"
      }
    ]
  }
};

DYNAMIC_STAYS_CATALOG["exclusive"] = DYNAMIC_STAYS_CATALOG["luxury"];

function setupStaysScreen() {
  // Screen 4.0 Stays are auto-rendered dynamically based on user budget and dynamic.
}

// --------------------------------------------------------------------------
// 13. Screen 5.0: Experience Explorer Controller
// --------------------------------------------------------------------------
function setupExperienceExplorer() {
  // Filter chips for cost and dwell time
  document.querySelectorAll(".exp-chip-btn").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".exp-chip-btn").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      const filter = chip.dataset.expFilter;

      document.querySelectorAll(".exp-place-card").forEach(card => {
        const cost = parseInt(card.dataset.cost, 10);
        const dwell = parseFloat(card.dataset.dwell);

        let match = true;
        if (filter === "100") match = cost <= 100;
        else if (filter === "200") match = cost <= 200;
        else if (filter === "dwell-1.5") match = dwell <= 1.5;
        else if (filter === "dwell-2") match = dwell <= 2.0;
        else if (filter === "dwell-3") match = dwell <= 3.0;

        card.style.display = match ? "flex" : "none";
      });
    });
  });

  // Keyword search input
  const searchInput = document.getElementById("input-exp-search");
  searchInput?.addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase().trim();
    document.querySelectorAll(".exp-place-card").forEach(card => {
      const name = card.querySelector(".exp-place-name")?.textContent.toLowerCase() || "";
      card.style.display = name.includes(q) ? "flex" : "none";
    });
  });

  // Master metadata for all 18 Experience Explorer destinations
  const MASTER_PLACES_METADATA = {
    "Charminar": {
      name: "Charminar",
      cluster: "old-city",
      image: "assets/places/charminar.jpg",
      entry: "🎫 ₹25 Entry",
      dwell: "🕒 Dwell: 1.0 hr",
      status: "🟢 Open Now • Closes 5:30 PM"
    },
    "Golconda Fort": {
      name: "Golconda Fort",
      cluster: "western-forts",
      image: "assets/places/golconda-fort.jpg",
      entry: "🎫 ₹25 Entry",
      dwell: "🕒 Dwell: 2.5 hrs",
      status: "🟢 Open Now • Closes 5:30 PM"
    },
    "Laad Bazaar": {
      name: "Laad Bazaar",
      cluster: "old-city",
      image: "assets/places/laad-bazaar.jpg",
      entry: "🎫 Free Entry",
      dwell: "🕒 Dwell: 1.5 hrs",
      status: "🟢 Open Now • Closes 10:30 PM"
    },
    "Chowmahalla Palace": {
      name: "Chowmahalla Palace",
      cluster: "old-city",
      image: "assets/places/chowmahalla-palace.jpg",
      entry: "🎫 ₹100 Entry",
      dwell: "🕒 Dwell: 2.0 hrs",
      status: "🟢 Open Now • Closes 5:00 PM"
    },
    "Mecca Masjid": {
      name: "Mecca Masjid",
      cluster: "old-city",
      image: "assets/places/mecca-masjid.jpg",
      entry: "🎫 Free Entry",
      dwell: "🕒 Dwell: 45 mins",
      status: "🟢 Open Now • Closes 9:00 PM"
    },
    "Badshahi Ashurkhana": {
      name: "Badshahi Ashurkhana",
      cluster: "old-city",
      image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=400&q=80",
      entry: "🎫 Free Entry",
      dwell: "🕒 Dwell: 45 mins",
      status: "🟢 Open Now • Closes 7:00 PM"
    },
    "Mozamjahi Market": {
      name: "Mozamjahi Market",
      cluster: "old-city",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=400&q=80",
      entry: "🎫 Free Entry",
      dwell: "🕒 Dwell: 1.0 hr",
      status: "🟢 Open Now • Closes 10:00 PM"
    },
    "Salar Jung Museum": {
      name: "Salar Jung Museum",
      cluster: "old-city",
      image: "assets/places/salar-jung-museum.jpg",
      entry: "🎫 ₹50 Entry",
      dwell: "🕒 Dwell: 2.5 hrs",
      status: "🟢 Open Now • Closes 5:00 PM"
    },
    "Qutb Shahi Tombs": {
      name: "Qutb Shahi Tombs",
      cluster: "western-forts",
      image: "assets/places/qutb-shahi-tombs.jpg",
      entry: "🎫 ₹25 Entry",
      dwell: "🕒 Dwell: 2.0 hrs",
      status: "🟢 Open Now • Closes 6:30 PM"
    },
    "Taramati Baradari": {
      name: "Taramati Baradari",
      cluster: "western-forts",
      image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=400&q=80",
      entry: "🎫 Free Entry",
      dwell: "🕒 Dwell: 1.5 hrs",
      status: "🟢 Open Now • Closes 6:00 PM"
    },
    "Durgam Cheruvu Lake": {
      name: "Durgam Cheruvu Lake",
      cluster: "cyberabad",
      image: "assets/places/durgam-cheruvu.jpg",
      entry: "🎫 Free Entry",
      dwell: "🕒 Dwell: 1.5 hrs",
      status: "🟢 Open Now • Closes 8:00 PM"
    },
    "Raidurg Skywalk": {
      name: "Raidurg Skywalk",
      cluster: "cyberabad",
      image: "assets/places/raidurg-skywalk.jpg",
      entry: "🎫 Free Entry",
      dwell: "🕒 Dwell: 45 mins",
      status: "🟢 Open Now • Open 24 Hours"
    },
    "Shilparamam Arts Village": {
      name: "Shilparamam Arts Village",
      cluster: "cyberabad",
      image: "assets/places/shilparamam.jpg",
      entry: "🎫 ₹60 Entry",
      dwell: "🕒 Dwell: 2.5 hrs",
      status: "🟢 Open Now • Closes 8:30 PM"
    },
    "Hussain Sagar Lake": {
      name: "Hussain Sagar Lake",
      cluster: "central-lakes",
      image: "assets/places/hussain-sagar-lake.jpg",
      entry: "🎫 ₹20 Boat Ride",
      dwell: "🕒 Dwell: 1.5 hrs",
      status: "🟢 Open Now • Closes 10:00 PM"
    },
    "Birla Mandir": {
      name: "Birla Mandir",
      cluster: "central-lakes",
      image: "assets/places/birla-mandir.jpg",
      entry: "🎫 Free Entry",
      dwell: "🕒 Dwell: 1.5 hrs",
      status: "🟢 Open Now • Closes 9:00 PM"
    },
    "Maula Ali Hill": {
      name: "Maula Ali Hill",
      cluster: "central-lakes",
      image: "assets/places/maula-ali-hill.jpg",
      entry: "🎫 Free Entry",
      dwell: "🕒 Dwell: 2.0 hrs",
      status: "🟢 Open Now • Closes 8:30 PM"
    },
    "Paigah Tombs": {
      name: "Paigah Tombs",
      cluster: "old-city",
      image: "assets/places/paigah-tombs.jpg",
      entry: "🎫 Free Entry",
      dwell: "🕒 Dwell: 1.0 hr",
      status: "🟢 Open Now • Closes 5:00 PM"
    },
    "Ramoji Film City": {
      name: "Ramoji Film City",
      cluster: "outskirts",
      image: "assets/places/ramoji-film-city.jpg",
      entry: "🎫 ₹1,350 Entry",
      dwell: "🕒 Dwell: 6.0 hrs",
      status: "🟢 Open Now • Closes 5:30 PM"
    }
  };

  const CLUSTER_DINING_CATALOG = {
    "old-city": {
      "budget-friendly": [
        { name: "Nimrah Cafe", price: "₹50 – ₹100", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Legendary Irani Chai & Osmania Biscuits" },
        { name: "Hotel Shadab", price: "₹100 – ₹200", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Authentic Hyderabadi Dum Biryani" },
        { name: "Pista House Charminar", price: "₹120 – ₹220", img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=150&q=80", desc: "Traditional Haleem & Zafrani Tea" }
      ],
      "premium": [
        { name: "Grand Hotel Abids", price: "₹400 – ₹800", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=150&q=80", desc: "Classic Heritage Mughlai & Biryani" },
        { name: "Paradise Heritage", price: "₹500 – ₹900", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Historic Dum Biryani Specialty" }
      ],
      "luxury": [
        { name: "Adaa at Taj Falaknuma", price: "₹4,500 – ₹8,000", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=150&q=80", desc: "Royal Nizam 6-Course Degustation" },
        { name: "The Jade Room Afternoon Tea", price: "₹3,000 – ₹6,000", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "High Tea Served on Nizam Silverware" }
      ]
    },
    "western-forts": {
      "budget-friendly": [
        { name: "Shah Ghouse Tolichowki", price: "₹150 – ₹250", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Zaffrani Mutton Biryani & Roti" },
        { name: "Mandar Restaurant", price: "₹120 – ₹200", img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=150&q=80", desc: "Deccani Curries & Fresh Kebabs" }
      ],
      "premium": [
        { name: "The Golconda Pavilion", price: "₹800 – ₹1,500", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Deccani Gourmet Feast & Kebabs" },
        { name: "Jewel of Nizam", price: "₹1,000 – ₹1,800", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=150&q=80", desc: "Minaret Fine Dining with Fort View" }
      ],
      "luxury": [
        { name: "Private Nizam Verandah Dining", price: "₹3,500 – ₹7,000", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Slow-cooked Dum Pukht by Master Chefs" },
        { name: "Skyline Heritage Lounge", price: "₹2,500 – ₹5,500", img: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=150&q=80", desc: "Handcrafted Heritage Elixirs & Sunset View" }
      ]
    },
    "cyberabad": {
      "budget-friendly": [
        { name: "Rayalaseema Ruchulu", price: "₹180 – ₹300", img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=150&q=80", desc: "Spicy Telugu Thalis & Ragi Sangati" },
        { name: "Chutneys Hitec City", price: "₹150 – ₹250", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Guntur Idli & 7 Signature Chutneys" }
      ],
      "premium": [
        { name: "Olive Bistro & Bar", price: "₹800 – ₹1,500", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=150&q=80", desc: "Mediterranean Dining Overlooking Durgam Lake" },
        { name: "Flying Spaghetti Monster", price: "₹600 – ₹1,200", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Artisanal Thin-crust Pizzas & Pastas" }
      ],
      "luxury": [
        { name: "Ottimo at ITC Kohenur", price: "₹3,000 – ₹6,000", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=150&q=80", desc: "Pan-Italian Fine Dining & Truffle Risotto" },
        { name: "Yi Jing at ITC Kohenur", price: "₹3,500 – ₹6,500", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Contemporary Chinese Tasting Experience" }
      ]
    },
    "central-lakes": {
      "budget-friendly": [
        { name: "Minerva Coffee Shop", price: "₹100 – ₹200", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Crispy Dosas & Filter Kaapi" },
        { name: "Ohri's 70MM", price: "₹250 – ₹400", img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=150&q=80", desc: "Cinema Themed Buffet near Tank Bund" }
      ],
      "premium": [
        { name: "Waterfront Restaurant", price: "₹700 – ₹1,200", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=150&q=80", desc: "Lakeside Panoramic Dining & Cocktails" },
        { name: "Sahib's Barbeque", price: "₹700 – ₹1,100", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Hyderabadi Live Grill Barbecue Feast" }
      ],
      "luxury": [
        { name: "Dakshin at ITC Kakatiya", price: "₹3,500 – ₹7,000", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Grand South Indian Royal Thali Experience" },
        { name: "Aish at The Park", price: "₹3,000 – ₹6,000", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=150&q=80", desc: "Historic Nizami Recipes in Palatial Silver Interior" }
      ]
    },
    "outskirts": {
      "budget-friendly": [
        { name: "Tara Dining Hall", price: "₹200 – ₹350", img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=150&q=80", desc: "Multi-Cuisine Family Thali in Studio Complex" },
        { name: "Sitara Food Court", price: "₹150 – ₹250", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=150&q=80", desc: "Quick Bites & South Indian Snacks" }
      ],
      "premium": [
        { name: "Shaan-e-Ramoji Restaurant", price: "₹600 – ₹1,200", img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=150&q=80", desc: "Royal Thematic Studio Lunch Buffet" },
        { name: "Galaxy Restaurant", price: "₹700 – ₹1,300", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=150&q=80", desc: "Celebrity-Style Multi-Cuisine Dining" }
      ],
      "luxury": [
        { name: "Sitara Luxury Hotel Dining", price: "₹2,500 – ₹5,000", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=150&q=80", desc: "Exclusive 5-Star Film City Luxury Dining" }
      ]
    }
  };

  // Alias exclusive to luxury across all clusters
  Object.keys(CLUSTER_DINING_CATALOG).forEach(k => {
    CLUSTER_DINING_CATALOG[k]["exclusive"] = CLUSTER_DINING_CATALOG[k]["luxury"];
  });

  const CLUSTER_CONFIG = {
    "old-city": {
      name: "Old City Heritage Core",
      dayTitle: "Old City Heritage",
      subtitle: "Old City Heritage Cluster • Historic Walking Circuit",
      nextStop: { name: "Chowmahalla Palace", eta: "~ 10 min away • 850m", image: "assets/places/chowmahalla-palace.jpg" },
      fallbackPlaces: ["Charminar", "Chowmahalla Palace", "Mecca Masjid"],
      swappables: [
        { name: "Salar Jung Museum", dwell: "2.5 hrs", price: "₹50", reason: "Major art museum & Nizam antiquities" },
        { name: "Mecca Masjid", dwell: "45 mins", price: "Free", reason: "Historic granite mosque near Charminar" },
        { name: "Badshahi Ashurkhana", dwell: "45 mins", price: "Free", reason: "Persian enamel tile royal mourning hall" },
        { name: "Mozamjahi Market", dwell: "1 hr", price: "Free", reason: "Historic clock tower stone fruit market" },
        { name: "Paigah Tombs", dwell: "1 hr", price: "Free", reason: "Exquisite stucco & marble filigree craftsmanship" }
      ]
    },
    "western-forts": {
      name: "Western Forts & Royal Tombs",
      dayTitle: "Western Forts",
      subtitle: "Western Fort & Royal Tombs • 3.2 km Cluster",
      nextStop: { name: "Durgam Cheruvu & Cable Bridge", eta: "~ 15 min away", image: "assets/places/durgam-cheruvu.jpg" },
      fallbackPlaces: ["Golconda Fort", "Qutb Shahi Tombs", "Taramati Baradari"],
      swappables: [
        { name: "Taramati Baradari", dwell: "1.5 hrs", price: "Free", reason: "Sunset music pavilion & acoustic architecture" },
        { name: "Qutb Shahi Tombs", dwell: "2 hrs", price: "₹25", reason: "Landscaped necropolis of 7 Qutb Shahi rulers" },
        { name: "Golconda Fort", dwell: "2.5 hrs", price: "₹25", reason: "Medieval citadel fortress with acoustic dome" }
      ]
    },
    "cyberabad": {
      name: "Cyberabad Modern Corridor",
      dayTitle: "Cyberabad Corridor",
      subtitle: "Hitec City & Modern Cyberabad • 2.5 km Cluster",
      nextStop: { name: "Hussain Sagar Lake", eta: "~ 18 min away", image: "assets/places/hussain-sagar-lake.jpg" },
      fallbackPlaces: ["Durgam Cheruvu Lake", "Shilparamam Arts Village", "Raidurg Skywalk"],
      swappables: [
        { name: "Raidurg Skywalk", dwell: "45 mins", price: "Free", reason: "Elevated covered urban skywalk walkway" },
        { name: "Shilparamam Arts Village", dwell: "2.5 hrs", price: "₹60", reason: "Ethnic craft bazaars & folk performances" },
        { name: "Durgam Cheruvu Lake", dwell: "1.5 hrs", price: "Free", reason: "Lakefront promenade & illuminated bridge" }
      ]
    },
    "central-lakes": {
      name: "Central Lakes & Heights",
      dayTitle: "Central Lakes",
      subtitle: "Central Lakes & Hilltop Heights • 2.0 km Cluster",
      nextStop: { name: "Charminar Monument", eta: "~ 15 min away", image: "assets/places/charminar.jpg" },
      fallbackPlaces: ["Hussain Sagar Lake", "Birla Mandir", "Maula Ali Hill"],
      swappables: [
        { name: "Birla Mandir", dwell: "1.5 hrs", price: "Free", reason: "Hilltop white marble temple with panoramic views" },
        { name: "Maula Ali Hill", dwell: "2 hrs", price: "Free", reason: "Panoramic hilltop viewpoint with 500 stone steps" },
        { name: "Hussain Sagar Lake", dwell: "1.5 hrs", price: "₹20", reason: "Heart-shaped lake & Buddha monolithic statue" }
      ]
    },
    "outskirts": {
      name: "Ramoji Film City Excursion",
      dayTitle: "Film City Excursion",
      subtitle: "Grand Studio Sets & Thematic Cinematic Entertainment",
      nextStop: { name: "Evening Light Show", eta: "~ 5 min away", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=200&q=80" },
      fallbackPlaces: ["Ramoji Film City"],
      swappables: [
        { name: "Action Studio Stunt Show", dwell: "1 hr", price: "Included", reason: "Live stunt coordination and sets" },
        { name: "Mughal Gardens Walk", dwell: "1.5 hrs", price: "Included", reason: "Thematic garden sets and fountains" }
      ]
    }
  };

  // Generate itinerary with custom chosen places, geographically clustered day-wise
  document.getElementById("btn-generate-from-experience")?.addEventListener("click", () => {
    if (selectedCustomPlaces.size === 0) {
      alert("Please select at least 1 place using 'Add Plan +' before generating your custom itinerary.");
      return;
    }

    const chosenList = Array.from(selectedCustomPlaces);
    const totalDays = activePlanDuration || 3;
    const budgetTier = normalizeBudgetTier(currentPlanBudgetTier);
    const travelDynamic = normalizeTravelDynamic(currentPlanDynamic);

    // 1. Group chosen places by micro-cluster
    const clusterBuckets = {};
    chosenList.forEach(pName => {
      const meta = MASTER_PLACES_METADATA[pName] || {
        name: pName,
        cluster: "old-city",
        image: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=400&q=80",
        entry: "🎫 Free Entry",
        dwell: "🕒 Dwell: 1.5 hrs",
        status: "🟢 Open Now • Closes 6:00 PM"
      };
      if (!clusterBuckets[meta.cluster]) clusterBuckets[meta.cluster] = [];
      clusterBuckets[meta.cluster].push(meta);
    });

    // 2. Canonical cluster sequence for smooth city navigation
    const canonicalOrder = ["old-city", "western-forts", "cyberabad", "central-lakes", "outskirts"];
    const chosenClusters = canonicalOrder.filter(c => clusterBuckets[c] && clusterBuckets[c].length > 0);

    // 3. Allocate ONLY the user's chosen places across totalDays, strictly clubbed by location
    const daysPlan = [];

    if (chosenClusters.length === totalDays) {
      // Exactly 1 cluster per day
      chosenClusters.forEach(cKey => {
        daysPlan.push({ clusterKey: cKey, places: [...clusterBuckets[cKey]] });
      });
    } else if (chosenClusters.length > totalDays) {
      // More clusters chosen than totalDays: distribute clusters into totalDays, merging adjacent ones
      for (let d = 0; d < totalDays; d++) {
        daysPlan.push({ clusterKey: null, places: [] });
      }
      chosenClusters.forEach((cKey, idx) => {
        const dayIdx = Math.min(idx, totalDays - 1);
        if (!daysPlan[dayIdx].clusterKey) daysPlan[dayIdx].clusterKey = cKey;
        daysPlan[dayIdx].places.push(...clusterBuckets[cKey]);
      });
    } else {
      // Fewer clusters than totalDays (e.g. 2 clusters for 3 days):
      // Keep each cluster pure! Allocate extra days to the clusters with the most places.
      const daysPerCluster = {};
      chosenClusters.forEach(cKey => { daysPerCluster[cKey] = 1; });
      let extraDays = totalDays - chosenClusters.length;

      while (extraDays > 0) {
        // Find cluster with highest places-to-days ratio that has more places than days
        let bestCluster = null;
        let maxRatio = -1;
        chosenClusters.forEach(cKey => {
          const numPlaces = clusterBuckets[cKey].length;
          if (numPlaces > daysPerCluster[cKey]) {
            const ratio = numPlaces / daysPerCluster[cKey];
            if (ratio > maxRatio) {
              maxRatio = ratio;
              bestCluster = cKey;
            }
          }
        });

        if (bestCluster) {
          daysPerCluster[bestCluster]++;
          extraDays--;
        } else {
          // If no cluster has surplus places (e.g. 1 place per cluster, total places < totalDays)
          break;
        }
      }

      // Split each cluster across its allocated days so locations are never mixed
      chosenClusters.forEach(cKey => {
        const clusterPlaces = clusterBuckets[cKey];
        const numDays = daysPerCluster[cKey];
        const baseCount = Math.floor(clusterPlaces.length / numDays);
        let remainder = clusterPlaces.length % numDays;
        let cursor = 0;

        for (let d = 0; d < numDays; d++) {
          const count = baseCount + (remainder > 0 ? 1 : 0);
          if (remainder > 0) remainder--;
          const slice = clusterPlaces.slice(cursor, cursor + count);
          cursor += count;
          daysPlan.push({ clusterKey: cKey, places: slice });
        }
      });

      // If totalPlaces was less than totalDays, add leisure days at the end
      while (daysPlan.length < totalDays) {
        const lastCluster = chosenClusters[chosenClusters.length - 1] || "old-city";
        daysPlan.push({ clusterKey: lastCluster, places: [] });
      }
    }

    // 4. Build activeItineraryState for each day with STRICTLY the user's chosen places
    for (let d = 1; d <= totalDays; d++) {
      const dayConfig = daysPlan[d - 1] || { clusterKey: "old-city", places: [] };
      const cKey = dayConfig.clusterKey || "old-city";
      const cfg = CLUSTER_CONFIG[cKey] || CLUSTER_CONFIG["old-city"];
      const diningTier = (CLUSTER_DINING_CATALOG[cKey] && (CLUSTER_DINING_CATALOG[cKey][budgetTier] || CLUSTER_DINING_CATALOG[cKey]["luxury"])) || CLUSTER_DINING_CATALOG["old-city"][budgetTier] || CLUSTER_DINING_CATALOG["old-city"]["budget-friendly"];

      const stops = dayConfig.places.map((placeMeta, pIdx) => {
        const foodIdx1 = pIdx % diningTier.length;
        const foodIdx2 = (pIdx + 1) % diningTier.length;
        return {
          id: `exp-d${d}-stop${pIdx + 1}`,
          name: placeMeta.name,
          image: placeMeta.image,
          entry: placeMeta.entry,
          dwell: placeMeta.dwell,
          status: placeMeta.status,
          skipped: false,
          foodBreak: {
            title: "Feeling Hungry? (Within 500m)",
            options: [diningTier[foodIdx1], diningTier[foodIdx2]]
          }
        };
      });

      // No fallback or unselected places injected!
      const hasStops = stops.length > 0;
      const dayTitle = hasStops ? cfg.dayTitle : "Leisure Day";
      const daySubtitle = hasStops
        ? `${cfg.dayTitle} • ${stops.length} Selected ${stops.length === 1 ? 'Stop' : 'Stops'}`
        : "Free Exploration & Leisure Day";

      activeItineraryState[d] = {
        dayNum: d,
        name: dayTitle,
        clusterName: cfg.name,
        subtitle: daySubtitle,
        stops: stops,
        nextStop: stops.length >= 2 ? { name: stops[1].name.split('&')[0].trim(), eta: "~ 10 min away", image: stops[1].image } : (cfg.nextStop || null),
        swappables: cfg.swappables
      };
    }

    // 5. Synchronize Curated Stays to user budget & duration
    renderCuratedStays(travelDynamic, budgetTier);

    // 6. Navigate to Live Itinerary Screen
    switchAppScreen("screen-itinerary");
    setActiveBottomTab("itinerary");
    renderItineraryDay(1);
  });
}

window.togglePlaceSelection = function(btn, placeName) {
  if (selectedCustomPlaces.has(placeName)) {
    selectedCustomPlaces.delete(placeName);
    btn.textContent = "Add Plan ＋";
    btn.classList.remove("added");
  } else {
    selectedCustomPlaces.add(placeName);
    btn.textContent = "Added ✓";
    btn.classList.add("added");
  }
  const counter = document.getElementById("count-selected-places");
  if (counter) counter.textContent = selectedCustomPlaces.size;
  const stickyBtn = document.getElementById("btn-generate-from-experience");
  if (stickyBtn) {
    stickyBtn.style.display = selectedCustomPlaces.size > 0 ? "flex" : "none";
  }
};

// --------------------------------------------------------------------------
// 14. Screen 6.0: Saved Itinerary Controller (Day-Wise Sequential Places)
// --------------------------------------------------------------------------
window.renderSavedItinerary = function() {
  const container = document.getElementById("saved-itinerary-feed");
  if (!container) return;
  container.innerHTML = "";

  // 1. Update Trip Overview Card details
  const datesLabel = document.getElementById("saved-chip-dates");
  if (datesLabel) {
    const diffDays = Math.round((calReturnDate.getTime() - calArrivalDate.getTime()) / (1000 * 60 * 60 * 24));
    const nights = Math.max(1, diffDays);
    const days = nights + 1;
    datesLabel.textContent = `${formatDateDisplay(calArrivalDate)} – ${formatDateDisplay(calReturnDate)} (${days} Days / ${nights} Nights)`;
  }

  const dynamicLabel = document.getElementById("saved-chip-dynamic");
  if (dynamicLabel) {
    dynamicLabel.textContent = `${currentPlanDynamic} Traveller`;
  }

  const budgetLabel = document.getElementById("saved-chip-budget");
  if (budgetLabel) {
    const norm = normalizeBudgetTier(currentPlanBudgetTier);
    budgetLabel.textContent = `${norm.charAt(0).toUpperCase() + norm.slice(1)}`;
  }

  // Count total planned stops
  let totalStopsCount = 0;
  const totalDays = Math.min(4, Math.max(1, activePlanDuration || 3));

  for (let d = 1; d <= totalDays; d++) {
    const dayData = activeItineraryState[d];
    if (dayData && dayData.stops) {
      totalStopsCount += dayData.stops.filter(s => !s.skipped).length;
    }
  }

  const stopsLabel = document.getElementById("saved-chip-stops");
  if (stopsLabel) {
    stopsLabel.textContent = `${totalStopsCount} Planned Stops`;
  }

  // 2. Render each day sequentially with its verified places
  for (let d = 1; d <= totalDays; d++) {
    const dayData = activeItineraryState[d];
    if (!dayData) continue;

    const dayGroup = document.createElement("div");
    dayGroup.className = "saved-day-group";

    // Compute calendar date for this day
    const dayDate = new Date(calArrivalDate.getTime() + (d - 1) * 86400000);
    const dayDateStr = dayDate.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

    // Day Header
    dayGroup.innerHTML = `
      <div class="saved-day-header-pill">
        <div class="saved-day-pill-left">
          <span class="saved-day-tag">DAY ${d}</span>
          <span class="saved-day-cluster-title">${dayData.clusterName || dayData.name}</span>
        </div>
        <span class="saved-day-date-text">${dayDateStr}</span>
      </div>
      <div class="saved-day-places-list" id="saved-day-${d}-places"></div>
    `;

    const placesList = dayGroup.querySelector(`#saved-day-${d}-places`);

    // Sequential stops
    const activeStops = dayData.stops || [];
    let stopSequenceIndex = 1;

    activeStops.forEach((stop, idx) => {
      if (stop.skipped) return;

      const card = document.createElement("div");
      card.className = "saved-place-item-card";
      card.title = `Click to view in Live Itinerary (Day ${d})`;

      card.innerHTML = `
        <div class="saved-stop-seq-badge">${stopSequenceIndex}</div>
        <div class="saved-stop-thumb-box">
          <img src="${stop.image}" alt="${stop.name}" class="saved-stop-thumb-img" />
        </div>
        <div class="saved-stop-info-col">
          <h4 class="saved-stop-name">${stop.name}</h4>
          <div class="saved-stop-meta-row">
            <span class="saved-stop-meta-pill">${(stop.entry || 'Free Entry').replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '').trim()}</span>
            <span class="saved-stop-meta-pill">${(stop.dwell || '1.5 hrs').replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '').trim()}</span>
          </div>
          <div class="saved-stop-hours-row">
            <span>●</span> ${stop.status || 'Verified Stop'}
          </div>
        </div>
        <div class="saved-stop-view-arrow">›</div>
      `;

      // Clicking opens this stop directly in Screen 3.0 Live Itinerary
      card.addEventListener("click", () => {
        switchAppScreen("screen-itinerary");
        setActiveBottomTab("itinerary");
        renderItineraryDay(d);
      });

      placesList.appendChild(card);
      stopSequenceIndex++;
    });

    container.appendChild(dayGroup);
  }
};
