# Phase 5: Visual Design System, Design Tokens & Editorial Styling

**Project Title:** Hyderabad & Telangana Hyper-Local, Budget-Intelligent Trip Planner  
**Creative Director & Product Lead:** Fashion Communication, NIFT Hyderabad  
**Technical Project Architect:** Antigravity (AGY)  
**Lifecycle Stage:** Phase 5 — Visual Design System, Design Tokens & Screen-by-Screen Aesthetic Alignment  
**File Location:** `c:\Users\ANKITA\Documents\Ankita_BD-24-618\PHASE5_OUTPUTS.md`  
**Core Reference for Screen 1.0:** `media_1795464756555_73df153e.jpg` (Official High-Fidelity Dashboard Artwork)

---

## 1. Executive Summary & Aesthetic Direction

In Phase 5, the structural wireframes and data models locked in Phase 4 are transformed into a **culturally resonant, high-fashion editorial visual system**. Rooted in Hyderabad’s rich material culture, the aesthetic merges the warmth of sunbaked Deccani sandstone, vintage Irani chai ceramics, and Nizami royal regalia with high-legibility modern mobile utility.

### Core Visual Principles:
1. **Warm Canvas Atmosphere**: Replacing stark white digital backdrops with a gentle, breathable, sun-drenched parchment wash (`#FAF5EE` to `#FDF8F3`).
2. **Deccani Terracotta Brand Anchor**: A vibrant, appetizing, high-contrast terracotta burnt-orange (`#DE6138`) that commands primary actions and active states.
3. **Dual-Voice Typography System**: Monumental, high-contrast serif headlines (*Playfair Display*) paired with clean, utilitarian, high-contrast geometric sans-serif metadata (*Plus Jakarta Sans*).
4. **Soft Tactile Materiality**: 24px pill-soft rounded corners, diffused ambient drop shadows (`rgba(189, 83, 56, 0.07)`), playful hand-drawn sticky sketch notes, and delicate botanical flourishes.

---

## 2. Cultural Moodboard & Semantic Color Token Matrix

### 2.1 Cultural Swatch Foundations

| Swatch Name | Inspiration & Cultural Context | Hex Code | Role in UI System |
| :--- | :--- | :--- | :--- |
| **Parchment Ivory** | Aged Basra pearl parchment & cotton khadi | `#FAF5EE` | App canvas background, viewport base |
| **Alabaster Surface** | Polished Chowmahalla marble courtyards | `#FFFFFF` | Primary elevated card bodies |
| **Deccani Terracotta** | Clay kulhads & roasted Irani chai spices | `#DE6138` | Primary CTA buttons, active timeline nodes, active tab icon |
| **Deep Charminar Stone** | Deep Bidri engraving charcoal & ironwork | `#1C2026` | Hero titles, monument headlines, high-contrast text |
| **Qutb Shahi Granite** | Weathered fortress stone & shaded stone arches | `#5C6068` | Secondary metadata, dwell time labels, inactive icons |
| **Sunlit Zari Gold** | Nizami gold leaf zari thread & tea sparkle | `#E5A83B` | Sparkle stars (`✨`), ratings, special status accents |
| **Peach Kulhad Wash** | Soft baked clay tea cup & watercolor sky | `#FDE8D8` | Active trip tag background, badge highlights |
| **Kraft Sketch Note** | Vintage travel journal tape & memo paper | `#FCF1CF` | Playful hand-drawn notes (*"Let's keep going!"*) |
| **Deccan Garden Herb** | Lush neem & tamarind palace garden leaves | `#68735C` | Subtle botanical corner leaf flourishes |

### 2.2 Semantic CSS Variables Token Matrix

```css
:root {
  /* Surface & Canvas Tokens */
  --bg-canvas: #FAF5EE;
  --bg-card: #FFFFFF;
  --bg-card-warm: #FFFDFB;
  --bg-hero-gradient: linear-gradient(180deg, #FDF8F3 0%, #FAF5EE 100%);
  --bg-promo-gradient: linear-gradient(135deg, #FBF2E8 0%, #F5DEC9 100%);

  /* Brand & Accent Tokens */
  --color-terracotta: #DE6138;
  --color-terracotta-dark: #C44D26;
  --color-terracotta-soft: #FDE8D8;
  --color-gold-sparkle: #E5A83B;
  --color-note-yellow: #FCF1CF;
  --color-note-border: rgba(235, 215, 160, 0.7);

  /* Typography Colors */
  --color-charcoal: #1C2026;
  --color-charcoal-sub: #2D3139;
  --color-slate: #5C6068;
  --color-slate-light: #6A707C;

  /* Line & Divider Tokens */
  --color-border: #E8E1D8;
  --color-border-card: rgba(226, 216, 204, 0.7);
  --color-stepper-inactive: #E8E1D9;
  --color-stepper-pending: #ECE5DC;

  /* Semantic Feedback Tokens */
  --color-status-open: #28724F;
  --color-status-open-soft: #EBF4EC;
  --color-sos-red: #DE5E43;
  --color-sos-red-dark: #C54E28;
}
```

---

## 3. Typographic Voice & Editorial Scale Hierarchy

### 3.1 Typographic Pairing Philosophy
* **Display & Emotional Voice (*Playfair Display* / Serif)**:
  Used exclusively for monumental headlines, emotional narrative quotes, and evocative titles (*"Explore Hyderabad"*, *"at your pace"*, *"Plan a New Trip"*). It gives the product the timeless editorial gravitas of a luxury fashion travel monograph.
* **Utility & Operational Voice (*Plus Jakarta Sans* / Geometric Sans)**:
  Used for fast, frictionless cognitive scanning: stepper labels, ticket tariffs, cluster titles, dwell times, and CTA buttons.

### 3.2 Typographic Hierarchy Scale

| Token Name | Font Family | Size / Line Height | Weight & Style | Tracking | Primary UI Use Case |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--type-hero-display` | Playfair Display | 31px / 36px | 700 Bold, Normal | -0.3px | Screen 1.0 main title: *"Explore Hyderabad"* |
| `--type-hero-cursive` | Playfair Display | 22px / 28px | 600 SemiBold, Italic | 0px | Hero subtitle: *"at your pace ✨"* |
| `--type-promo-title` | Playfair Display | 24px / 28px | 700 Bold, Normal | -0.2px | Promo card title: *"Plan a New Trip"* |
| `--type-section-title`| Plus Jakarta Sans| 17px / 22px | 700 Bold, Normal | 0px | Section header: *"🧭 Explore More"* |
| `--type-card-title` | Plus Jakarta Sans| 15px / 19px | 700 Bold, Normal | 0px | Active trip: *"Day 1: Old City Heritage Cluster"* |
| `--type-card-meta` | Plus Jakarta Sans| 11.5px / 16px| 600 SemiBold, Normal| 0px | *"📍 Next Stop: Chowmahalla Palace • 11:30 AM"* |
| `--type-btn-cta` | Plus Jakarta Sans| 13px / 16px | 700 Bold, Normal | +0.2px | Button labels: *"Open Itinerary ➔"* |
| `--type-badge-pill` | Plus Jakarta Sans| 11px / 14px | 700 Bold, Normal | 0px | Active trip pill: *"💼 Your Active Trip"* |
| `--type-stepper-label`| Plus Jakarta Sans| 8.5px / 10px | 600 SemiBold, Normal| 0px | Stepper stops: *"Charminar"*, *"Laad Bazaar"* |
| `--type-sketch-note` | Plus Jakarta Sans| 10px / 12px | 700 Bold, Normal | 0px | Post-it memo: *"Let's keep going!"* |

---

## 4. Tactile Surface Materiality & Microcopy Voice Matrix

### 4.1 Tactile Materiality & Elevation Tokens

```css
:root {
  /* Corner Radii */
  --radius-pill: 999px;
  --radius-card-outer: 24px;
  --radius-card-inner: 18px;
  --radius-city-card: 20px;
  --radius-note: 4px;

  /* Ambient Multi-Layer Shadows */
  --shadow-card: 0 10px 28px rgba(189, 83, 56, 0.07), 0 2px 6px rgba(0, 0, 0, 0.03);
  --shadow-btn-cta: 0 4px 14px rgba(222, 97, 56, 0.35);
  --shadow-city-card: 0 6px 16px rgba(0, 0, 0, 0.08);
  --shadow-note: 0 2px 6px rgba(0, 0, 0, 0.05);
}
```

### 4.2 Microcopy & Personality Voice Matrix
Rather than clinical, detached system prompts, the microcopy sounds like a warm, cultured local connoisseur:

| UI Touchpoint | Traditional / Robotic Copy | Our Warm Hyderabadi Editorial Microcopy |
| :--- | :--- | :--- |
| **Hero Title** | "Search Hyderabad attractions" | *"Explore Hyderabad at your pace ✨"* |
| **Trip Stepper Tag** | "Active route: Day 1" | *"💼 Your Active Trip"* |
| **Progress Stepper Note**| "Resume navigation" | *"╲ │ ╱ Let's keep going! ⤹"* (Handwritten sketch note) |
| **Next Step Pointer** | "Next destination: Chowmahalla"| *"📍 Next Stop: Chowmahalla Palace • 11:30 AM"* |
| **Itinerary Action** | "View Day 1 Map" | *"✈️ Open Itinerary ➔"* |
| **New Trip Entry** | "Create custom trip" | *"Plan a New Trip (with dashed paper plane trail)"* |
| **Destination Discovery**| "Popular Cities" | *"🧭 Explore More — View All ➔"* |

---

## 5. Screen 1.0 (Dashboard) Component-by-Component Spec

*Directly corresponding to Reference Image `media_1795464756555_73df153e.jpg`*

### 5.1 Top App Bar Row
* **Location Pill (`.location-dropdown-pill`)**:
  * Shape: Full pill (`border-radius: 999px`).
  * Surface: `#FFFFFF` with border `1px solid #E8E1D8` and shadow `0 2px 6px rgba(0,0,0,0.03)`.
  * Contents: Warm terracotta map pin (`📍`), bold charcoal text (`Hyderabad, Telangana`), subtle slate chevron (`∨`).
* **Emergency SOS Trigger (`.btn-sos-top`)**:
  * Surface: Rich terracotta-red gradient (`#DE5E43` to `#C54E28`), pill shaped.
  * Icon: White shield with cross (`🛡️`), text `SOS` (Bold white, 12px).
* **User Profile Avatar (`.user-avatar-small`)**:
  * Size: 32px diameter circle.
  * Border: 1.5px solid `#FFFFFF`, soft ambient drop shadow.

### 5.2 Hero Watercolor Vignette
* **Left Text Column**:
  * Title line 1: `Explore Hyderabad` (31px, Bold Serif `#1C2026`).
  * Title line 2: `at your pace ✨` (22px, Italic Serif `#1C2026`, gold sparkle `#E5A83B`).
  * Underline Accent: Subtle radial-gradient brushstroke curve (`125px x 6px`).
* **Right Architectural Illustration (`.plan-hero-landmark-bg`)**:
  * 168px wide architectural watercolor of the historic Charminar minarets.
  * Soft feathered elliptical radial mask seamlessly blending stone masonry into the warm parchment background with birds in flight.

### 5.3 Active Trip Card (`.home-ongoing-trip-card`)
* **Physical Shell**:
  * Border-radius: `24px`.
  * Surface: `#FFFFFF` with `1px solid rgba(226, 216, 204, 0.7)`.
  * Ambient shadow: `0 10px 28px rgba(189, 83, 56, 0.07)`.
* **Left Image Box (`.ongoing-trip-thumb-box`)**:
  * Width: 98px, Min-height: 168px, Border-radius: 18px.
  * Shows sunlight-bathed ornate stone arches of Chowmahalla Palace / Charminar gateway.
* **Right Information Column**:
  * Top Row:
    * Tag: `💼 Your Active Trip` on `#FDE8D8` peach pill.
    * Tilted Note: `#FCF1CF` sticky note rotated at `+3deg` with sketch rays `╲ │ ╱`, *"Let's keep going!"*, and curving pointer arrow.
  * Cluster Title: `Day 1: Old City Heritage Cluster` (15px Bold `#1C2026`).
  * Next Landmark: `📍 Next Stop: Chowmahalla Palace • 11:30 AM`.
  * Progress Stepper:
    * 4 nodes: `Charminar` (✓ done), `Laad Bazaar` (✓ done), `Chowmahalla Palace` (pending), `Evening Spot` (pending).
    * Active connecting line is solid terracotta `#DE6138`.
    * Inactive connecting lines are soft stone `#E8E1D9`.
  * Primary Action CTA:
    * Full-width pill button: `Open Itinerary ➔` with paper plane icon.
    * Background: `#DE6138`, hover `#C44D26`, shadow `0 4px 14px rgba(222, 97, 56, 0.35)`.

### 5.4 Plan a New Trip Promo Card (`.plan-new-trip-promo-banner`)
* **Physical Shell**:
  * Surface: `#FBF2E8` to `#F5DEC9` warm peach gradient.
  * Border-radius: `24px`, Border: `1px solid rgba(230, 205, 185, 0.7)`.
* **Left Elements**:
  * Gold sparkle icon `✨`.
  * Two-line title: `Plan a`<br>`New Trip` (24px Bold Serif).
  * Circular terracotta chevron button `( > )` (32px circle).
* **Center / Right Illustrations**:
  * Arched dashed flight path with small flying folded origami paper airplane.
  * Classic leather traveler suitcase with brass buckled straps, explorer fedora hat, and unfolded topographic world map.

### 5.5 Explore More Horizontal Carousel (`.explore-more-section`)
* **Header**: Circular terracotta compass badge (`🧭`), title `Explore More`, and `View All ➔` link.
* **Cards**:
  * Size: 126px width x 154px height, `20px` border radius.
  * Destinations: `📍 Ranchi`, `📍 Lucknow`, `📍 Mumbai`, `📍 Varanasi`.
  * Styling: Deep photo imagery with bottom gradient shadow overlay and crisp white pin labels.

### 5.6 Fixed Dock Navigation Bar (`.bottom-tab-bar`)
* **Frosted Surface**: 64px height, `rgba(255, 253, 250, 0.94)` with `backdrop-filter: blur(20px)`.
* **Tab Dividers**: Subtle vertical hairline dividers (`1px x 24px rgba(216, 205, 192, 0.55)`) separating each tab.
* **Active Accent**: Active tab (`Home`) glows in vibrant `#DE6138` with filled home glyph.
* **Botanical Accents**: Delicate neem leaf branch illustrations subtly framing the bottom corners (`🌿`).
* **iOS Home Indicator**: 134px x 5px dark pill centered at the bottom of the device shell.

---

## 6. Screen 2.0 (Plan a New Trip) Component-by-Component Spec

*Directly corresponding to Reference Image `media_1795432829635_4381baac.jpg`*

### 6.1 Top Bar & Hero Vignette
* **Header**: Seamless header row identical to Screen 1.0 with location pill (`📍 Hyderabad, Telangana ∨`), emergency SOS button, and circular user avatar.
* **Hero Headline**:
  * Title line 1: `Plan a New Trip` (Playfair Display 31px, Bold Serif `#1C2026`).
  * Title line 2: `Let's explore more ✨` (Playfair Display 22px, Italic Serif `#1C2026`, gold sparkle `#E5A83B`).
  * Accent: Brushstroke radial curve underneath.
  * Right: Charminar watercolor illustration backdrop with soft feathered mask.

### 6.2 Master Planning Container (`.planning-master-container`)
* **Physical Shell**:
  * Surface: `#FFFFFF` with `1px solid rgba(226, 216, 204, 0.7)` and 24px border radius.
  * Ambient Shadow: `0 8px 24px rgba(60, 40, 20, 0.06)`.
  * Position: Relative, housing the `.card-flight-trail` dashed airplane trail at the top-right corner.
* **Section 1: Destination Search Bar (`.destination-search-box`)**:
  * Capsule input pill with `border-radius: 999px`, background `#FAF2EA`, border `1px solid #E8DCCF`.
  * Left icon: `🔍`, Right icon: `✈️`.
  * Typography: 13px SemiBold, `#1C2026`, placeholder: *"Where do you want to go?"*.
* **Section 2: Trip Dates (`.trip-dates-pair-row`)**:
  * Two side-by-side rounded button pills: `[ 📅 Arrival Date › ]` and `[ 📅 Return Date › ]`.
  * Surface: `#FAF8F5`, border `1px solid #E8E1D8`, right chevron `›`.
* **Section 3: Travel Dynamic (`.dynamic-toggle-grid`)**:
  * 3 segmented selector cards: `👤 Solo`, `👥 Duo`, `👨‍👩‍👧‍👦 Family`.
  * Active state: Solid white card with vibrant terracotta border (`#DE6138`), terracotta text, and subtle ambient lift shadow.
* **Section 4: Budget Range (`.budget-tier-container-stack`)**:
  * 3 accordion tiers:
    1. `👛 Budget Friendly`: Sub-ranges Baseline Saver (`₹1,500 – ₹2,000 / day`), Mid Comfort (`₹2,000 – ₹2,800 / day`), Plus Deluxe (`₹2,800 – ₹3,500 / day`).
    2. `👑 Premium`: Sub-ranges (`₹4,500 – ₹6,000 / day`, `₹6,000 – ₹8,500 / day`, `₹8,500 – ₹12,000 / day`).
    3. `💎 Luxury`: Sub-ranges (`₹15,000 – ₹25,000 / day`, `₹25,000 – ₹40,000 / day`, `₹40,000+ / day`).
  * Styling: Rounded container with chevron arrow `›`, expandable sub-range pills highlighting selected tariff.
* **Section 5: Experience Choice (`.experience-illustrations-grid`)**:
  * Card 1: `🎒 1st Timer`
    * Square peach illustration box (`#FDE8DE`, border `#F5CEBC`, yellow backpack `🎒`).
    * Radio circle at top-right.
    * Heading: `1st Timer`, Subtitle: *"A perfect start to your journey!"*.
  * Card 2: `🔭 Experience Explorer`
    * Square lavender illustration box (`#ECE6F8`, border `#DCD0F2`, blue binoculars `🔭`).
    * Radio circle at top-right.
    * Heading: `Experience Explorer`, Subtitle: *"Discover more, go deeper!"*.
* **Primary CTA Button (`.btn-generate-itinerary-hero`)**:
  * Full-width terracotta pill (`#DE6138`, hover `#C44D26`, shadow `0 4px 14px rgba(189, 83, 56, 0.35)`).
  * Left sketch rays: `╲ │ ╱`.
  * Icon: Paper airplane `✈️`.
  * Label: `Generate Itinerary ➔`.
  * Right sketch rays: `╲ │ ╱`.

---

## 7. Screen 3.0 (Live Itinerary — "Your Itinerary") Component-by-Component Spec

*Directly corresponding to Reference Image `media_1795433517094_a6ae0db1.jpg`*

### 7.1 Top Navigation & Hero Banner
* **Navigation Header**:
  * Back arrow: `←` (left).
  * Title: `Your Itinerary` (Playfair Display 22px Bold Serif).
  * Right actions: Folded map glyph (`🗺️`), terracotta SOS pill (`+ SOS`), and circular user avatar.
* **Hero Banner (`.itinerary-hero-banner`)**:
  * Cursive quote: *"Your trip, well planned ✨"* (Playfair Display italic serif).
  * Watercolor Charminar minaret backdrop and terracotta pin accent (`📍`).

### 7.2 Stays Quick-Access Banner (`.view-stays-top-banner`)
* Oval hotel thumbnail on left (`50px x 50px`, rounded corners `14px`).
* Title: `🛏️ View Stays`, Subtitle: *"Find the best stays nearby"*.
* Action: Right chevron `›`. Tapping transitions smoothly to Screen 4.0 (Curated Stays).

### 7.3 Day Switcher Segmented Pills (`.itinerary-days-pill-row`)
* Horizontal scroll of rounded day pills:
  * Active pill: Solid terracotta `#DE6138` with white text (`📍 Day 1: Old City (Active)`).
  * Inactive pills: Soft cream `#FAF8F5`, border `1px solid #E8E1D8`, dark text (`Day 2: Western Forts`, `Day 3: Cyberabad`).

### 7.4 Continuous Vertical Timeline Rail & Stop Cards
* **Left Continuous Rail (`.itinerary-timeline-rail`)**:
  * Continuous 3px solid terracotta vertical spine line connecting all stops.
  * Circular node badges (`(1)`, `(2)`, `(3)`) in solid terracotta with crisp white numerals.
* **Stop Card Body (`.itin-stop-card`)**:
  * High-polish white card with 20px border radius, subtle drop shadow.
  * Monument photograph with rounded corners (`14px`).
  * Badges row: `🎫 ₹25 Entry` pill and `🕒 Dwell: 1.5 hrs` pill.
  * Monument Title: e.g., `Golconda Fort` (Playfair Display 16px).
  * Real-time status: `🟢 Open Now • Closes 5:30 PM`.
  * Micro-action buttons:
    * `[ ⇅ Reorder ]` (tap to shift stop position up/down).
    * `[ ⇄ Swap ]` (triggers bottom sheet modal with same-cluster alternatives < 1.5 km).
    * `[ ✕ Skip Stop ]` (marks stop skipped, recalculating remaining day dwell budget).
* **Contextual Food Radar Card (`.itin-food-radar-card`)**:
  * Header: `🍴 Feeling Hungry? (Within 500m)` with `View Options ›`.
  * Horizontal scroll of verified authentic local eateries (e.g., `Nimrah Cafe & Bakery`, `Hotel Shadab`) with ratings, price range, and signature dishes.

### 7.5 Floating Next Stop Banner
* Elevated terracotta bottom pill floating over the viewport:
  * `Next Stop: Golconda Fort • ~ 20 min away ›`.

---

## 8. Screen 4.0 (Curated Stays) Component-by-Component Spec

*Directly corresponding to Reference Image `media_1795435632279_6cd129b7.jpg`*

### 8.1 Header & Hero
* **Navigation Header**: `← Curated Stays`, folded map glyph (`🗺️`), `+ SOS`, and user avatar.
* **Hero Banner**: *"Stay your way in Hyderabad ✨"* in Playfair Display italic serif, terracotta pin accent (`📍`), and Charminar watercolor watermark.

### 8.2 Horizontal Stay Tier Filter Chips (`.stays-filter-scroll-row`)
* Single-select filter pills in horizontal scroll:
  1. `[ 🛏️ All Stays ]` (Active: Solid terracotta `#DE6138`, white text).
  2. `[ 💼 Budget-Friendly ]` (Cream pill `#FFF`, border `#E8E1D8`).
  3. `[ 💎 Premium ]` (Cream pill `#FFF`, border `#E8E1D8`).
  4. `[ ⭐ Exclusive ]` (Cream pill `#FFF`, border `#E8E1D8`).

### 8.3 Stay Cards Feed (`.stay-listing-card`)
* High-fidelity hotel listing cards:
  * Photo Slider: 165px height, rounded corners `16px`, with photo pagination dots (`.stay-dots-indicator`).
  * Rating Badge: Floating glassmorphic pill at top-right: `⭐ 4.6 (128 reviews)`.
  * Name & Location: e.g., `Zostel Hyderabad` or `Taj Falaknuma Palace`, location subtitle `📍 Banjara Hills • 2.1 km from center`.
  * 2x2 Amenity Chips: `[ 📶 High-speed WiFi ]`, `[ ❄️ AC ]`, `[ 🍳 Breakfast Included ]`, `[ 🏊 Pool ]`.
  * Price & Booking: `₹799 / night` (or `₹12,999 / night` for exclusive tier) with `View Details →` terracotta CTA.

### 8.4 Bottom Bespoke Concierge Banner (`.custom-stays-bottom-banner`)
* Warm peach container (`#FDF2E9`, border `#F6D8C2`, border-radius `20px`):
  * Left: `🛏️✨` icon, title *"Looking for something specific?"*, subtitle *"Explore more stay options for your trip."*.
  * Right: Terracotta arrow `›`.

---

## 9. Screen 5.0 (Experience Explorer — Self-Planner) Component-by-Component Spec

*Directly corresponding to Reference Image `media_1795436112703_bbb3352d.jpg`*

### 9.1 Top Bar & Architectural Landmark
* **Left Landmark Art (`.exp-header-landmark-left`)**: Soft sepia watercolor vignette of Charminar minarets in the top-left background.
* **Header Row**: Back button (`←`), location dropdown pill (`📍 Hyderabad ∨`), `+ SOS` pill, avatar.

### 9.2 Hero Headline & Looping Airplane Vector
* **Headline**: `Experience Explorer` (Playfair Display 24px Bold Serif).
* **Script Subtitle**: `Plan by Yourself ✍️` (Playfair Display italic serif with quill pen emoji).
* **Flight Trail (`.exp-paper-plane-trail`)**: Looping dotted terracotta trail with flying paper plane (`- - - ✈️`).

### 9.3 Search Bar & Filter Controls
* **Search Input (`.exp-search-bar-wrap`)**:
  * Pill input: `🔍 Search for places...` (`#FFFFFF`, border `#E8E1D8`, border-radius `999px`).
  * Filter Modal Button (`.exp-filter-modal-btn`): Circular button with sliders glyph (`🎛️`).
* **Filter Chips Row (`.exp-filter-scroll-row`)**:
  * `✨ All` (Solid terracotta active).
  * `Under ₹100`, `Under ₹200`, `Dwell < 1.5hr`, `Dwell < 2hr`, `Dwell < 3hr`.

### 9.4 2-Column Places Grid (`.exp-places-2col-grid`)
* Exact visual order matching the reference specification:
  1. `Charminar` (★ 4.7 • 🏷️ ₹50 • 🕒 ~1 hr)
  2. `Golconda Fort` (★ 4.6 • 🏷️ ₹25 • 🕒 ~1.5 hrs)
  3. `Laad Bazaar` (★ 4.5 • 🏷️ ₹50 • 🕒 ~2 hrs)
  4. `Hussain Sagar Lake` (★ 4.6 • 🏷️ ₹20 • 🕒 ~1.5 hrs)
  5. `Chowmahalla Palace` (★ 4.7 • 🏷️ ₹100 • 🕒 ~1.5 hrs)
  6. `Qutb Shahi Tombs` (★ 4.5 • 🏷️ ₹30 • 🕒 ~1.5 hrs)
  7. `Taramati Baradari` (★ 4.4 • 🏷️ Free • 🕒 ~1.5 hrs)
  8. `Durgam Cheruvu Lake` (★ 4.6 • 🏷️ Free • 🕒 ~2 hrs)
  9. `Raidurg Skywalk` (★ 4.5 • 🏷️ Free • 🕒 ~1 hr)
  10. `Shilparamam Arts Village` (★ 4.5 • 🏷️ ₹60 • 🕒 ~2.5 hrs)
  11. `Mecca Masjid` (★ 4.6 • 🏷️ Free • 🕒 ~45 mins)
  12. `Badshahi Ashurkhana` (★ 4.5 • 🏷️ Free • 🕒 ~45 mins)
  13. `Mozamjahi Market` (★ 4.4 • 🏷️ Free • 🕒 ~1 hr)
  14. `Salar Jung Museum` (★ 4.6 • 🏷️ ₹50 • 🕒 ~2.5 hrs)
  15. `Birla Mandir` (★ 4.7 • 🏷️ Free • 🕒 ~1.5 hrs)
  16. `Maula Ali Hill` (★ 4.6 • 🏷️ Free • 🕒 ~2 hrs)
  17. `Paigah Tombs` (★ 4.4 • 🏷️ Free • 🕒 ~1 hr)
  18. `Ramoji Film City` (★ 4.6 • 🏷️ ₹1,350 • 🕒 Full Day)
* **Place Card Tactile Styling**:
  * Rounded container with 18px radius, white surface, subtle drop shadow.
  * Photo thumbnail (`105px` height, rounded top corners).
  * Place name in bold serif (`13px`), rating in bold dark slate.
  * Meta row: Price and dwell duration.
  * **Add Button (`.btn-add-place-plan`)**:
    * Unselected: Soft peach-terracotta pill (`#F4C4BA`, border `#F0BCB1`, text `#4A2B24`, label: `Add Plan +`).
    * Selected / Added: Solid terracotta pill (`#DE6138`, white text, label: `✓ Added`).

### 9.5 Sticky Itinerary Generation CTA
* Sticky bottom bar: `🧭 Generate My Itinerary (X Chosen) ➔` (`.btn-exp-generate-cta` / `.exp-sticky-itinerary-cta`).
* Respects user-selected places strictly without adding unauthorized external stops. Clubs places intelligently by geographical micro-clusters (Old City, Western Forts, Cyberabad).

---

## 10. Master Verification & Git Sync Matrix

| Screen | Reference Image ID | HTML Markup Sync | CSS Styling Sync | Interactive JS Handlers |
| :--- | :--- | :---: | :---: | :---: |
| **Screen 1.0: Active Trip Dashboard** | `media_1795493803292_36ab661a.jpg` (`media_1795464756555_73df153e.jpg`) | **Verified** | **Verified** | **Verified** |
| **Screen 2.0: Plan A New Trip** | `media_1795494822671_9363528b.jpg` (`media_1795432829635_4381baac.jpg`) | **Verified** | **Verified** | **Verified** |
| **Screen 3.0: Live Itinerary ("Your Itinerary")** | `media_1795495693829_40199ea5.jpg` (`media_1795433517094_a6ae0db1.jpg`) | **Verified** | **Verified** | **Verified** |
| **Screen 4.0: Curated Stays** | `media_1795496755533_35d05810.jpg` (`media_1795435632279_6cd129b7.jpg`) | **Verified** | **Verified** | **Verified** |
| **Screen 5.0: Experience Explorer** | `media_1795436112703_bbb3352d.jpg` | **Verified** | **Verified** | **Verified** |

---

## 11. Screen 2.0 Detailed Component & Visual Specifications (`media_1795494822671_9363528b.jpg`)

1. **Top Header & Status Bar**:
   - iOS native status bar icons: `9:41`, signal bars, Wi-Fi, battery.
   - Left pill: `📍 Hyderabad, Telangana ∨` (`#FFFFFF` capsule with subtle shadow).
   - Right controls: `+ SOS` pill in warm salmon-terracotta (`#E06D53`), user circular portrait avatar.
2. **Hero Header with Charminar Sky Wash**:
   - Title: `Plan a New Trip` (Playfair Display 28px bold serif in deep charcoal `#1C1D1F`).
   - Cursive subtitle: `Let's explore more ✨` with warm gold four-point sparkle and subtle calligraphic underline brush stroke.
   - Background watercolor silhouette of Charminar with silhouetted birds (`^ ^ ^`) and architectural hatch marks.
3. **Master Planning Container & Dotted Flight Trail**:
   - White tactile container (`26px` border-radius, soft diffused shadow).
   - Top-right corner features an angled paper plane with dashed loop flight trail leading to the horizon.
4. **Input & Selection Hierarchy**:
   - **Section 1: Your Destination**: Pale blush capsule (`#FAF2EA`) with `🔍 Where do you want to go?`, real-time autocomplete suggestions popup.
   - **Section 2: Trip Dates**: Side-by-side pill buttons (`📅 Arrival Date ›`, `📅 Return Date ›`) opening custom date picker modal.
   - **Section 3: Travel Dynamic**: Segmented 3-card selector (`👤 Solo`, `👥 Duo`, `👨‍👩‍👧‍👦 Family`) with active terracotta border and subtle warm elevation.
   - **Section 4: Budget Range**: 3 clean stacked expandable tiers (`👛 Budget Friendly ›`, `👑 Premium ›`, `💎 Luxury ›`). Expanding reveals calibrated daily sub-ranges that dynamically adjust recommended stays and dining tiers.
   - **Section 5: Experience Choice**: Two curated illustrated cards:
     - **1st Timer Card**: Warm peach background (`#FDF1EA`), custom vector illustration of vintage leather backpack with front straps, brass buckles, side pockets, ground mound with green foliage, and birds in flight. Title: `1st Timer`, Subtitle: `A perfect start to your journey!`.
     - **Experience Explorer Card**: Soft lavender background (`#F2EEFA`), custom vector illustration of dark field binoculars with cyan optical lens reflections, central focus knob, ground mound with foliage, and birds in flight. Title: `Experience Explorer`, Subtitle: `Discover more, go deeper!`.
5. **Primary CTA Button with Radiating Hatch Marks**:
   - Solid terracotta pill (`#D96B43`, white typography, drop shadow).
   - Content: Angled paper plane vector + `Generate Itinerary ➔`.
   - Flanked on both sides by hand-drawn exterior radiating sketch hatch marks (`>` / `<` diagonal lines).
6. **Bottom Navigation**:
   - Frosted glass bar with 4 tabs (`Home`, `Itinerary`, `Explore`, `Saved`), botanical neem leaves, and iOS home indicator bar.

---

## 12. Screen 3.0 Detailed Component & Visual Specifications (`media_1795495693829_40199ea5.jpg`)

1. **Top Header & Status Bar**:
   - iOS status bar: `9:41`, signal bars, Wi-Fi, battery.
   - Left: Back arrow `←` + Title `Your Itinerary` (Playfair Display 24px bold).
   - Right: Circular map icon button (`🗺️`), `+ SOS` pill in salmon-terracotta (`#E04E36`), and circular portrait avatar.
2. **Hero Header**:
   - Script Subtitle: `Your trip,\nwell planned ✨` in `Playfair Display` Italic serif with warm gold sparkle `✨`.
   - Calligraphic terracotta underline stroke.
   - Watercolor Charminar vignette backdrop on the right with silhouetted birds (`^ ^ ^`) and minaret hatch rays.
3. **Curated Stays Banner ("View Stays")**:
   - Top-left subtle orange pin accent (`📍`).
   - Capsule container (`#FAF2EA`, border `#EEDCD0`, radius `24px`):
     - Left: Real bedroom thumbnail (`60px x 48px`).
     - Terracotta square badge with white bed vector icon.
     - Title: `View Stays` (bold, `15px`), Subtitle: `Find the best stays nearby` (`11px`).
     - Right: Dark chevron `›` navigating directly into Screen 4.0: Curated Stays.
4. **Day Switcher Segmented Pills**:
   - 3 clean pills side-by-side:
     - `📍 Day 1: Old City (Active)` (Solid terracotta `#D96B43`, white text).
     - `Day 2: Western Forts` (Off-white `#FAF8F5`, border `#E8E1D8`, charcoal text).
     - `Day 3: Cyberabad` (Off-white `#FAF8F5`, border `#E8E1D8`, charcoal text).
5. **Timeline Rail & Day 1 Cards**:
   - Left continuous terracotta vertical rail (`#E8A892`).
   - **Stop 1: Charminar & Laad Bazaar** (Node `1` terracotta circular badge):
     - Thumbnail: Charminar facade.
     - Chips: `🎟️ ₹25 Entry` | `🕒 Dwell: 1.5 hrs`.
     - Status: Green dot + `Open Now • Closes 5:30 PM` (`#EBF5EC` green capsule).
     - Action buttons: `↕ Reorder` | `⇄ Swap` | `✕ Skip Stop`.
   - **Mid-Stop Food Radar: "Feeling Hungry? (Within 500m)"**:
     - Warm peach card (`#FDF2EA`, border `#F6D8C4`, radius `20px`).
     - Header: Cutlery badge `🍽️`, `Feeling Hungry?` (bold serif), `(Within 500m)`, and `View Options ›`.
     - 2 side-by-side food cards:
       - `Nimrah Cafe` (Irani Chai photo, `₹50 – ₹100`).
       - `Shadab` (Biryani photo, `₹100 – ₹200`).
   - **Stop 2: Chowmahalla Palace** (Node `2` terracotta circular badge):
     - Thumbnail: Chowmahalla Palace yellow arcade.
     - Chips: `🎟️ ₹100 Entry` | `🕒 Dwell: 2 hrs`.
     - Status: Green dot + `Open Now`.
     - Action buttons: `↕ Reorder` | `⇄ Swap` | `✕ Skip Stop`.
   - **Stop 3: Laad Bazaar** (Node `3` terracotta circular badge):
     - Thumbnail: Colorful glass bangles stall.
     - Chips: `🎟️ Free Entry` | `🕒 Dwell: 1 hr`.
     - Action buttons: `↕ Reorder` | `⇄ Swap` | `✕ Skip Stop`.
6. **Bottom Next Stop Pill**:
   - Pill container (`#FAF2EA`, border `#EEDCD0`, radius `999px`):
     - Left: Golconda Fort bastions thumbnail (`52px x 42px`, radius `18px`).
     - Middle: `Next Stop` uppercase label, `Golconda Fort` bold serif title.
     - Right: Peach badge `📍 ~ 20 min away` + right chevron `›`.
7. **Bottom Navigation**:
   - 4 tabs (`Home`, `Itinerary` [active], `Explore`, `Saved`), botanical leaves, iOS home indicator.

---

## 13. Screen 4.0 Detailed Component & Visual Specifications (`media_1795496755533_35d05810.jpg`)

1. **Top Header & Status Bar**:
   - iOS status bar: `9:41`, signal bars, Wi-Fi, battery.
   - Left: Back arrow `←` + Title `Curated Stays` (Playfair Display 24px bold).
   - Right: Circular map icon button (`🗺️`), `+ SOS` pill in salmon-terracotta (`#E04E36`), and circular portrait avatar.
2. **Hero Header**:
   - Script Subtitle: `Stay your way\nin Hyderabad ✨` in `Playfair Display` Italic serif with warm gold sparkle `✨`.
   - Calligraphic terracotta underline stroke.
   - Watercolor Charminar vignette backdrop on the right with silhouetted birds (`^ ^ ^`) and minaret hatch rays.
   - Small orange pin accent (`📍`) below the subtitle.
3. **Dynamic Budget & Duration Integration (No Manual Filter Bar)**:
   - The manual filter tabs capsule row has been removed from Screen 4.0 per design specification.
   - Curated Stays dynamically and automatically displays all stay options tailored directly to the user's selected **Budget Range** (Budget Friendly, Premium, Luxury), **Travel Dynamic** (Solo, Duo, Family), and **Trip Duration** (Arrival & Return Dates entered in Screen 2.0).
   - In each listing card, the nightly rate (`₹X / night`) is coupled with the exact total trip cost computed for the user's inserted number of nights (`₹total for N nights`).
4. **2-Column Horizontal Stay Listing Cards**:
   - Tactile card container (`#FFFFFF`, radius `22px`, border `#E8E1D8`, padding `10px 12px`):
     - **Left Column**: Photo slider box (`125px × 152px`, radius `16px`) with 6 carousel dots (`••••••`) at bottom center.
     - **Right Column**:
       - Top Row: Serif hotel name (`15.5px` bold) and rating badge (`☆ 4.6` in beige capsule).
       - Location Row: Orange pin `📍` + sub-location and distance from Charminar (`10.5px`).
       - Amenities 2×2 Grid: 4 compact rounded chips (`#FAF5EE` beige, `9.5px` font).
       - Footer Row: Bold serif price (`₹799 / night`) with dynamic total nights calculation (`₹2,397 total (3 nights)`) on left, peach capsule CTA `View Details →` (`#FFF3EB`, border `#F5D3C1`, terracotta text) on right.
5. **Exact Curated Stays Tailored to User Budget & Dates**:
   - **For Budget-Friendly Tier (Default / User Selected)**:
     - **Top Featured: Zostel Hyderabad**:
       - Arched window heritage bedroom photo.
       - Location: `📍 Old City, Abids • 2.2 km from Charminar` | Rating: `☆ 4.6`.
       - Amenities: `🛏️ Dorms & Rooms`, `📶 Free Wi-Fi`, `🍽️ Cafe On-Site`, `🍃 Eco-Friendly`.
       - Nightly: `₹799 / night` | Dynamic Total: Computed for inserted nights | CTA: `View Details →`.
     - Followed by full verified catalog of budget accommodations for the user's travel dynamic (e.g. `Nomads Haven Backpacker Bunk`, `Banjara Solo Capsule Stay`, `The Heritage Bunk Abids`, `Koti Travelers Backpackers Inn`).
   - **For Premium Tier (User Selected)**:
     - **Top Featured: Hotel Name**:
       - Skyline view modern bedroom photo.
       - Location: `📍 Hitech City • 4.4 km from Charminar` | Rating: `☆ 4.4`.
       - Amenities: `❄️ AC Rooms`, `🏊 Swimming Pool`, `🍽️ In-Room Dining`, `📶 Free Wi-Fi`.
       - Nightly: `₹1,999 / night` | Dynamic Total: Computed for inserted nights | CTA: `View Details →`.
     - Followed by full verified catalog of premium hotels for the dynamic (e.g. `Courtyard Hub`, `Daspalla Boutique Hotel`, `Mercure Banjara Hills`, `Lemon Tree Premier`).
   - **For Luxury / Exclusive Tier (User Selected)**:
     - **Top Featured: Taj Falaknuma Palace**:
       - Palace marble courtyard photo with royal evening lighting.
       - Location: `📍 Falaknuma • 7.1 km from Charminar` | Rating: `☆ 4.8`.
       - Amenities: `👑 Luxury Stay`, `🏛️ Heritage Property`, `🍽️ Fine Dining`, `💆 Spa & Wellness`.
       - Nightly: `₹12,999 / night` | Dynamic Total: Computed for inserted nights | CTA: `View Details →`.
     - Followed by full verified catalog of luxury properties (e.g. `ITC Kohenur Lakefront Suite`, `Taj Krishna Heritage Club`, `Park Hyatt Presidential Studio`).
6. **Bottom Custom Stay Banner**:
   - Pill capsule (`#FAF2EA`, border `#EEDCD0`, radius `22px`):
     - Left: Terracotta bed icon + gold sparkle `✨`.
     - Text: `Looking for something specific?` (bold serif), `Explore more stay options for your trip.` (slate).
     - Right: Dark chevron `›`.
7. **Bottom Navigation**:
   - Frosted 4-tab bar, botanical neem leaves, iOS home indicator bar.

---

## 14. Screen 5.0 Detailed Component & Visual Specifications (`media_1795498069001_c0581dda.jpg`)

1. **Top Header & Architectural Vignette**:
   - iOS status bar: `9:41`, signal bars, Wi-Fi, battery.
   - Upper left: Watercolor Charminar architectural illustration with sandstone towers and lush greenery rising into the header area.
   - Location pill: `📍 Hyderabad ∨` centered capsule (`#FFFFFF`, border `#EAE2D8`, radius `999px`, font-size `12.5px`, font-weight `600`).
   - Upper right:
     - `SOS` pill button in soft salmon/coral (`#F5C5B8` background, dark bold text `#3D1B14`, padding `5px 14px`, radius `999px`).
     - Circular user profile avatar with clean 2px white border and soft shadow.
2. **Editorial Headline & Origami Flight Trail**:
   - Title: `Experience Explorer` (`Playfair Display`, serif 26px bold, color `#1C1814`).
   - Subtitle: `Plan by Yourself ✍️` (`Playfair Display`, italic serif 19px, color `#3D2D24`).
   - Right: Delicate dashed terracotta trajectory arc with folded origami paper airplane vector (`✈️`) soaring northeast.
3. **Search Bar & Sliders Filter Button**:
   - Search pill (`#FFFFFF`, border `#EAE2D8`, radius `999px`, padding `10px 16px`):
     - Left: Thin outline magnifying glass icon `🔍`.
     - Input field: `Search for places...` in `#9E968E`.
   - Right: Rounded square/pill filter sliders button (`#FFFFFF`, border `#EAE2D8`, width `42px`, height `42px`, radius `14px`) with 3 adjustable slider bars (`🎛️`).
4. **Horizontal Capsule Filter Chips**:
   - `✨ All` (Active: Solid soft salmon/coral `#EDAFA0`, dark brown text `#381A14`, font-weight `700`).
   - `Under ₹100` (White capsule `#FFFFFF`, border `#EAE2D8`, dark text `#332D28`).
   - `Under ₹200` (White capsule).
   - `Dwell < 1.5hr` (White capsule).
   - `Dwell < 2hr` (White capsule).
   - `Dwell < 3hr` (White capsule).
5. **2-Column Places Grid & Wave Cut Card Architecture**:
   - Cards (`#FFFFFF`, border `#EFE8DE`, radius `20px`, shadow `0 3px 12px rgba(40, 30, 20, 0.04)`):
     - **Photo Box**: Height `124px`, object-fit cover, with organic Deccani arch wave SVG mask overlaying the bottom edge of the photo.
     - **Title Row**: Serif title (`Playfair Display` 14px bold, `#1A1A1A`) on left, green pill rating badge (`★ 4.7`, `#EBF5EC` green background, `#2E7D32` text) on right.
     - **Metadata Line**: Entry cost with diamond outline (`◇ ₹50`), dwell time with clock (`🕒 ~1 hr`).
     - **Action CTA**: Full-width soft salmon/coral pill button (`#F0B8AA`, radius `999px`, dark brown text `#3D1E16`, font-size `12px`, font-weight `700`): `Add Plan ＋`. Toggles to `Added ✓`.
6. **Exact 6 Places Matching Reference Grid**:
   - **Card 1 (Top Left): Charminar**:
     - Image: Charminar street level facade with warm evening sky.
     - Rating: `★ 4.7` | Meta: `◇ ₹50   🕒 ~1 hr` | CTA: `Add Plan ＋`.
   - **Card 2 (Top Right): Golconda Fort**:
     - Image: Golconda Fort stone bastions and hillside ramparts.
     - Rating: `★ 4.6` | Meta: `◇ ₹25   🕒 ~1.5 hrs` | CTA: `Add Plan ＋`.
   - **Card 3 (Middle Left): Laad Bazaar**:
     - Image: Stacks of glittering lac and glass bangles at evening shop stalls.
     - Rating: `★ 4.5` | Meta: `◇ ₹50   🕒 ~2 hrs` | CTA: `Add Plan ＋`.
   - **Card 4 (Middle Right): Hussain Sagar Lake**:
     - Image: Tall white monolithic Buddha statue standing in Hussain Sagar waters.
     - Rating: `★ 4.6` | Meta: `◇ ₹20   🕒 ~1.5 hrs` | CTA: `Add Plan ＋`.
   - **Card 5 (Bottom Left): Chowmahalla Palace**:
     - Image: Neoclassical yellow palace arcades and courtyard lawns.
     - Rating: `★ 4.7` | Meta: `◇ ₹100   🕒 ~1.5 hrs` | CTA: `Add Plan ＋`.
   - **Card 6 (Bottom Right): Qutb Shahi Tombs**:
     - Image: Majestic domed royal mausoleum monument surrounded by gardens.
     - Rating: `★ 4.5` | Meta: `◇ ₹30   🕒 ~1.5 hrs` | CTA: `Add Plan ＋`.
7. **Bottom Dock Navigation (Simplified 3 Tabs)**:
   - Clean 3-tab architecture: `Home` (`🏠`), `Itinerary` (`📅`), `Saved` (`🔖`).

---

## 15. Screen 6.0 Detailed Component & Architecture Specifications (Saved Itinerary)

1. **Clean 3-Tab Bottom Navigation**:
   - The red-marked navigation area has been revised to strictly show 3 options:
     - `Home` (`🏠`): Navigates immediately to Screen 1.0 (Active Trip Dashboard).
     - `Itinerary` (`📅`): Navigates immediately to Screen 3.0 (Live Itinerary).
     - `Saved` (`🔖`): Navigates to Screen 6.0 (Saved Itinerary).
   - Removed `Map`, `Explore`, and corner leaf graphics from the bottom dock to provide a minimal, focused bottom bar.

2. **Top Header & Materiality**:
   - Status bar (`9:41`, Wi-Fi, battery).
   - Back arrow `←` returning to the home screen.
   - Title: `Saved Itinerary` in bold serif (`Playfair Display`, 22px, `#1C1D1F`).
   - `SOS` pill button (`#F5C5B8`, `#3D1B14`) + User circular avatar.

3. **Trip Overview Summary Card**:
   - Container (`#FFFFFF`, border `#EAE2D8`, radius `22px`, shadow `0 4px 16px rgba(40,30,20,0.04)`).
   - Script eyebrow: `Your Confirmed Journey ✨`.
   - Title: `Hyderabad Heritage Expedition`.
   - Status pill: `Active Plan` (`#EBF5EC` green badge, `#2E7D32` text).
   - Metadata chips:
     - `📅 Dates` (Dynamic duration e.g. `Nov 24 – Nov 27 • 3 Days / 2 Nights`)
     - `👤 Dynamic` (e.g. `Solo Traveller`, `Duo`, `Family`)
     - `👛 Budget Tier` (e.g. `Budget-Friendly`, `Premium`, `Luxury`)
     - `📍 Planned Stops` (Total count of verified stops across all days)
   - Primary Action CTA: `Launch Live Itinerary Mode →` (`#D96B43` terracotta button).

4. **Sequential Day-by-Day Places List**:
   - Day-wise group container displaying verified places in chronological order:
     - **Day Header Capsule (`#FAF2EA`, border `#EEDCD0`, radius `14px`)**:
       - Left: Terracotta tag `DAY 1`, `DAY 2`, etc. + Cluster title (e.g. `Old City Heritage Cluster`, `Western Forts & Tombs`, `Cyberabad & Modern Hyderabad`).
       - Right: Formatted calendar date (e.g. `Mon, Nov 24`, `Tue, Nov 25`, `Wed, Nov 26`).
     - **Sequential Place Cards**:
       - Sequence number badge: `1`, `2`, `3` in terracotta circle.
       - Image thumbnail (`72px × 72px`, radius `14px`, object-fit cover).
       - Place name in bold serif (`Playfair Display`, 14px, `#1C1D1F`).
       - Metadata tags: Entry ticket (e.g. `🎫 ₹25 Entry`, `🎫 Free Entry`), dwell duration (e.g. `🕒 1.5 hrs`).
       - Hours status badge: `🟢 Open Now • Closes 5:30 PM` / `Verified Stop`.
       - Right chevron `›`: Tapping any place card immediately switches to that day in the Live Itinerary view.

---

## 16. Technical Correction & Core Functionality Hardening (Section 3.0 Live Itinerary)

1. **Nearby Food / Cafe Radar After Every Single Stop**:
   - Resolved missing food radar cards after Stop 2 and subsequent stops.
   - Every stop on every day now renders a dedicated `"Feeling Hungry? (Within 500m)"` dining radar directly beneath it.
   - Recommendations dynamically synchronize with:
     - **Selected Budget Range**:
       - *Budget-Friendly*: Iconic heritage street eateries, Irani chai cafes & tiffin bandis (e.g. Nimrah Cafe, Shadab, Subhan Bakery, Govind Dosa Bandi, Shah Ghouse, Al-Rabea Mandi, Chutneys).
       - *Premium*: Renowned boutique heritage lounges, lakeside bistros & artisanal cafes (e.g. Cafe Niloufer Lounge, Jewel of Nizam, Grand Hotel Abids, 4 Seasons, Olive Bistro, Roastery Coffee House).
       - *Luxury*: Nizami palatial dining & 5-star degustation feasts (e.g. Adaa at Taj Falaknuma, The Jade Room High Tea, The Golconda Pavilion ITC, Ottimo, Yi Jing).
     - **Travel Dynamic**:
       - *Solo*: Quick artisan counters, tea houses, and single-portion casual spots.
       - *Duo*: Romantic garden terraces, high tea verandahs, and sunset overlook tables.
       - *Family*: Spacious dining halls with multi-cuisine menus, kid-friendly seating, and family platters.
     - **Trip Days & Location Proximity**: Strictly restricted to authentic dining establishments located within 500 meters of that stop's landmark.

2. **Sequential In-Day Next Stop Tracking**:
   - Fixed the logic error where Day 1's bottom banner displayed *Golconda Fort* (a Day 2 attraction).
   - The bottom Next Stop banner now **strictly tracks the sequential upcoming stop out of places planned on that specific day**:
     - **Day 1**: Heading to **Chowmahalla Palace** (`~ 10 min away • 850m`) with Chowmahalla Palace's verified thumbnail. If Stop 2 is skipped/completed, it sequentially tracks to **Laad Bazaar** (`~ 8 min away • 600m`).
     - **Day 2**: Heading to **Qutb Shahi Tombs** (`~ 12 min away • 2.4 km`), then **Taramati Baradari** (`~ 15 min away • 3.2 km`).
     - **Day 3**: Heading to **Shilparamam Arts & Crafts Village** (`~ 10 min away • 2.5 km`), then **Raidurg Skywalk** (`~ 8 min away • 1.8 km`).
     - **Day 4**: Heading to **Birla Mandir & Planetarium** (`~ 10 min away • 2.0 km`).
   - Tapping the banner triggers smooth interactive scrolling and visual focus highlight onto that upcoming stop block in the active timeline.

3. **Authentic Landmark Imagery & Error Fallbacks**:
   - Replaced incorrect stock photos (James Bond island and canoe) with authentic, verified Hyderabad architectural photography for Charminar, Chowmahalla Palace, and Laad Bazaar.
   - Injected `onerror` image handlers on all stop thumbnails and dining cards to guarantee zero broken image icons across all network conditions.

---

*The application now includes all 6 distinct screens (1.0 Dashboard, 2.0 Plan a New Trip, 3.0 Live Itinerary, 4.0 Curated Stays, 5.0 Experience Explorer, 6.0 Saved Itinerary) with high design fidelity, cohesive Indian editorial minimalism, Deccani architectural warmth, and functional state synchronization.*
