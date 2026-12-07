/*
 * The Winter Loop V2 — single source of truth.
 * Every distance, time, site number, reservation number, phone number and cost lives here once.
 * Pages and both modes (Planning / Trip) read window.TRIP; prose uses {{tokens}} resolved in js/core.js.
 */
window.TRIP = {
  meta: {
    name: `The Winter Loop`,
    start: `2026-12-25`,
    end: `2027-01-02`,
    mpg: 11,
    tacomaMpgChoices: [12, 10],
    fuelPrice: 3.60,
    tankTacoma: 18.2,
    tankBronco: 20.8,
    d2fuel: { mi: 178.6 },
    method: `Method: Day 1 miles and times are Aaron's Dec 2, 2026 Option B plan, routed with Valhalla (OpenStreetMap-based): six legs adding to 718.0 miles, 11 hr 06 min driving, 2 hr 25 min of stops. Day 2 miles and times are Aaron's Dec 2, 2026 plan, routed with OSRM: 273.6 miles, 5 hr 37 min (335 minutes of driving plus a 2-minute wait for the Clinton museum to open at 9:00). Day 5 miles and times are the Dec 3, 2026 OSRM-routed Plan A and Plan B legs. Day 7 miles and times are the Dec 3, 2026 OSRM-routed Route A and Route B legs. Day 6 local legs (Big Pines–Kilgore 28.9 mi, Kilgore–Washateria 21.0 mi, Washateria–Pilot 7.9 mi, Pilot–Big Pines 2.5 mi) are the Dec 3, 2026 plan's figures. Day 4 uses the Google Maps estimates recorded in V1 (checked Sep 29, 2026). Day 9 legs are OSRM-routed (Dec 4, 2026) between the operators' listed coordinates, except the two Pilot #441 legs (29.2 and 176.4 mi), which are set from the Dec 4 follow-up brief and agree with Google Maps in total (about 29.7 + 176 mi) but not with OSRM (29.5 + 175.1 mi); the with-fort schedule is the trip total. Miles are shown to one decimal where the plan gives them, with no towing allowance. Fuel is priced at ${'$'}3.60/gal. The Tacoma uses 11 mpg through Day 4 and the selected 12 or 10 mpg from Day 5 forward except Days 6, 7 and 9, where the supplied plans use 11 mpg per vehicle; the Bronco stays at 11 mpg. Tacoma tank 18.2 gal (2025 TRD Off-Road spec), Bronco 20.8 gal. Every time is Central Standard Time; all stops on the loop, including Evansville, are in the Central zone. "Travel with stops" is departure-to-arrival on the schedule. Re-check any leg with its Google Maps link.`,
    sources: `Sources: the repository's trip files (docs/route-option-1.md, docs/trip-inputs.md, the V1 pages and receipts), the Day 1 and Day 2 drive plans and meal planning of Dec 2, 2026, the Dec 3 Day 5 and Day 7 OSRM plans, Tyler State Park's Dec 3 late-arrival email, and Town of Dauphin Island pages verified Dec 3. Verification sources are cited beside each fact.`
  },

  // Day 1 is the only toll day. Planned cost is PlatePay (neither rig has a PikePass); PikePass is reference only.
  tolls: {
    day: 1,
    rigs: 2,
    axles: 3,
    roads: [
      { name: `Will Rogers Turnpike`, route: `I-44, Missouri border to Tulsa, full length`, platePay: 17.50, pikePass: 9.84 },
      { name: `Turner Turnpike`, route: `I-44, Tulsa to Oklahoma City, full length`, platePay: 17.50, pikePass: 10.80 }
    ],
    payment: `PlatePay, bill by mail, no cash. Oklahoma turnpikes are 100% cashless: cameras read the license plate and an invoice is mailed to the registered owner of the truck, payable at platepay.com or by mail. E-ZPass does not work in Oklahoma.`,
    rigNote: `Each rig is 3 axles (truck plus single-axle teardrop trailer), the Medium class at double the car rate.`
  },

  travelers: [
    { family: `Family A`, people: `Aaron and Lisa`, dogs: `1 large dog`, vehicle: `2025 Toyota Tacoma TRD Off-Road 4x4 Double Cab, 5-ft bed`, camper: `2023 nuCamp T@G Boondock XL (under 14 ft)`, tank: `tankTacoma`, heat: `Electric heater; diesel heater planned for winter` },
    { family: `Family B`, people: `Eric and Victoria`, dogs: `2 German Shepherds`, vehicle: `2023 Ford Bronco Outer Banks with Sasquatch package, V6, 4WD`, camper: `Custom-built T@G-like teardrop (under 14 ft)`, tank: `tankBronco`, heat: `Propane heater` }
  ],
  start: {
    home: `8650 Manchester Court, Evansville, Indiana 47725`,
    meet: `Windmill Marathon & Bakery, 6801 US-41, Evansville, IN 47711`,
    text: `Meet at Windmill Marathon & Bakery at 5:30 AM; depart 5:45 AM CST.`
  },

  places: {
    windmill: { name: `Windmill Marathon & Bakery`, addr: `6801 US-41, Evansville, IN 47711`, phone: `(812) 626-0057`, tel: `+18126260057` },
    pilot: { name: `Pilot Travel Center #1225`, addr: `9810 Perrin Rd, Mascoutah, IL 62258 (I-64 Exit 23)`, phone: `(618) 566-2021`, tel: `+16185662021`, hours: `Open 24 hours`, gas: `Gasoline and diesel`, parking: `Truck parking; RV lanes not listed` },
    rolla: { name: `Love's Travel Stop #341`, addr: `3500 Hy Point Ind. Park Dr, Rolla, MO (I-44 Exit 189)`, phone: `(573) 426-5683`, tel: `+15734265683`, mapq: `Love's Travel Stop, Rolla, MO 37.981593,-91.71933`, hours: `Open 24 hours (Apple Maps listing)`, gas: `Unleaded, midgrade, premium`, parking: `89 truck spaces, RV dump, dog park` },
    strafford: { name: `Love's Travel Stop #458`, addr: `400 N State Highway 125, Strafford, MO 65757 (I-44 Exit 88)`, phone: `(417) 736-9043`, tel: `+14177369043`, ll: `37.27699,-93.11256`, pid: `ChIJv3D9xxKAxYcRM-mc9ygOcRY`, hours: `Store open 24 hours`, gas: `Unleaded, midgrade, premium`, parking: `90 truck spaces, RV dump, dog park` },
    bigcabin: { name: `Love's Travel Stop #727`, addr: `437071 E 310 Rd, Big Cabin, OK 74332 (I-44 Exit 283)`, phone: `(918) 783-5300`, tel: `+19187835300`, ll: `36.568104,-95.218264`, pid: `ChIJOawQh0PTt4cRhOCUgqO8nys`, hours: `Store open 24 hours`, gas: `Unleaded, midgrade, premium`, parking: `82 truck spaces plus 5 back-in RV spaces` },
    stroud: { name: `Love's Travel Stop #169`, addr: `Mile 178, Turner Turnpike, Stroud, OK 74079 (I-44 Exit Mile 178, westbound only)`, phone: `(918) 968-2208`, tel: `+19189682208`, mapq: `Love's Travel Stop Stroud Oklahoma`, dirq: `Love's Travel Stop Stroud Oklahoma`, hours: `Open 24 hours (Apple Maps listing)`, gas: `Unleaded, midgrade, premium`, parking: `159 truck spaces, 4 RV parking spots, RV hookup, dog park` },
    territory: { name: `Territory Route 66 RV Park`, addr: `14144 Old 66 Rd, Hinton, OK 73047` },
    hintonLoves: { name: `Love's Travel Stop #385`, addr: `4400 N Broadway St, Hinton, OK 73047 (I-40 Exit 101)`, phone: `(405) 542-3836`, tel: `+14055423836`, hours: `Open 24 hours (Apple Maps listing)`, gas: `Unleaded, midgrade, premium`, parking: `90 truck spaces, RV dump` },
    lucilles: { name: `Provine Service Station (Lucille's)`, addr: `3004 US Route 66, Hydro, OK 73048`, phone: `(405) 258-0008`, tel: `+14052580008`, hours: `Free exterior photo stop; buildings closed to the public; no services` },
    clinton: { name: `Oklahoma Route 66 Museum`, addr: `2229 W Gary Blvd, Clinton, OK 73601`, phone: `(580) 323-7866`, tel: `+15803237866` },
    elkcity: { name: `National Route 66 Museum`, addr: `2717 W 3rd St, Elk City, OK 73644`, phone: `(580) 225-3542`, tel: `+15802253542` },
    hutchs: { name: `Hutch's #103 (Phillips 66)`, addr: `5100 W 3rd St, Elk City, OK 73644`, phone: `(580) 225-8649`, tel: `+15802258649`, hours: `Open 24 hours`, gas: `Phillips 66 fuel; diesel also sold` },
    udrop: { name: `U-Drop Inn / Tower Station`, addr: `105 E 12th St, Shamrock, TX 79079` },
    cefco: { name: `CEFCO Travel Center`, addr: `1249 N Main St, Shamrock, TX 79079`, phone: `(806) 256-5021`, tel: `+18062565021`, hours: `Listed open 24 hours (directory listings)` },
    groom: { name: `Leaning Tower of Texas (Britten water tower)`, addr: `Groom, TX` },
    cross: { name: `Cross of Our Lord Jesus Christ`, addr: `County Road 2, I-40 Exit 112, Groom, TX 79039`, phone: `(806) 248-9006`, tel: `+18062489006`, hours: `Grounds open 24/7 (the ministry's listing); gift shop hours vary` },
    cadillac: { name: `Cadillac Ranch`, addr: `13651 I-40 Frontage Rd, Amarillo, TX 79124` },
    bigtexan: { name: `The Big Texan Steak Ranch`, addr: `7701 I-40 Access Rd, Amarillo, TX 79118`, phone: `(806) 372-6000`, tel: `+18063726000`, hours: `Daily 10 AM–10:30 PM; closes only Thanksgiving and Christmas Day` },
    unitedAmarillo: { name: `United Supermarkets (Amarillo)`, addr: `4701 S Washington St, Amarillo, TX 79110`, phone: `(806) 373-2122`, tel: `+18063732122`, hours: `7 AM–11 PM daily (store page)` },
    unitedExpress: { name: `Phillips 66 (United Express)`, addr: `4701-4799 S Washington St, Amarillo, TX 79110 (same lot as United Supermarkets)`, phone: `(806) 371-7267`, tel: `+18063717267`, hours: `Fuel pumps open 24/7 (Phillips 66 station page); convenience-store hours conflict (7 AM–10 PM vs 7 AM–11 PM)` },
    unitedCanyon: { name: `United Express + United Supermarkets (Canyon)`, addr: `201 N 23rd St, Canyon, TX 79015`, phone: `(806) 655-2300`, tel: `+18066552300`, hours: `Grocery 7 AM–11 PM daily; fuel pumps 24/7 with diesel; no propane listed`, gas: `Fuel for both vehicles, plus groceries`, mapq: `United Supermarkets, 201 N 23rd St, Canyon, TX 79015`, dirq: `United Supermarkets, 201 N 23rd St, Canyon, TX 79015` },
    aceCanyon: { name: `Ace Hardware Canyon`, addr: `900 23rd St, Canyon, TX 79015`, phone: `(806) 655-7191`, tel: `+18066557191`, hours: `Mon–Sat 7:30 AM–8 PM, Sun 9 AM–5 PM (store page); Mon Dec 28 is a regular day, call if critical`, gas: `Propane service listed; refill vs exchange not verified, call ahead` },
    hackberry: { name: `Hackberry Campground, Palo Duro Canyon State Park`, addr: `11450 Park Road 5, Canyon, TX 79015` },
    lighthouse: { name: `Lighthouse Trailhead, Palo Duro Canyon State Park`, addr: `11450 Park Road 5, Canyon, TX 79015` },
    merus: { name: `MERUS Adventure Park`, addr: `4510 County Road 9, Claude, TX 79019`, phone: `(806) 944-5393`, tel: `+18069445393`, parking: `Free truck-and-trailer parking at the main gates`, ll: `34.95439,-101.46856` },
    merus311: { name: `MERUS Site 311`, addr: `East Rise Camp`, ll: `34.930048974379446,-101.45786800902884`, dirLL: true },
    allsups: { name: `Allsup's #2399`, addr: `225 W 1st St, Claude, TX 79019`, phone: `(806) 226-5038`, tel: `+18062265038` },
    taVernon: { name: `TA Vernon`, addr: `2817 US Hwy 287 W, Vernon, TX 76384`, phone: `(940) 553-7121`, tel: `+19405537121`, hours: `Open 24 hours` },
    cefcoVernon: { name: `CEFCO Travel Center`, addr: `2822 US-287, Vernon, TX`, phone: `(940) 552-7700`, tel: `+19405527700`, hours: `Open 24/7`, parking: `Dog park` },
    loves269: { name: `Love's Travel Stop #269`, addr: `1124 Central Fwy E, Wichita Falls, TX 76301`, phone: `(940) 766-6098`, tel: `+19407666098` },
    racewayDecatur: { name: `Raceway`, addr: `1306 E Business 380, Decatur, TX 76234`, phone: `(940) 980-1440`, tel: `+19409801440`, ll: `33.240512,-97.572208`, dirLL: true, hours: `Open 24 hours (opening announcement, Sep 2026); RaceTrac-owned store #7022`, parking: `Gas, diesel, truck parking` },
    taExpressDecatur: { name: `TA Express Decatur`, addr: `3400 S US Highway 287, Decatur, TX 76234`, phone: `(940) 245-8146`, tel: `+19402458146`, hours: `Store and restaurants 10:30 AM–10:00 PM; fuel hours not separately verified`, parking: `Showers, CAT Scale, DEF, laundry, parking` },
    quickAlsDecatur: { name: `Quick Al's Truck Stop (Exxon)`, addr: `1105 US-287, Decatur, TX`, phone: `(817) 954-8884`, tel: `+18179548884`, hours: `5:00 AM–10:00 PM` },
    taTerrell: { name: `TA Travel Center`, addr: `1700 Wilson Rd, Terrell, TX 75161`, phone: `(972) 563-6939`, tel: `+19725636939` },
    bigpines: { name: `Big Pines Campground, Tyler State Park`, addr: `789 Park Road 16, Tyler, TX 75706` },
    pilotTyler: { name: `Pilot Travel Center`, addr: `12881 FM 14, Tyler, TX`, phone: `(903) 593-5466`, tel: `+19035935466` },
    exxonTyler: { name: `Exxon (FM 14)`, addr: `14910 FM 14, Tyler, TX`, phone: `(903) 593-2291`, tel: `+19035932291`, hours: `Wed 5 AM–9 PM`, parking: `Closer to the park; tighter lot` },
    lovesMinden: { name: `Love's Travel Stop #289`, addr: `13510 Industrial Dr, Minden, LA 71055 (I-20 Exit 49)`, phone: `(318) 371-3790`, tel: `+13183713790` },
    lovesVicksburg: { name: `Love's Travel Stop #776`, addr: `700 Ceres Blvd, Vicksburg, MS 39183 (I-20 Exit 15)`, phone: `(601) 636-6088`, tel: `+16016366088`, hours: `Open 24/7`, parking: `94 truck spaces` },
    lovesHattiesburg565: { name: `Love's Travel Stop #565`, addr: `283 Ira Hudson Rd, Hattiesburg, MS (I-59 Exit 59)`, phone: `(601) 255-6466`, tel: `+16012556466` },
    taTallulah: { name: `TA Tallulah`, addr: `224 US-65, Tallulah, LA (I-20 Exit 171)`, phone: `(318) 574-5900`, tel: `+13185745900`, hours: `Open 24/7`, parking: `Dog park` },
    lovesTallulah: { name: `Love's Travel Stop #237`, addr: `227 Hwy 65 S, Tallulah, LA`, phone: `(318) 574-6413`, tel: `+13185746413`, hours: `Open 24/7` },
    lovesFlowood: { name: `Love's Travel Stop #420`, addr: `730 Hwy 80 E, Flowood, MS (I-20 Exit 47)`, phone: `(601) 420-8324`, tel: `+16014208324` },
    lovesHattiesburg294: { name: `Love's Travel Stop #294`, addr: `6068 US-49, Hattiesburg, MS (I-59 Exit 67B)`, hours: `Open 24/7`, parking: `Hardee's` },
    pilotHattiesburg: { name: `Pilot Travel Center #303`, addr: `6135 US-49, Hattiesburg, MS (I-59 Exit 67B)`, hours: `Open 24/7`, parking: `Subway` },
    pilotWestMonroe: { name: `Pilot Travel Center #428`, addr: `300 Well Rd, West Monroe, LA (I-20 Exit 112)`, phone: `(318) 329-3590`, tel: `+13183293590` },
    natchitochesPlaza: { name: `Natchitoches Travel Plaza (Shop-A-Lott)`, addr: `5422 University Pkwy, Natchitoches, LA (I-49 Exit 138)`, phone: `(318) 357-0365`, tel: `+13183570365`, gas: `Chevron`, hours: `Open 24 hours`, parking: `Truck parking` },
    lovesPortAllen: { name: `Love's Travel Stop #240`, addr: `751 Lobdell Hwy S, Port Allen, LA (I-10 Exit 151)`, phone: `(225) 389-9111`, tel: `+12253899111` },
    taSlidell: { name: `TA Slidell`, addr: `1682 Gause Blvd, Slidell, LA 70458 (I-10 Exit 266)`, phone: `(985) 643-9974`, tel: `+19856439974`, hours: `Open 24/7`, parking: `Country Pride; 139 truck spaces; truck service line (985) 674-5424` },
    lovesGrosseTete: { name: `Love's Travel Stop #503`, addr: `27155 Eddie Robinson Sr Dr, Grosse Tete, LA (I-10 Exit 139)` },
    taPortAllen: { name: `TA Port Allen`, addr: `10515 N River Rd, Port Allen, LA (I-10 Exit 151)` },
    pilotPortAllen: { name: `Pilot Travel Center #275`, addr: `5320 N Lobdell Hwy, Port Allen, LA (I-10 Exit 151)` },
    petroHammond: { name: `Petro Hammond`, addr: `I-12/I-55 Exit 40, Hammond, LA` },
    pilotHammond: { name: `Pilot Travel Center #300`, addr: `I-12 Exit 40, Hammond, LA` },
    quartersOpelousas: { name: `Quarters Casino & Travel Plaza`, addr: `165 Hwy 744, Opelousas, LA (I-49 Exit 23)`, phone: `(337) 948-1946`, tel: `+13379481946` },
    truckstop167: { name: `Truckstop 167`, addr: `227 Hwy 167, Opelousas, LA`, phone: `(337) 594-8782`, tel: `+13375948782` },
    dauphin: { name: `Dauphin Island Campground`, addr: `109 Bienville Blvd, Dauphin Island, AL 36528` },
    eastEnd: { name: `East End Beach (behind Fort Gaines)`, addr: `East end of Bienville Blvd, Dauphin Island, AL 36528`, mapq: `East End Beach, Dauphin Island, AL` },
    audubon: { name: `Audubon Bird Sanctuary`, addr: `213 Bienville Blvd, Dauphin Island, AL 36528`, hours: `137 acres, about 3 mi of trails; free; dogs on leash` },
    islanders: { name: `Islanders Restaurant & Bar`, addr: `1504 Bienville Blvd, Dauphin Island, AL 36528`, phone: `(251) 861-2225`, tel: `+12518612225`, hours: `Regular hours listed as 11 AM–9 PM (Tue–Sun or daily, listings conflict); Jan 1 hours not verified, call ahead`, parking: `Front deck is dog-friendly` },
    pirates: { name: `Pirate's Bar & Grill`, addr: `918 Bienville Blvd, Dauphin Island, AL 36528`, phone: `(251) 861-2969`, tel: `+12518612969`, hours: `Daily 11 AM–9 PM per listings; Jan 1 hours not verified` },
    skinners: { name: `Skinner's Seafood`, addr: `1012 Bienville Blvd, Dauphin Island, AL 36528`, phone: `(251) 861-4221`, tel: `+12518614221`, hours: `Fresh shrimp and oysters, steamed to order; Jan 1 hours not verified, call ahead` },
    shipShore: { name: `JG Ship & Shore`, addr: `401 Lemoyne Dr, Dauphin Island, AL 36528`, phone: `(251) 861-2262`, tel: `+12518612262`, hours: `Island general store: basics, frozen foods, snacks (pricey, limited selection); listed hours conflict, Jan 1 hours not verified, call ahead` },
    publicBeach: { name: `Dauphin Island Public Beach (Middle Beach)`, addr: `1551 Bienville Blvd, Dauphin Island, AL 36528`, hours: `Dogs on leash; open 8 AM–5 PM; parking $5.35/vehicle (winter rate) via ParkMobile Zone 95202` },
    greers: { name: `Greer's Old Bay Market (fallback, off-island)`, addr: `10835 Dauphin Island Pkwy, Theodore, AL 36582`, phone: `(251) 973-0309`, tel: `+12519730309`, hours: `Deli/bakery, produce, meat; about 15 mi / 25 min off-island` },
    fortGaines: { name: `Fort Gaines`, addr: `51 Bienville Blvd, Dauphin Island, AL 36528`, phone: `(251) 861-6992`, tel: `+12518616992`, hours: `Sat Jan 2: 9 AM–5 PM; $10 adults (13+), $5 children 5–12` },
    chevronGreenville: { name: `Pineapple Hwy. Chevron`, addr: `2390 Pineapple Hwy, Greenville, AL 36037 (I-65 Exit 128)`, phone: `(334) 371-4302`, tel: `+13343714302`, ll: `31.82347,-86.662551`, hours: `Open 24 hours`, gas: `Regular gasoline and diesel`, parking: `Regular gas station, not a truck stop: no truck parking or dog park; the lot goes around the store and fits a 36-ft motorhome` },
    loves877: { name: `Love's Travel Stop #877`, addr: `497 County Road 222, Cullman, AL 35055 (I-65 Exit 305)`, phone: `(256) 615-6360`, tel: `+12566156360`, hours: `Store open 24 hours`, parking: `82 truck spaces; McDonald's (24 h), Subway` },
    pilot441: { name: `Pilot Travel Center #441`, addr: `3240 Point Mallard Pkwy, Decatur, AL 35603 (I-65 Exit 334)`, phone: `(256) 353-5252`, tel: `+12563535252`, ll: `34.538039,-86.910458`, hours: `Open 24 hours`, parking: `70 truck parking spaces; 8 diesel lanes; CAT Scale; showers` },
    lovesFalkville: { name: `Love's Travel Stop #381 (Falkville)`, addr: `64 E Pike Rd, Falkville, AL 35622 (I-65 Exit 322)`, phone: `(256) 784-6106`, tel: `+12567846106`, ll: `34.36733,-86.89353`, hours: `Open 24 hours`, parking: `84 truck spaces; RV dump; McDonald's, Subway. Fallback only: leaves about 1.3 gal in reserve, and FAILS at 10 mpg` },
    buceesAthens: { name: `Buc-ee's Athens`, addr: `2328 Lindsay Ln S, Athens, AL 35613 (I-65 Exit 347)`, hours: `Open 24/7; 120 pumps`, parking: `NOT a truck stop: no truck parking or overnight RV parking. Emergency backup only; trailers in a crowded Jan 2 lot are the risk` },
    quikTripClarksville: { name: `QuikTrip #7149 (Clarksville, TN)`, addr: `1265 Rossview Rd, Clarksville, TN (I-24 Exit 8)`, hours: `Truck parking and CAT Scale; last-chance backup only (it moves the long leg to nearly 190 mi); phone not verified on QuikTrip's own site` },
    loves782: { name: `Love's Travel Stop #782`, addr: `11700 Ft Campbell Blvd, Oak Grove, KY 42262 (I-24 Exit 86)`, phone: `(270) 640-6053`, tel: `+12706406053`, hours: `Store open 24 hours`, parking: `84 truck spaces; Hardee's` },
    lovesHopeHull: { name: `Love's Travel Stop #718`, addr: `1127 Tyson Rd, Hope Hull, AL 36043 (I-65 Exit 158)`, phone: `(334) 280-0009`, tel: `+13342800009`, hours: `Store open 24 hours` },
    lovesClanton: { name: `Love's Travel Stop #368`, addr: `300 Arby Dr, Clanton, AL 35046 (I-65 Exit 208)`, phone: `(205) 755-8104`, tel: `+12057558104`, hours: `Store open 24 hours` },
    pilotOakGrove: { name: `Pilot Travel Center #49`, addr: `8190 Pembroke Oak Grove Rd, Oak Grove, KY 42262 (I-24 Exit 89)`, phone: `(270) 439-1776`, tel: `+12704391776`, hours: `Open 24 hours (Pilot's own locator)` },
    lovesHanson: { name: `Love's Travel Stop #725`, addr: `325 Veterans Dr, Hanson, KY 42413 (I-69 Exit 120)`, phone: `(270) 322-9001`, tel: `+12703229001`, hours: `Store open 24 hours` },
    washateria: { name: `Washateria`, addr: `12580 Chapman Rd, Tyler, TX 75708` },
    planesudz: { name: `Plane Sudz Laundromat`, addr: `15849 AL-180, Gulf Shores, AL 36542` },
    southfork: { name: `Southfork Ranch`, addr: `3700 Hogge Dr, Parker, TX 75002`, phone: `(972) 442-7800`, tel: `+19724427800`, hours: `Open daily 10 AM–5 PM; tour admission about $30 adults / $25 seniors and children 6–12` },
    oilmuseum: { name: `East Texas Oil Museum`, addr: `1301 S Henderson Blvd, Kilgore, TX 75662`, phone: `(903) 983-8295`, tel: `+19039838295` },
    circleCafe: { name: `Circle Cafe`, addr: `100 Houston St, Kilgore, TX`, phone: `(903) 984-3928`, tel: `+19039843928` },
    mckays: { name: `McKay's Ranch House`, addr: `1609 US Highway 259 N, Kilgore, TX`, phone: `(903) 983-3020`, tel: `+19039833020` },
    edgars: { name: `Edgar's Big Taco #2`, addr: `216 E Main St, Kilgore, TX`, phone: `(903) 984-3800`, tel: `+19039843800` },
    countryTavern: { name: `Country Tavern`, addr: `1526 FM 2767, Kilgore, TX 75662`, phone: `(903) 984-9954`, tel: `+19039849954`, hours: `Mon–Thu 11 AM–9 PM, Fri–Sat 11 AM–10 PM, closed Sun (restaurant's own site)` },
    evansville: { name: `Home (Evansville)`, addr: `8650 Manchester Ct, Evansville, IN 47725`, addrOnly: true }
  },

  legs: {
    d1l1: { fuel: true, from: `windmill`, to: `pilot`, mi: 142.4, min: 131, stop: 20, stopNote: `Fuel` },
    d1l2: { fuel: true, from: `pilot`, to: `rolla`, mi: 125.1, min: 118, stop: 20, stopNote: `Fuel` },
    d1l3: { fuel: true, from: `rolla`, to: `strafford`, mi: 101.4, min: 93, stop: 40, stopNote: `Fuel + picnic lunch out, dogs out` },
    d1l4: { fuel: true, from: `strafford`, to: `bigcabin`, mi: 136.4, min: 126, stop: 20, stopNote: `Fuel` },
    d1l5: { fuel: true, from: `bigcabin`, to: `stroud`, mi: 105.3, min: 99, stop: 45, stopNote: `Fuel + dinner` },
    d1l6: { from: `stroud`, to: `territory`, mi: 107.4, min: 99, stop: 0 },

    d2l1: { from: `territory`, to: `lucilles`, mi: 7.6, min: 13, stop: 10, stopNote: `Photo and read the signs; no dog stop` },
    d2l2: { from: `lucilles`, to: `clinton`, mi: 28.7, min: 35, wait: 2, stop: 45, notBefore: `09:00`, stopNote: `Museum; arrive about 8:58, opens 9:00 (2-minute wait); dogs stay in the cars` },
    d2l3: { from: `clinton`, to: `elkcity`, mi: 31.4, min: 38, stop: 65, stopNote: `Museum 45 min + picnic lunch 20 min (eat out); dogs in cars` },
    d2l4: { fuel: true, from: `elkcity`, to: `hutchs`, mi: 2.3, min: 4, stop: 10, stopNote: `Fuel, dogs out` },
    d2l5: { from: `hutchs`, to: `udrop`, mi: 50.1, min: 53, stop: 15, stopNote: `Pictures only` },
    d2l6: { from: `udrop`, to: `groom`, mi: 49.0, min: 50, stop: 0, stopNote: `Drive-by only, no stop (Leaning Tower of Texas)` },
    d2l7: { from: `groom`, to: `cross`, mi: 3.2, min: 6, stop: 20, stopNote: `Cross of Our Lord; dogs out` },
    d2l8: { from: `cross`, to: `cadillac`, mi: 53.3, min: 61, stop: 15, stopNote: `Dogs in cars; pass Love's #229 (Claude) with no stop` },
    d2l9: { from: `cadillac`, to: `bigtexan`, mi: 15.4, min: 22, stop: 60, stopNote: `Late lunch / early dinner` },
    d2l10: { from: `bigtexan`, to: `unitedAmarillo`, mi: 7.7, min: 13, stop: 30, stopNote: `Groceries` },
    d2l11: { fuel: true, from: `unitedAmarillo`, to: `unitedExpress`, mi: 0, min: 0, stop: 10, stopNote: `Fuel top-off, same lot as United` },
    d2l12: { from: `unitedExpress`, to: `hackberry`, mi: 24.9, min: 40, stop: 0 },

    d4l1: { fuel: true, from: `hackberry`, to: `unitedCanyon`, mi: 17.0, min: 27, stop: 65, stopNote: `Fuel both vehicles + groceries; propane at Ace Hardware nearby (allow 35 min towing)` },
    d4l2: { from: `unitedCanyon`, to: `merus`, mi: 42.9, min: 75, stop: 0, stopNote: `Drop both campers at the main-gate parking` },

    d5a1: { fuel: true, from: `merus`, to: `allsups`, mi: 16.8, min: 32, stop: 20, stopNote: `Fuel both vehicles` },
    d5a2: { fuel: true, from: `allsups`, to: `loves269`, mi: 197.6, min: 212, stop: 45, stopNote: `Fuel + packed lunch + restroom + dog break` },
    d5a3: { from: `loves269`, to: `southfork`, mi: 142.6, min: 163, stop: 30, stopNote: `Photo stop` },
    d5a4: { fuel: true, from: `southfork`, to: `taTerrell`, mi: 43.6, min: 62, stop: 20, stopNote: `Fuel + restroom + dog break` },
    d5a5: { from: `taTerrell`, to: `bigpines`, mi: 61.5, min: 64, stop: 0 },
    d5b1: { fuel: true, from: `merus`, to: `allsups`, mi: 16.8, min: 32, stop: 20, stopNote: `Fuel both vehicles` },
    d5b2: { fuel: true, from: `allsups`, to: `taVernon`, mi: 143.7, min: 154, stop: 20, stopNote: `Tacoma top-off` },
    d5b3: { fuel: true, from: `taVernon`, to: `loves269`, mi: 53.9, min: 58, stop: 45, stopNote: `Fuel + packed lunch + restroom + dog break` },
    d5b4: { fuel: true, from: `loves269`, to: `racewayDecatur`, mi: 72.9, min: 79, stop: 20, stopNote: `Tacoma top-off` },
    d5b5: { from: `racewayDecatur`, to: `southfork`, mi: 69.8, min: 85, stop: 30, stopNote: `Photo stop` },
    d5b6: { fuel: true, from: `southfork`, to: `taTerrell`, mi: 43.6, min: 62, stop: 20, stopNote: `Fuel + restroom + dog break` },
    d5b7: { from: `taTerrell`, to: `bigpines`, mi: 61.5, min: 64, stop: 0 },

    d6l1: { from: `bigpines`, to: `oilmuseum`, mi: 28.9, min: 35, stop: 190, stopNote: `East Texas Oil Museum 10:00 AM–12:00 PM, then lunch out in Kilgore (see the lunch options)` },
    d6l2: { from: `oilmuseum`, to: `washateria`, mi: 21.0, min: 24, stop: 141, stopNote: `Laundry 1:25–3:45 PM` },
    d6l3: { fuel: true, from: `washateria`, to: `pilotTyler`, mi: 7.9, min: 11, stop: 24, stopNote: `Fuel top-off, both vehicles; restroom and dog break` },
    d6l4: { from: `pilotTyler`, to: `bigpines`, mi: 2.5, min: 4, stop: 0 },

    d7a1: { fuel: true, from: `bigpines`, to: `lovesMinden`, mi: 126.2, min: 139, stop: 15, stopNote: `Fuel + dog break`, fuelUsed: 11.5 },
    d7a2: { fuel: true, from: `lovesMinden`, to: `lovesVicksburg`, mi: 155.6, min: 172, stop: 15, stopNote: `Fuel; get the packed lunch out of the cooler and eat on the road`, fuelUsed: 14.1 },
    d7a3: { fuel: true, from: `lovesVicksburg`, to: `lovesHattiesburg565`, mi: 125.0, min: 152, stop: 15, stopNote: `Fuel + dog break`, fuelUsed: 11.4 },
    d7a4: { from: `lovesHattiesburg565`, to: `dauphin`, mi: 126.1, min: 162, stop: 0, fuelUsed: 11.5 },
    d7b1: { fuel: true, from: `bigpines`, to: `natchitochesPlaza`, mi: 158.7, min: 170, stop: 15, stopNote: `Fuel + dog break`, fuelUsed: 14.4 },
    d7b2: { fuel: true, from: `natchitochesPlaza`, to: `lovesPortAllen`, mi: 170.2, min: 191, stop: 15, stopNote: `Fuel; get the packed lunch out of the cooler and eat on the road`, fuelUsed: 15.5 },
    d7b3: { fuel: true, from: `lovesPortAllen`, to: `taSlidell`, mi: 95.3, min: 107, stop: 15, stopNote: `Fuel + dog break`, fuelUsed: 8.7 },
    d7b4: { from: `taSlidell`, to: `dauphin`, mi: 119.2, min: 150, stop: 0, fuelUsed: 10.8 },

    d9f1: { from: `dauphin`, to: `fortGaines`, mi: 0.4, min: 3, stop: 105, stopNote: `Fort Gaines tour 9:00–10:30 AM (90 min) plus 15 min back to the vehicles; dogs wait in the vehicles` },
    d9f2: { fuel: true, from: `fortGaines`, to: `chevronGreenville`, mi: 158.6, min: 183, stop: 20, stopNote: `Fuel, dogs out (regular gas station, not a truck stop)` },
    d9f3: { fuel: true, from: `chevronGreenville`, to: `loves877`, mi: 176.9, min: 195, stop: 45, stopNote: `Fuel + lunch, dogs out` },
    d9f4: { fuel: true, from: `loves877`, to: `pilot441`, mi: 29.2, min: 33, stop: 15, stopNote: `Top-off, dogs out` },
    d9f5: { fuel: true, from: `pilot441`, to: `loves782`, mi: 176.4, min: 195, stop: 20, stopNote: `Fuel, dogs out` },
    d9f6: { from: `loves782`, to: `evansville`, mi: 96.2, min: 111, stop: 0 },
    d9n1: { fuel: true, from: `dauphin`, to: `chevronGreenville`, mi: 158.4, min: 183, stop: 20, stopNote: `Fuel, dogs out (regular gas station, not a truck stop)` }
  },

  days: [
    {
      n: 1, date: `2026-12-25`, dow: `Fri`, title: `Evansville, Indiana to Hinton, Oklahoma`, short: `Drive to Hinton`,
      depart: `05:45`, arrive: `19:16`, sunset: `5:24 PM`, dark: `5:54 PM`, camp: `territory`, legs: [`d1l1`, `d1l2`, `d1l3`, `d1l4`, `d1l5`, `d1l6`],
      weather: `hinton`, kind: `drive`, topoff: `hintonLoves`,
      alert: `After-dark arrival. Reach Hinton about {{arrive:1}}, well after the {{sunset:1}} sunset and {{dark:1}} darkness. Top off at Love's #385 in Hinton (about 10 minutes), then set up Sites 9 and 10 in the dark with lights. Longest fuel leg is {{maxLeg:1}} miles (Windmill to Mascoutah); the Tacoma's {{tankTacoma}}-gallon tank at {{mpg}} mpg is {{tacRange}} miles with zero reserve, so that leg leaves about {{reserveMi:1}} miles.`,
      note: `Final Day 1 plan, Option B (Dec 2, 2026), the shortest route, Valhalla-routed (Google Maps shows 714 mi / 10 hr 51 min for it). Five fuel stops: Pilot Mascoutah, Love's Rolla, Love's Strafford, Love's Big Cabin and Love's Stroud, then {{mi:d1l6}} miles to camp. Total {{dayMi:1}} miles; {{dayDrive:1}} driving plus {{dayStops:1}} of stops, {{depart:1}} to {{arrive:1}}. Lunch is a picnic at Strafford and dinner is at Love's Stroud, so there is no meal to make at camp. Live traffic and route choices can change.`,
      rows: [
        { t: `5:00–5:30 AM`, w: `Final packing, dog care, hitch, lights, and tire checks.`, n: `Start both vehicles full; check fuel range and weather.` },
        { t: `5:30 AM`, w: `Meet at {{place:windmill}}, {{addr:windmill}}, {{path:places.windmill.phone}}.`, n: `Breakfast: Windmill doughnuts (see Meals). Confirm both tow vehicles and campers are ready.` },
        { t: `5:45 AM`, w: `Depart Evansville for Mascoutah, IL.`, n: `{{mi:d1l1}} miles / {{dur:d1l1}} via I-64 West.` },
        { t: `7:56–8:16 AM`, w: `Fuel stop 1: {{place:pilot}}, {{addr:pilot}}, {{path:places.pilot.phone}}.`, n: `{{stop:d1l1}}-minute fuel stop; cumulative {{cum:d1l1}} miles.` },
        { t: `8:16–10:14 AM`, w: `Drive to Rolla, MO ({{mi:d1l2}} miles).`, n: `About {{dur:d1l2}} on I-44 West through St. Louis.` },
        { t: `10:14–10:34 AM`, w: `Fuel stop 2: {{place:rolla}}, {{addr:rolla}}, {{path:places.rolla.phone}}.`, n: `{{stop:d1l2}}-minute fuel stop; cumulative {{cum:d1l2}} miles. Dog park.` },
        { t: `10:34 AM–12:07 PM`, w: `Drive to Strafford, MO ({{mi:d1l3}} miles).`, n: `About {{dur:d1l3}}.` },
        { t: `12:07–12:47 PM`, w: `Fuel stop 3 and picnic lunch: {{place:strafford}}, {{addr:strafford}}, {{path:places.strafford.phone}}.`, n: `{{stop:d1l3}} minutes for fuel plus picnic lunch, dogs out; cumulative {{cum:d1l3}} miles. Open 24 hours, dog park, RV dump, 90 truck spaces.` },
        { t: `12:47–2:53 PM`, w: `Drive to Big Cabin, OK ({{mi:d1l4}} miles).`, n: `About {{dur:d1l4}} on I-44 West through Joplin.` },
        { t: `2:53–3:13 PM`, w: `Fuel stop 4: {{place:bigcabin}}, {{addr:bigcabin}}, {{path:places.bigcabin.phone}}.`, n: `{{stop:d1l4}}-minute fuel stop; cumulative {{cum:d1l4}} miles. 82 truck spaces.` },
        { t: `3:13–4:52 PM`, w: `Drive to Stroud, OK ({{mi:d1l5}} miles).`, n: `About {{dur:d1l5}} via Tulsa.` },
        { t: `4:52–5:37 PM`, w: `Fuel stop 5 and dinner: {{place:stroud}}, {{addr:stroud}}, {{path:places.stroud.phone}}.`, n: `{{stop:d1l5}} minutes for fuel plus dinner; cumulative {{cum:d1l5}} miles. McDonald's, Godfather's Pizza and Love's Fresh Kitchen on site; dog park.` },
        { t: `5:37–7:16 PM`, w: `Drive to Territory Route 66 RV Park, Hinton, OK ({{mi:d1l6}} miles).`, n: `About {{dur:d1l6}} via I-44 and I-40 West; arrive after sunset and darkness. Sites 9 and 10.` },
        { t: `7:16 PM`, w: `Arrive at Territory Route 66 RV Park, Hinton, OK, {{path:campgrounds.territory.phone}}. Total {{dayMi:1}} miles.`, n: `Use the after-hours instructions and site map.` },
        { t: `After arrival`, w: `Top off both vehicles at {{place:hintonLoves}}, {{addr:hintonLoves}}.`, n: `About 10 minutes, so Day 2 starts full. The station is about 1.9 miles (about 5 minutes) from the RV park.` },
        { t: `After the top-off`, w: `Camp setup in the dark at Sites 9 and 10.`, n: `Arrange safe lighting for backing in.` }
      ],
      routeNote: `Route: I-64 West, then I-44 West through St. Louis, Rolla, Springfield, Joplin, Big Cabin, Tulsa and Stroud, then I-40 West to Hinton. This is the shortest route. Google may offer a different road; keep to it.`,
      meals: { b: `Windmill doughnuts at the 5:30 AM meet`, l: `Picnic lunch, out at the Strafford stop (12:07–12:47 PM)`, d: `Love's Stroud, 4:52–5:37 PM; no meal at camp on arrival` },
      mealNotes: [
        `Breakfast: Windmill doughnuts at the 5:30 AM meet at Windmill Marathon & Bakery. The bakery bakes through the early morning with fresh doughnuts ready by 6 a.m., and the gas station/store is open 24 hours. For a 5:45 AM departure the doughnuts may need to be bought ahead (Dec 24). This is a note only: the bakery's Christmas Day hours are not confirmed.`,
        `Lunch: picnic lunch, get the picnic stuff out at the Strafford stop, 12:07–12:47 PM (40 minutes total, fuel plus picnic, dogs out).`,
        `Dinner: Love's #169, Stroud, 4:52–5:37 PM, 45 minutes total (fuel plus dinner). Mile 178, Turner Turnpike, Stroud, OK 74079, (918) 968-2208. Food on site: McDonald's, Godfather's Pizza and Love's Fresh Kitchen. This is the Day 1 dinner, so there is no meal to make at camp on arrival.`
      ],
      confirm: [`d1xmas`]
    },
    {
      n: 2, date: `2026-12-26`, dow: `Sat`, title: `Hinton to Hackberry Campground, Palo Duro Canyon, via Route 66`, short: `Route 66 to Palo Duro`,
      depart: `08:00`, arrive: `18:17`, sunset: `5:38 PM`, dark: `6:08 PM`, camp: `hackberry`,
      legs: [`d2l1`, `d2l2`, `d2l3`, `d2l4`, `d2l5`, `d2l6`, `d2l7`, `d2l8`, `d2l9`, `d2l10`, `d2l11`, `d2l12`],
      weather: `palo_duro`, kind: `drive`, backups: [`cefco`],
      alert: `Setup will be in the dark. Arrival at Hackberry is about {{arrive:2}}; sunset is {{sunset:2}} and darkness {{dark:2}}. Plan lights for Sites 015 and 017.`,
      note: `Final Day 2 plan (Dec 2, 2026): depart {{depart:2}}, {{dayMi:2}} miles, {{dayDrive:2}} driving (includes a 2-minute wait for the Clinton museum to open at 9:00) plus stops, arriving about {{arrive:2}}. Two fuel stops: Hutch's #103 in Elk City and the Phillips 66 (United Express) in Amarillo, {{path:meta.d2fuel.mi}} miles apart (about {{gal:meta.d2fuel.mi}} gallons in the Tacoma, about {{galLeft:meta.d2fuel.mi}} in reserve). Not fuel stops: the replica station at the Route 66 Museum, Love's #229 near Claude (pass it), and Groom. The Devil's Rope Museum in McLean is skipped (closed in winter).`,
      rows: [
        { t: `Before 8:00 AM`, w: `Break camp, hitch, and run checks at Territory Route 66 RV Park, Hinton. Breakfast: no breakfast, or a simple camp breakfast.`, n: `Start full from the Day 1 Hinton top-off ({{place:hintonLoves}}, {{addr:hintonLoves}}).` },
        { t: `8:00 AM`, w: `Depart {{place:territory}}, {{addr:territory}}. Sites 9 and 10.`, n: `{{mi:d2l1}} miles / {{dur:d2l1}} to Hydro.` },
        { t: `8:13–8:23 AM`, w: `{{place:lucilles}}, {{addr:lucilles}}.`, n: `10 minutes: photo and read the signs. No dog stop. Google Maps pins it at 3004 U.S. Route 66 (see confirm).` },
        { t: `9:00–9:45 AM`, w: `{{place:clinton}}, {{addr:clinton}}, {{path:places.clinton.phone}}.`, n: `{{mi:d2l2}} miles / {{dur:d2l2}} from Hydro; arrive about 8:58, opens 9:00. Confirmed open 9 a.m. on Dec 26 by Aaron (Dec 2). 45 minutes. Dogs stay in the cars.` },
        { t: `10:23–11:08 AM`, w: `{{place:elkcity}}, {{addr:elkcity}}, {{path:places.elkcity.phone}}.`, n: `{{mi:d2l3}} miles / {{dur:d2l3}} from Clinton. 45 minutes; adult admission $5. Listed open Mon–Sat 9–5 and closed Christmas Eve and Christmas only, so Dec 26 (Saturday) should be open (to confirm). Dogs stay in the cars.` },
        { t: `11:08–11:28 AM`, w: `Picnic lunch in Elk City.`, n: `20 minutes, light picnic lunch, eat out after the museum. It holds over until the Big Texan (see Meals).` },
        { t: `11:32–11:42 AM`, w: `FUEL: {{place:hutchs}}, {{addr:hutchs}}, {{path:places.hutchs.phone}}.`, n: `{{mi:d2l4}} miles / {{dur:d2l4}}. 10 minutes, dogs out. This is the working station; the gas station on the museum grounds is a 1930s replica with vintage pumps and is not a fuel stop.` },
        { t: `12:35–12:50 PM`, w: `{{place:udrop}}, {{addr:udrop}}.`, n: `{{mi:d2l5}} miles / {{dur:d2l5}}. 15 minutes, pictures only. The cafe is closed Dec 24–Jan 3. No lunch here.` },
        { t: `About 1:40 PM`, w: `{{place:groom}}: drive-by only, no stop.`, n: `{{mi:d2l6}} miles / {{dur:d2l6}} from Shamrock; visible from the I-40 frontage.` },
        { t: `1:46–2:06 PM`, w: `{{place:cross}}, {{addr:cross}}.`, n: `{{mi:d2l7}} miles / {{dur:d2l7}}. 20 minutes. RV and truck parking. Dogs out.` },
        { t: `3:07–3:22 PM`, w: `{{place:cadillac}}, {{addr:cadillac}}.`, n: `{{mi:d2l8}} miles / {{dur:d2l8}}. 15 minutes, dogs in the cars. Pass Love's #229 in Claude with no stop.` },
        { t: `3:44–4:44 PM`, w: `{{place:bigtexan}}, {{addr:bigtexan}}, {{path:places.bigtexan.phone}}.`, n: `{{mi:d2l9}} miles / {{dur:d2l9}}. 60 minutes, late lunch / early dinner; the main Day 2 meal. Dec 26 hours not verified.` },
        { t: `4:57–5:27 PM`, w: `{{place:unitedAmarillo}}, {{addr:unitedAmarillo}}.`, n: `{{mi:d2l10}} miles / {{dur:d2l10}}. 30 minutes, groceries. Dec 26 holiday hours are not published (confirm). Firewood: the park's burn ban was lifted Oct 3, 2026; bring your own and re-check the park's alerts.` },
        { t: `5:27–5:37 PM`, w: `FUEL TOP-OFF: {{place:unitedExpress}}, {{addr:unitedExpress}}, {{path:places.unitedExpress.phone}}.`, n: `10 minutes, same lot as United. Listed hours need confirming (see Confirm).` },
        { t: `6:17 PM`, w: `Arrive at {{place:hackberry}}, {{addr:hackberry}}. Sites 015 and 017.`, n: `{{mi:d2l12}} miles / {{dur:d2l12}} from Amarillo; setup in the dark. The gate stays open until 10 PM, so no gate code is needed. Watch for the park's late-arrival email on Sat Dec 26; it carries the check-in instructions.` }
      ],
      meals: { b: `No breakfast, or a simple camp breakfast before the 8:00 AM departure`, l: `Light picnic lunch, out at the Elk City stop (11:08–11:28 AM); it holds over until the Big Texan`, d: `Big Texan Steak Ranch, 3:44–4:44 PM (late lunch / early dinner; the main Day 2 meal)` },
      mealNotes: [
        `Breakfast: no breakfast, or a simple camp breakfast before the 8:00 AM departure.`,
        `Lunch: picnic lunch, get the picnic stuff out at the Elk City stop, 11:08–11:28 AM, right after the Elk City museum. Light lunch, eat out. It holds over until the Big Texan.`,
        `Late lunch / early dinner: Big Texan Steak Ranch, Amarillo, 3:44–4:44 PM. This is the main Day 2 meal.`,
        `Snacks at camp: after the Hackberry arrival (about 6:17 PM), from the groceries bought at United Supermarkets, Amarillo, 4:57–5:27 PM.`,
        `No packed lunch at Shamrock / U-Drop Inn; that stop is pictures only.`
      ],
      groceries: {
        h: `Grocery list for the Day 3 camp meals`,
        note: `Buy at {{place:unitedAmarillo}}, {{addr:unitedAmarillo}}, on this day (Sat Dec 26, 4:57–5:27 PM; same lot as the Phillips 66 top-off). The meals are on {{day:3|Day 3}}. Quantities are for 4 adults, 1 serving each of the Day 3 meals, plus drinks. No prices were verified.`,
        place: `unitedAmarillo`,
        groups: [
          { h: `Breakfast: Aaron Breakfast Sandwiches`, items: [
            `Thomas' Sourdough English Muffins: 4 (1 pack of 6 covers it)`,
            `Smithfield sausage patties: 4`,
            `Eggs: 4 (1 dozen covers it)`,
            `Kraft Singles 2% Milk American cheese slices: 4`,
            `Salted butter: a small amount (a single stick covers it)`,
            `Coffee: enough for 4`,
            `Hot cocoa: enough for 4`
          ] },
          { h: `Lunch: chili and grilled cheese`, items: [
            `Canned chili, or chili ingredients (ground beef, beans, tomatoes, seasoning): enough for 4 bowls`,
            `Bread for grilled cheese: 8 slices (2 sandwiches each)`,
            `Cheese slices for grilled cheese: 8 (12 slices in total with the 4 for breakfast)`,
            `Butter for grilling: included in the butter above`
          ] },
          { h: `Dinner: skillet tacos`, items: [
            `Ground beef (or turkey): 1 lb`,
            `Flour or corn tortillas: 8 (2 each)`,
            `Shredded cheese: 1 bag`,
            `Salsa: 1 jar`,
            `Canned beans: 1 can (refried or black beans)`
          ] },
          { h: `Water and camp`, items: [`Jug water for the chili pot, cooking, and cleanup`] }
        ]
      },
      backupNote: `Backup only, not a planned stop: {{place:cefco}}, {{addr:cefco}}, {{path:places.cefco.phone}}.`,
      confirm: [`clintonFee`, `elkCityDec26`, `d2hours`, `unitedHours`, `unitedExpress`, `lucillesAddr`, `hackberryLate`, `firewood`]
    },
    {
      n: 3, date: `2026-12-27`, dow: `Sun`, title: `Palo Duro basecamp, Lighthouse Trail, and camp day`, short: `Hike + camp day`,
      depart: ``, arrive: ``, sunset: `5:39 PM`, dark: `6:09 PM`, camp: `hackberry`, legs: [], weather: `palo_duro`, kind: `camp`,
      stopPlaces: [`lighthouse`],
      note: `No towing or intercity travel is planned; only the short drive to the trailhead and back (park-road mileage is not measured — allow 30 minutes each way). Verify Lighthouse Trail access, conditions, water, and dog rules before leaving camp. All three meals are at the campsite.`,
      rows: [
        { t: `7:00–7:45 AM`, w: `Breakfast at camp: Aaron Breakfast Sandwiches, coffee or hot cocoa, then prepare for the hike.`, n: `Water for every person and dog, snacks, sun protection, first aid, waste bags.` },
        { t: `7:45–8:15 AM`, w: `Drive to the Lighthouse Trailhead.`, n: `Confirm parking and current trail conditions; keep campers secured.` },
        { t: `8:15–11:30 AM`, w: `Hike the Lighthouse Trail and return to the trailhead.`, n: `Relaxed pace; turn around early for heat, weather, dog, or group concerns.` },
        { t: `11:30 AM–12:00 PM`, w: `Return to camp and cool down.`, n: `Refresh water, clean up gear, check dogs for paw or heat problems.` },
        { t: `12:00–1:00 PM`, w: `Lunch at the campsite: hot chili in one pot plus grilled cheese sandwiches.`, n: `No sink needed; jug water only for the pot. Keep food secured.` },
        { t: `1:00–3:30 PM`, w: `Hang out at camp and rest.`, n: `Reading, conversation, naps, cards, a low-key camper reset.` },
        { t: `3:30–4:30 PM`, w: `Optional short campground walk and camp setup.`, n: `Refill water, organize gear, and prepare dinner before daylight fades.` },
        { t: `4:30–6:00 PM`, w: `Dinner preparation and dinner at camp: skillet tacos.`, n: `One skillet, eat at the picnic table, easy cleanup with jugs. Use a sheltered cooking area if windy or cold.` },
        { t: `6:00–8:30 PM`, w: `Evening at camp.`, n: `Conversation, cards, quiet music, stargazing if clear.` },
        { t: `8:30–9:00 PM`, w: `Final dog walk, cleanup, and quiet hours.`, n: `Secure food and gear; prepare clothing and water for Day 4.` }
      ],
      facts: {
        h: `Lighthouse Trail`,
        source: `Texas Parks & Wildlife (TPWD), checked Dec 2, 2026.`,
        items: [
          `2.8 miles one way, 5.6 miles round trip, rated Moderate.`,
          { t: `Time: TPWD's figure is about 2 hours. One secondary source reads that as 2 hours each way and says visitors report 3 to 4 hours round trip. The 8:15–11:30 AM slot (3 hr 15 min) fits a relaxed pace with dogs but may be tight at the long end of that range.`, c: true },
          `Dogs allowed, on a 6-foot leash.`,
          `Water: TPWD says bring at least 1 quart per person per mile, plus extra for dogs, so about 6 quarts per person for the round trip, plus dog water.`,
          `December at Palo Duro (NOAA normals, Canyon, TX): average high about 52°F, low about 24°F. Cold at the 7 AM breakfast, warming by the hike, cold again at dinner, so a hot breakfast, hot lunch and hot dinner fit the day.`
        ]
      },
      meals: { b: `Aaron Breakfast Sandwiches, 7:00–7:45 AM`, l: `Hot chili in one pot plus grilled cheese, 12:00–1:00 PM`, d: `Skillet tacos, 4:30–6:00 PM` },
      mealNotes: [
        `All three meals are at the Hackberry campsite, Palo Duro, for 4 adults. There is no sink (the camper stays winterized), so water comes from jugs. Cook in one pot or one skillet for easy cleanup.`,
        `Breakfast, 7:00–7:45 AM: Aaron Breakfast Sandwiches (English muffin version), 1 each at 450 calories each. Aaron's recipe: 1 Smithfield sausage patty, 1 egg, 1 Kraft Singles 2% Milk American cheese slice, 1 Thomas' Sourdough English Muffin, and butter. Coffee or hot cocoa. Filling before the 5.6-mile hike.`,
        `Lunch, 12:00–1:00 PM: hot chili in one pot plus grilled cheese sandwiches. Simple, hot, no sink needed; jug water only for the pot.`,
        `Dinner, 4:30–6:00 PM: skillet tacos. Seasoned ground beef (or turkey), tortillas, shredded cheese, salsa and canned beans, cooked in one skillet and eaten at the picnic table, with easy cleanup using jugs.`
      ],
      after: `Groceries for these meals are bought on {{day:2|Day 2}} at United Supermarkets in Amarillo: see the {{link:day.html?d=2#groceries|grocery list on the Day 2 page}}.`,
      confirm: [`lighthouse`]
    },
    {
      n: 4, date: `2026-12-28`, dow: `Mon`, title: `Move camp from Palo Duro to MERUS Site 311`, short: `Move to MERUS`,
      depart: `09:00`, arrive: `11:50`, sunset: `5:39 PM`, dark: `6:09 PM`, camp: `merus`, legs: [`d4l1`, `d4l2`], weather: `merus`, kind: `drive`, trails: true,
      routePoints: [`hackberry`, `unitedCanyon`, `aceCanyon`, `merus`],
      note: `Tow both campers from Hackberry to Canyon, then to MERUS, and drop them in the free truck-and-trailer parking at the main gates. Spend 12:00–4:00 PM on the trails with lunch on the trails (probable lunch spot: Mission Mars, about 1:30 PM), then come back to the lot at 4:00 PM, take the campers to Site 311 and set up. Dinner is at camp. The two mapped road legs total {{dayMi:4}} miles / {{dayDrive:4}} driving; allow 35 minutes for the first leg with campers.`,
      rows: [
        { t: `7:00–8:00 AM`, w: `Breakfast at Hackberry Campground, Sites 015 and 017.`, n: `Simple camp breakfast (see Meals).` },
        { t: `8:00–9:00 AM`, w: `Break camp and hitch both trailers.`, n: `Water, power, leveling, tire, light, and hitch checks. Hackberry checkout is 12:00 PM.` },
        { t: `9:00–9:28 AM`, w: `Drive Hackberry to Canyon.`, n: `{{mi:d4l1}} miles / {{dur:d4l1}} mapped; allow 35 minutes towing.` },
        { t: `9:28–10:35 AM`, w: `Canyon stop (about {{stop:d4l1}} minutes): fuel both vehicles and shop at {{place:unitedCanyon}}, {{addr:unitedCanyon}}. Propane at {{place:aceCanyon}}, {{addr:aceCanyon}}, {{path:places.aceCanyon.phone}}.`, n: `Groceries: trail lunch and dinner, Day 5 breakfast, drinks, dog supplies, water, ice (see the grocery list below). Ace Hardware is on the same street, about a mile from United: propane refill or exchange. Hours researched Nov 22, 2026 are Mon–Sat 7:30 AM–8 PM and Sun 9 AM–5 PM; holiday hours around Dec 28 are not verified, so call ahead that week.` },
        { t: `10:35–11:50 AM`, w: `Drive Canyon to MERUS ({{mi:d4l2}} miles).`, n: `{{dur:d4l2}} mapped; allow about 75 minutes. Do not follow GPS onto nearby county roads: see the MERUS directions below.` },
        { t: `About 11:50 AM`, w: `Arrive at {{place:merus}}, {{addr:merus}}. Drop both campers in the free truck-and-trailer parking at the main gates.`, n: `Park use begins 8:30 AM (MERUS's published rule, quoted from its Hours & Directions page). For this reservation, MERUS confirmed entry at 8:00 AM on Dec 28. Check in at the office, pick up the park passes, and confirm the GMRS channel.` },
        { t: `12:00–4:00 PM`, w: `Trails, with lunch on the trails.`, n: `Pick from the trail list below (nothing is locked). Probable lunch spot: Mission Mars, about 1:30 PM. Daylight only.` },
        { t: `4:00–4:45 PM`, w: `Back to the main-gate parking lot, get the campers, take them to Site 311, and set up.`, n: `Lodging check-in is 3:00–5:30 PM (MERUS's published rule). Confirmed Dec 3, 2026 (MERUS reply, Reservation W2OVGA): you may enter at 8:00 AM on Dec 28, stage both campers in the parking area, go off-roading, and set up at Site 311 later.` },
        { t: `4:45–6:30 PM`, w: `Finish setup and dinner prep.`, n: `Check battery, solar, water, heat, and leveling. Sunset is {{sunset:4}} and darkness {{dark:4}}.` },
        { t: `6:30–8:30 PM`, w: `Dinner at camp, Site 311 (boondock).`, n: `Generator quiet hours start at 10:00 PM. Prepare for the Day 5 drive.` }
      ],
      trailPick: true,
      facts: [
        {
          h: `Gear for the trails`,
          source: `MERUS FAQ.`,
          items: [
            `Every 4x4 trail vehicle must carry a working GMRS radio, a working fire extinguisher, and a current paper or offline digital MERUS trail map.`,
            `Aaron has GMRS radios (confirmed Dec 2, 2026) and will use the fire extinguisher from the camper. Confirm the current GMRS channel at check-in.`,
            `Get the current trail map and confirm route access, vehicle limits, and conditions with the park before heading out.`,
            { t: `Dogs on the trails are not verified: confirm whether dogs ride on the trails or stay at camp.`, c: true }
          ]
        },
        { ref: `merusDirections` }
      ],
      meals: { b: `Simple camp breakfast at Hackberry (proposed)`, l: `Packed turkey sandwiches, fruit, chips and water, eaten on the trails (probable spot Mission Mars, about 1:30 PM)`, d: `One-pot sausage pasta at Site 311, 6:30–8:30 PM (proposed, not locked)` },
      mealNotes: [
        `All Day 4 meals use jug or external water only: the camper stays winterized, with no onboard sink.`,
        `Breakfast, 7:00–8:00 AM at Hackberry: simple camp breakfast (proposed, not locked): coffee, oatmeal or cereal, and fruit. No new cooking.`,
        `Lunch, on the trails, about 1:30 PM (probable spot Mission Mars): packed turkey sandwiches, fruit, chips and water, bought at United in Canyon that morning. This is lunch on the trails, not a picnic at the campsite.`,
        `Dinner, 6:30–8:30 PM at camp, Site 311: one-pot sausage pasta on the propane stove (proposed, not locked): Italian sausage, penne, canned tomatoes or pasta sauce, and Parmesan.`
      ],
      groceries: {
        h: `Day 4 grocery list`,
        note: `Buy at {{place:unitedCanyon}}, {{addr:unitedCanyon}}, on this day (about 9:28–10:35 AM). Quantities are for 4 adults. No prices were verified.`,
        place: `unitedCanyon`,
        groups: [
          { h: `Trail lunch`, items: [`Deli turkey: 1 lb`, `Bread: 1 loaf`, `Cheese slices: 8`, `Fruit: 4`, `Chips: 1 bag`, `Drinking water`] },
          { h: `Dinner (proposed one-pot sausage pasta)`, items: [`Italian sausage: 1 lb`, `Penne: 1 box`, `Canned tomatoes or pasta sauce: 1 jar`, `Parmesan: small tub`, `Onion: 1 and garlic: 1, if not already on hand`] },
          { h: `Day 5 breakfast`, items: [`Oatmeal or cereal`, `Coffee for 4`] },
          { h: `Plus`, items: [`Drinking water`, `Ice`, `Dog food and supplies as needed`] }
        ]
      },
      confirm: [`merusDropoff`, `merusTrailers`, `merusSlope`, `aceHours`, `unitedCanyonHours`, `d4meals`]
    },
    {
      n: 5, date: `2026-12-29`, dow: `Tue`, title: `Move from MERUS to Big Pines Campground, Tyler`, short: `MERUS to Tyler`,
      depart: `07:15`, sunset: `5:25 PM`, dark: `5:55 PM`, camp: `bigpines`, weather: `tyler`, kind: `drive`, services: [`washateria`],
      alert: `Dark setup: arrival is about {{arrive:5}}, after the {{sunset:5}} sunset. Tyler State Park's gates stay open until 10:00 PM, so either plan enters normally. Gate code 7358 is needed only after 10:00 PM.`,
      note: `Southfork Ranch is a scheduled 30-minute photo stop in both plans. The 12 mpg Tacoma plan needs no extra fuel stops and arrives about 6:03 PM; the 10 mpg plan adds Tacoma top-offs in Vernon and Decatur and arrives about 6:44 PM. The Bronco stays at 11 mpg. Plan B's route is 0.1 mi longer (462.2 mi against 462.1 mi) because it runs via Vernon and Decatur; the trip total uses Plan A. Laundry is nearby at the Washateria — see Day 6.`,
      plans: {
        mpg12: {
          planLabel: `Plan A · Tacoma 12 mpg`, arrive: `18:03`, legs: [`d5a1`, `d5a2`, `d5a3`, `d5a4`, `d5a5`],
          includeOrigin: true,
          rows: [
            { t: `5:30–6:15 AM`, w: `Breakfast at MERUS Site 311; pack lunch and dog water.`, n: `Proposed: oatmeal or cereal with coffee.` },
            { t: `6:15–7:15 AM`, w: `Break down the boondock site and hitch both campers.`, n: `Check tires, hitch, lights, battery, water, and recovery gear.` },
            { t: `7:15–7:47 AM`, w: `MERUS → Claude.`, n: `{{mi:d5a1}} miles / {{dur:d5a1}} (OSRM).` },
            { t: `7:47–8:07 AM`, w: `Fuel both vehicles at {{place:allsups}}, {{addr:allsups}}.`, n: `Top off after Day 4 overlanding; confirm trailer clearance.` },
            { t: `8:07–11:39 AM`, w: `Claude → Wichita Falls.`, n: `{{mi:d5a2}} miles / {{dur:d5a2}} (OSRM). Tacoma uses 16.5 gal, leaving 1.7 gal.` },
            { t: `11:39 AM–12:24 PM`, w: `Fuel, packed lunch, restroom, and dog break at {{place:loves269}}, {{addr:loves269}}.`, n: `Inspect both rigs.` },
            { t: `12:24–3:07 PM`, w: `Wichita Falls → Southfork Ranch.`, n: `{{mi:d5a3}} miles / {{dur:d5a3}} (OSRM).` },
            { t: `3:07–3:37 PM`, w: `Southfork Ranch, {{addr:southfork}} — photo stop.`, n: `Scheduled 30-minute stop.` },
            { t: `3:37–4:39 PM`, w: `Southfork Ranch → TA Travel Center, Terrell.`, n: `{{mi:d5a4}} miles / {{dur:d5a4}} (OSRM). Wichita Falls → Terrell via Southfork is 186.2 miles and uses 15.5 gal, leaving 2.7 gal.` },
            { t: `4:39–4:59 PM`, w: `Top off at {{place:taTerrell}}, {{addr:taTerrell}}.`, n: `Restroom and dog break.` },
            { t: `4:59–6:03 PM`, w: `Terrell → Big Pines Campground, Tyler State Park.`, n: `{{mi:d5a5}} miles / {{dur:d5a5}} (OSRM).` },
            { t: `~6:03 PM`, w: `Arrive Big Pines, Sites BP-306 (50 ft) and BP-308 (70 ft); both have 30/50 amp electrical hookups.`, n: `Parked by 6:03 PM ({{sunsetGap:5|mpg12}}). Dark setup. Dinner at camp; prepare for Day 6.` }
          ]
        },
        mpg10: {
          planLabel: `Plan B · Tacoma 10 mpg`, arrive: `18:44`, legs: [`d5b1`, `d5b2`, `d5b3`, `d5b4`, `d5b5`, `d5b6`, `d5b7`],
          alert: `Plan B total: {{dayMi1:5}} miles. That is 0.1 mile more than Plan A's 462.1 miles, and the difference is real, not an error: Plan B runs via Vernon and Decatur for the Tacoma top-offs, which makes the route genuinely 0.1 mile longer.`,
          includeOrigin: true, backups: [`cefcoVernon`, `taExpressDecatur`, `quickAlsDecatur`],
          backupNote: `Vernon backup: CEFCO across US-287. Decatur backups: TA Express and Quick Al's; verify the TA Express pin before relying on it.`,
          rows: [
            { t: `5:30–6:15 AM`, w: `Breakfast at MERUS Site 311; pack lunch and dog water.`, n: `Proposed: oatmeal or cereal with coffee.` },
            { t: `6:15–7:15 AM`, w: `Break down the boondock site and hitch both campers.`, n: `Check tires, hitch, lights, battery, water, and recovery gear.` },
            { t: `7:15–7:47 AM`, w: `MERUS → Claude.`, n: `{{mi:d5b1}} miles / {{dur:d5b1}} (OSRM).` },
            { t: `7:47–8:07 AM`, w: `Fuel both vehicles at {{place:allsups}}, {{addr:allsups}}.`, n: `Top off after Day 4 overlanding; confirm trailer clearance.` },
            { t: `8:07–10:41 AM`, w: `Claude → TA Vernon.`, n: `{{mi:d5b2}} miles / {{dur:d5b2}} (OSRM).` },
            { t: `10:41–11:01 AM`, w: `Top off the Tacoma at {{place:taVernon}}, {{addr:taVernon}}, {{path:places.taVernon.phone}}.`, n: `TravelCenters of America truck stop, open 24 hours. CEFCO is the backup across the road.` },
            { t: `11:01–11:59 AM`, w: `TA Vernon → Love's #269, Wichita Falls.`, n: `{{mi:d5b3}} miles / {{dur:d5b3}} (OSRM).` },
            { t: `11:59 AM–12:44 PM`, w: `Fuel, packed lunch, restroom, and dog break at {{place:loves269}}, {{addr:loves269}}.`, n: `Inspect both rigs.` },
            { t: `12:44–2:03 PM`, w: `Wichita Falls → Raceway, Decatur.`, n: `{{mi:d5b4}} miles / {{dur:d5b4}} (OSRM).` },
            { t: `2:03–2:23 PM`, w: `Top off the Tacoma at {{place:racewayDecatur}}, {{addr:racewayDecatur}}, {{path:places.racewayDecatur.phone}}.`, n: `Listing address and coordinates 33.240512, -97.572208 are authoritative; confirm the pin and hours.` },
            { t: `2:23–3:48 PM`, w: `Raceway → Southfork Ranch.`, n: `{{mi:d5b5}} miles / {{dur:d5b5}} (OSRM).` },
            { t: `3:48–4:18 PM`, w: `Southfork Ranch, {{addr:southfork}} — photo stop.`, n: `Scheduled 30-minute stop.` },
            { t: `4:18–5:20 PM`, w: `Southfork Ranch → TA Travel Center, Terrell.`, n: `{{mi:d5b6}} miles / {{dur:d5b6}} (OSRM).` },
            { t: `5:20–5:40 PM`, w: `Top off at {{place:taTerrell}}, {{addr:taTerrell}}.`, n: `Restroom and dog break.` },
            { t: `5:40–6:44 PM`, w: `Terrell → Big Pines Campground, Tyler State Park.`, n: `{{mi:d5b7}} miles / {{dur:d5b7}} (OSRM).` },
            { t: `~6:44 PM`, w: `Arrive Big Pines, Sites BP-306 (50 ft) and BP-308 (70 ft); both have 30/50 amp electrical hookups.`, n: `Parked by 6:44 PM ({{sunsetGap:5|mpg10}}). Dark setup. Dinner at camp; prepare for Day 6.` }
          ]
        }
      },
      fuelPlans: {
        mpg12: { tacomaGallons: 38.5, tacomaCost: 138.63, broncoGallons: 42.0, broncoCost: 151.24, combined: 289.87 },
        mpg10: { tacomaGallons: 46.2, tacomaCost: 166.39, broncoGallons: 42.0, broncoCost: 151.24, combined: 317.63 }
      },
      lateArrival: [
        `Gates do not close until 10:00 PM, so either planned arrival enters with no problem. Gate code 7358 is needed only after 10:00 PM; both Oct 2 ReserveAmerica confirmation emails list the same code.`,
        `The late-arrivals list is at the brown bulletin board in front of the office, also the self-pay station. Fill out an envelope with the reservation information for a temporary vehicle permit, then register at Headquarters the next morning.`,
        `Tyler State Park: 789 Park Road 16, Tyler, TX 75706 · (903) 597-5338 · TylerSP@tpwd.texas.gov. Office hours Mon–Fri 8:00 AM–5:00 PM.`,
        `Source: Brianna Lebaron, Tyler State Park, email reply "Late arrival instructions," Dec 3, 2026 at 12:00 PM CST.`
      ],
      meals: { b: `MERUS camp`, l: `Packed lunch`, d: `Camp` },
      mealNotes: [
        `PROPOSED — Breakfast, 5:30–6:15 AM at MERUS: oatmeal or cereal with coffee. Ingredients are on the Day 4 Canyon grocery list.`,
        `PROPOSED — Lunch at Love's Wichita Falls: packed turkey sandwiches, fruit, chips, and water. The Day 4 Canyon shop needs double the deli turkey and bread for the Day 4 trail lunch plus this lunch; do not move that grocery list here.`,
        `PROPOSED — Dinner at Big Pines: one-pot beef stew (beef, potatoes, carrots, canned tomatoes) on the propane stove, with bread. Buy the ingredients during the Day 4 Canyon shop so no Tyler grocery run is needed after dark. Alternative not chosen: grilled chicken with foil-packet potatoes and vegetables.`
      ],
      confirm: [`allsupsPhone`, `d5southfork`, `d5raceway`, `d5taExpress`]
    },
    {
      n: 6, date: `2026-12-30`, dow: `Wed`, title: `Big Pines basecamp: East Texas Oil Museum, lunch out, laundry, and fuel top-off`, short: `Museum, laundry, fuel`,
      depart: `09:15`, arrive: `16:30`, sunset: `5:25 PM`, dark: `5:55 PM`, camp: `bigpines`, legs: [`d6l1`, `d6l2`, `d6l3`, `d6l4`], fixedMpg: 11, weather: `tyler`, kind: `camp`, services: [`washateria`],
      note: `No camper relocation. The campers stay at Big Pines while both tow vehicles make a local loop: Kilgore (museum and lunch out), the Washateria for laundry, and a fuel top-off at the Pilot on FM 14. I-20 is the only route to Kilgore; no alternate is planned. Local-loop total: {{dayMi:6}} miles / {{dayDrive:6}} of driving. At 11 mpg and $3.60/gal that is about 5.5 gal and $19.73 per vehicle, $39.47 combined.`,
      rows: [
        { t: `7:30–8:30 AM`, w: `Breakfast at camp.`, n: `Proposed, not locked: eggs, bacon, toast, and coffee — or repeat the Aaron breakfast sandwich. Pack laundry bags and Day 7 lunch supplies.` },
        { t: `8:30–9:15 AM`, w: `Dog care.`, n: `Walks and playtime, then load the dogs into the tow vehicles with water.` },
        { t: `9:15–9:50 AM`, w: `Drive Big Pines → Kilgore.`, n: `{{mi:d6l1}} miles / {{dur:d6l1}} via I-20, the only route.` },
        { t: `10:00 AM–12:00 PM`, w: `East Texas Oil Museum, {{addr:oilmuseum}}, {{path:places.oilmuseum.phone}}.`, n: `Open Wed Dec 30. Dogs wait in the tow vehicles; do a mid-visit dog check at about 11:00 AM using same-day re-entry. See the verified museum facts below.` },
        { t: `12:00–1:00 PM`, w: `Lunch out in Kilgore — choose on the day.`, n: `Pick from the lunch dropdown below; nothing is selected by default. At lunch spots other than Edgar's, dogs wait in the vehicles about 45 min in cool weather.` },
        { t: `1:00–1:25 PM`, w: `Drive Kilgore → Washateria.`, n: `About {{mi:d6l2}} miles / {{dur:d6l2}}.` },
        { t: `1:25–3:45 PM`, w: `Laundry at the Washateria, {{addr:washateria}}, {{path:services.washateria.phone}} (open {{path:services.washateria.hours}}).`, n: `Wash about 40 min + dry about 45 min; plan 2+ hours for four adults' camp laundry. Bring quarters and a card (payment method not verified). Call ahead for holiday hours, prices, and machine counts.` },
        { t: `3:45–4:00 PM`, w: `Drive Washateria → Pilot Travel Center, FM 14.`, n: `{{mi:d6l3}} miles / {{dur:d6l3}}.` },
        { t: `4:00–4:20 PM`, w: `Fuel top-off, both vehicles, at {{place:pilotTyler}}, {{addr:pilotTyler}}, {{path:places.pilotTyler.phone}}.`, n: `Restroom and dog break. Backup: Exxon, {{addr:exxonTyler}}, {{path:places.exxonTyler.phone}}, Wed 5 AM–9 PM (closer to the park, tighter lot).` },
        { t: `4:20–4:30 PM`, w: `Drive Pilot → Big Pines.`, n: `{{mi:d6l4}} miles / {{dur:d6l4}}.` },
        { t: `4:30–5:00 PM`, w: `Day 7 prep.`, n: `Tire pressure, hitch, lights, batteries, water, food, and the weather forecast.` },
        { t: `5:00–6:30 PM`, w: `Dinner at camp.`, n: `Proposed, not locked: camp burgers and chips. Organize the Day 7 packed lunch during dinner prep.` },
        { t: `6:30–8:30 PM`, w: `Quiet evening at Big Pines.`, n: `Secure gear, charge devices, confirm the 12:00 PM checkout, and set the Day 7 departure for 6:00 AM.` }
      ],
      facts: [{
        h: `East Texas Oil Museum — verified facts`,
        source: `Museum's own visit page (easttexasoilmuseum.kilgore.edu/visit, read Dec 3, 2026) and the Dec 3 plan.`,
        items: [
          `Address and contact: 1301 S Henderson Blvd, Kilgore, TX 75662 · (903) 983-8295 · ETOM@kilgore.edu.`,
          `Hours: open Mon–Sat 9 AM–5 PM, last admission 4 PM; closed Sundays. Closed Dec 23–25, 2026 and Dec 31, 2026–Jan 1, 2027, so Wed Dec 30 is open.`,
          `Admission: adults $10; children 3–11 $7; under 2 free; seniors and military 10% off. Tickets are sold at the museum only; no booking needed. Allow at least 1.5 hours.`,
          `Your ticket allows same-day re-entry. Parking is free.`,
          `Dogs: they wait in the tow vehicles during the visit. Use the same-day re-entry for a dog check at about 11:00 AM. Late-December Kilgore daytime highs are normally in the 50s; check the Dec 30 forecast closer to the date.`,
          `Call to confirm: some older listings say Wed–Sat 10 AM–5 PM, so call (903) 983-8295 before the trip.`
        ]
      }],
      lunch: {
        h: `Lunch out in Kilgore — choose on the day`,
        note: `Lunch is not part of the route. At lunch spots other than Edgar's, the dogs wait in the vehicles about 45 min in cool weather.`,
        options: [
          { place: `circleCafe`, kind: `Diner`, rating: `4.6 stars (103 reviews)`, hours: `Wed 5:30 AM–2:00 PM`, food: `Chicken fried steak, plate lunch specials, grits`, dist: `0.9 mi from the museum`, note: `Closes 2 PM.` },
          { place: `mckays`, kind: `Southern buffet`, rating: `4.0 stars (71 reviews)`, hours: `Wed 10:45 AM–2:00 PM`, food: `Home cooking, salad bar, bread pudding`, dist: `2.0 mi from the museum`, note: `Closes 2 PM.` },
          { place: `edgars`, kind: `Tacos`, rating: `4.8 stars (55 reviews)`, hours: `Wed 10 AM–8 PM`, food: `Street tacos, quesabirria, outdoor seating`, dist: `0.8 mi from the museum`, note: `The only option open past 2 PM; outdoor seating, so the dogs-wait-in-the-vehicles rule does not apply here.` },
          { place: `countryTavern`, kind: `BBQ`, rating: ``, hours: `Hours not verified`, food: `BBQ ribs, since 1939`, dist: `6.8 mi / 10 min from the museum`, note: `Cell service drops out on FM 2767; download directions ahead.` }
        ]
      },
      backups: [`exxonTyler`],
      backupNote: `Backup for the Pilot top-off only; not part of the primary schedule.`,
      links: [{ label: `East Texas Oil Museum — visit info`, url: `https://easttexasoilmuseum.kilgore.edu/visit/` }],
      meals: { b: `Camp`, l: `Out in Kilgore (choose on the day)`, d: `Camp` },
      mealNotes: [
        `PROPOSED — Breakfast, 7:30–8:30 AM at camp: eggs, bacon, toast, and coffee; or repeat the Aaron breakfast sandwich. Pack laundry bags and Day 7 lunch supplies afterward.`,
        `Lunch, 12:00–1:00 PM: out in Kilgore. The party chooses on the day from Circle Cafe, McKay's Ranch House, Edgar's Big Taco #2, or Country Tavern (see the lunch dropdown).`,
        `PROPOSED — Dinner, 5:00–6:30 PM at camp: camp burgers and chips. Organize the Day 7 packed lunch during dinner prep.`
      ],
      confirm: [`d6lunch`, `laundryHours`]
    },
    {
      n: 7, date: `2026-12-31`, dow: `Thu`, title: `Move from Big Pines to Dauphin Island`, short: `Tyler to Dauphin Island`,
      depart: `06:00`, arrive: `17:10`, sunset: `5:04 PM`, dark: `5:34 PM`, camp: `dauphin`, legs: [`d7a1`, `d7a2`, `d7a3`, `d7a4`], totalMi: 533.0, totalMin: 627, weather: `dauphin_island`, kind: `drive`, services: [`planesudz`], includeOrigin: true,
      alert: `ARRIVAL DEADLINE: Thursday gatehouse closing is 6:30 PM, and guests are advised to arrive at least 45 minutes early. Register by about 5:45 PM. Route A arrives about 5:10 PM, 35 minutes before that deadline; Route B arrives about 5:03 PM, 42 minutes before it. The margin is still modest. If anything runs long, use the campground's after-hours instructions once confirmed.`,
      note: `Route A via I-20/I-59 is primary: {{dayMi1:7}} miles / {{dayDrive:7}} driving, avoiding Baton Rouge and New Orleans. Route B via I-49/I-10 is the alternate and passes Baton Rouge before I-12 bypasses New Orleans. Both leave at 6:00 AM and include three 15-minute fuel/dog stops. Lunch is a packed lunch, organized during Day 6 dinner prep: get it out of the cooler at the midday fuel stop and eat on the road, with no separate lunch stop. Route A arrives about 5:10 PM, just after the 5:04 PM sunset; Route B arrives about 5:03 PM, just before it; setup finishes in the dark either way.`,
      rows: [
        { t: `Before 6:00 AM`, w: `Breakfast, break camp, and hitch both campers at Big Pines.`, n: `Start both tow vehicles fueled from the Day 6 top-off at Pilot on FM 14 in Tyler.` },
        { t: `6:00 AM`, w: `Depart Big Pines Campground, {{addr:bigpines}}.`, n: `Route A primary: I-20 / I-59 via Jackson and Hattiesburg.` },
        { t: `8:19–8:34 AM`, w: `Fuel and dog break at {{place:lovesMinden}}, {{addr:lovesMinden}}, {{path:places.lovesMinden.phone}}.`, n: `{{mi:d7a1}} miles / {{dur:d7a1}}; 11.5 gal used.` },
        { t: `11:26–11:41 AM`, w: `Fuel at {{place:lovesVicksburg}}, {{addr:lovesVicksburg}}, {{path:places.lovesVicksburg.phone}}; get the packed lunch out of the cooler here, eat on the road.`, n: `{{mi:d7a2}} miles / {{dur:d7a2}}; 14.1 gal used. No separate lunch stop. Eastbound approach uses two roundabouts, and an Aug 2026 review says I-20 narrows to one lane leaving—allow extra time.` },
        { t: `2:13–2:28 PM`, w: `Fuel and dog break at {{place:lovesHattiesburg565}}, {{addr:lovesHattiesburg565}}, {{path:places.lovesHattiesburg565.phone}}.`, n: `{{mi:d7a3}} miles / {{dur:d7a3}}; 11.4 gal used.` },
        { t: `~5:10 PM`, w: `Arrive {{place:dauphin}}, {{addr:dauphin}}, {{path:campgrounds.dauphin.phone}}.`, n: `{{mi:d7a4}} miles / {{dur:d7a4}}; 11.5 gal used. Register-by margin: 35 minutes. Setup finishes in the dark.` },
        { t: `6:30 PM`, w: `Early dinner at camp.`, n: `Keep the evening simple after the long tow.` },
        { t: `8:00 PM`, w: `Quiet New Year's Eve; secure camp.`, n: `Quiet time begins at 10:00 PM.` }
      ],
      backups: [`taTallulah`, `lovesTallulah`, `lovesFlowood`, `lovesHattiesburg294`, `pilotHattiesburg`, `pilotWestMonroe`],
      backupNote: `Backup only; not part of the primary schedule.`,
      routePlans: {
        A: {
          planLabel: `Route A · PRIMARY · I-20 / I-59`, arrive: `17:10`, legs: [`d7a1`, `d7a2`, `d7a3`, `d7a4`], totalMi: 533.0, totalMin: 627, includeOrigin: true,
          after: `Route A total: 533.0 miles, 10 hr 27 min driving. At 11 mpg and $3.60/gal: 48.5 gal and $174.44 per vehicle, $348.87 combined. Longest fuel leg is 155.6 miles, using 14.1 gal and leaving about 4.1 gal in the Tacoma's 18.2-gal tank.`,
          backups: [`taTallulah`, `lovesTallulah`, `lovesFlowood`, `lovesHattiesburg294`, `pilotHattiesburg`, `pilotWestMonroe`],
          backupNote: `Backup only; not part of the primary schedule.`,
          rows: [
            { t: `Before 6:00 AM`, w: `Breakfast, break camp, and hitch both campers at Big Pines.`, n: `Start both tow vehicles fueled from the Day 6 top-off at Pilot on FM 14 in Tyler.` },
            { t: `6:00 AM`, w: `Depart Big Pines Campground, {{addr:bigpines}}.`, n: `Route A primary: I-20 / I-59 via Jackson and Hattiesburg.` },
            { t: `8:19–8:34 AM`, w: `Fuel and dog break at {{place:lovesMinden}}, {{addr:lovesMinden}}, {{path:places.lovesMinden.phone}}.`, n: `{{mi:d7a1}} miles / {{dur:d7a1}}; 11.5 gal used.` },
            { t: `11:26–11:41 AM`, w: `Fuel at {{place:lovesVicksburg}}, {{addr:lovesVicksburg}}, {{path:places.lovesVicksburg.phone}}; get the packed lunch out of the cooler here, eat on the road.`, n: `{{mi:d7a2}} miles / {{dur:d7a2}}; 14.1 gal used. No separate lunch stop. Eastbound approach uses two roundabouts, and an Aug 2026 review says I-20 narrows to one lane leaving—allow extra time.` },
            { t: `2:13–2:28 PM`, w: `Fuel and dog break at {{place:lovesHattiesburg565}}, {{addr:lovesHattiesburg565}}, {{path:places.lovesHattiesburg565.phone}}.`, n: `{{mi:d7a3}} miles / {{dur:d7a3}}; 11.4 gal used.` },
            { t: `~5:10 PM`, w: `Arrive {{place:dauphin}}, {{addr:dauphin}}, {{path:campgrounds.dauphin.phone}}.`, n: `{{mi:d7a4}} miles / {{dur:d7a4}}; 11.5 gal used. Register-by margin: 35 minutes. Setup finishes in the dark.` },
            { t: `6:30 PM`, w: `Early dinner at camp.`, n: `Keep the evening simple after the long tow.` },
            { t: `8:00 PM`, w: `Quiet New Year's Eve; secure camp.`, n: `Quiet time begins at 10:00 PM.` }
          ]
        },
        B: {
          planLabel: `Route B · ALTERNATE · I-49 / I-10`, arrive: `17:03`, legs: [`d7b1`, `d7b2`, `d7b3`, `d7b4`], totalMi: 543.5, totalMin: 618, includeOrigin: true,
          after: `Route B total: 543.5 miles, 10 hr 18 min driving. At 11 mpg and $3.60/gal: 49.4 gal and $177.87 per vehicle, $355.75 combined. Longest fuel leg is 170.2 miles, using 15.5 gal and leaving about 2.7 gal in the Tacoma's 18.2-gal tank. This route is longer and adds Baton Rouge and New Year's Eve metro traffic.`,
          backups: [`lovesGrosseTete`, `taPortAllen`, `pilotPortAllen`, `petroHammond`, `pilotHammond`, `quartersOpelousas`, `truckstop167`],
          backupNote: `Backup only. Quarters Casino & Travel Plaza or Truckstop 167 are mid-leg top-off options if the gauge drops between Natchitoches and Port Allen.`,
          rows: [
            { t: `Before 6:00 AM`, w: `Breakfast, break camp, and hitch both campers at Big Pines.`, n: `Start both tow vehicles fueled from the Day 6 top-off at Pilot on FM 14 in Tyler.` },
            { t: `6:00 AM`, w: `Depart Big Pines Campground, {{addr:bigpines}}.`, n: `Route B alternate: I-49 / I-10 through Alexandria, Baton Rouge, and Slidell; I-12 bypasses New Orleans.` },
            { t: `8:50–9:05 AM`, w: `Fuel and dog break at {{place:natchitochesPlaza}}, {{addr:natchitochesPlaza}}, {{path:places.natchitochesPlaza.phone}}.`, n: `{{mi:d7b1}} miles / {{dur:d7b1}}; 14.4 gal used. Chevron with truck parking; open 24 hours.` },
            { t: `12:16–12:31 PM`, w: `Fuel at {{place:lovesPortAllen}}, {{addr:lovesPortAllen}}, {{path:places.lovesPortAllen.phone}}; get the packed lunch out of the cooler here, eat on the road.`, n: `{{mi:d7b2}} miles / {{dur:d7b2}}; 15.5 gal used. No separate lunch stop.` },
            { t: `2:18–2:33 PM`, w: `Fuel and dog break at {{place:taSlidell}}, {{addr:taSlidell}}, {{path:places.taSlidell.phone}}.`, n: `{{mi:d7b3}} miles / {{dur:d7b3}}; 8.7 gal used. Open 24/7; Country Pride; 139 truck spaces.` },
            { t: `~5:03 PM`, w: `Arrive {{place:dauphin}}, {{addr:dauphin}}, {{path:campgrounds.dauphin.phone}}.`, n: `{{mi:d7b4}} miles / {{dur:d7b4}}; 10.8 gal used. Register-by margin: 42 minutes. Setup finishes in the dark.` },
            { t: `6:30 PM`, w: `Early dinner at camp.`, n: `Keep the evening simple after the long tow.` },
            { t: `8:00 PM`, w: `Quiet New Year's Eve; secure camp.`, n: `Quiet time begins at 10:00 PM.` }
          ]
        }
      },
      fuelRoutes: {
        A: { gallonsEach: 48.4545, costEach: 174.4364, combined: 348.8727 },
        B: { gallonsEach: 49.4091, costEach: 177.8727, combined: 355.7455 }
      },
      meals: { b: `Quick camp breakfast`, l: `Packed lunch, eaten on the road`, d: `Camp` },
      foodNotes: [
        `Breakfast — Quick camp breakfast before the 6:00 AM departure.`,
        `Lunch — Packed lunch, eaten on the road: get it out of the cooler at the midday fuel stop (Love's #776 Vicksburg on Route A, Love's #240 Port Allen on Route B) and eat while driving; no takeout, no picnic stop, no separate lunch stop. The packed lunch is organized during Day 6 dinner prep.`,
        `Dinner — Camp at Dauphin Island Campground after arrival (~5:10 PM Route A / ~5:03 PM Route B); eat on the road if delayed.`
      ],
      confirm: [`dauphinArrival`, `dauphinSites`]
    },
    {
      n: 8, date: `2027-01-01`, dow: `Fri`, title: `Dauphin Island basecamp, beach walks, and New Year's Day on the island`, short: `Island day`,
      depart: ``, arrive: ``, sunset: `5:05 PM`, dark: `5:35 PM`, camp: `dauphin`, legs: [], weather: `dauphin_island`, kind: `camp`, services: [], stopPlaces: [`eastEnd`, `audubon`, `islanders`, `skinners`, `shipShore`, `publicBeach`],
      note: `Keep the campers at the campground all day. Both forts, the Mobile Bay Ferry, and the Alabama Aquarium are closed on New Year's Day, so this is a beach-and-dogs day on the island: East End Beach past Fort Gaines, the Audubon Bird Sanctuary, lunch out at Islanders, groceries on the island, and the Public Beach in the afternoon. Sunrise is about 6:59 AM and sunset about 5:05 PM. Day 9 leaves the campground at 8:50 AM with Fort Gaines, or 6:45 AM for the no-fort early start; finish Day 9 prep before dinner.`,
      rows: [
        { t: `7:30–8:30 AM`, w: `Breakfast at camp.`, n: `Proposed, not locked: eggs, bacon, toast, and coffee — or repeat the Aaron breakfast sandwich.` },
        { t: `8:30–9:00 AM`, w: `Dog care, then drive to the east end (about 3 mi).`, n: `Leash, waste bags, and water for every dog.` },
        { t: `9:00–11:00 AM`, w: `East End Beach walk with the dogs, past Fort Gaines, plus the Audubon Bird Sanctuary trails.`, n: `Exterior views and photos of Fort Gaines only; the fort is closed. The sanctuary is 137 acres with about 3 mi of trails, free, dogs on leash.` },
        { t: `11:00 AM–12:30 PM`, w: `Lunch out at {{place:islanders}}, {{addr:islanders}}.`, n: `Family-owned, fresh Gulf seafood, shrimp and grits, catch of the day; the front deck is dog-friendly. Tue–Sun 11 AM–9 PM. CALL AHEAD to confirm Jan 1 hours: {{path:places.islanders.phone}}. Backup: {{place:pirates}}, {{addr:pirates}}, {{path:places.pirates.phone}}; daily 11 AM–9 PM per listings, Jan 1 hours not verified.` },
        { t: `12:30–1:00 PM`, w: `Groceries for dinner, on the island: {{place:skinners}}, {{addr:skinners}}, {{path:places.skinners.phone}}, and {{place:shipShore}}, {{addr:shipShore}}, {{path:places.shipShore.phone}}.`, n: `Skinner's has fresh shrimp and oysters and will steam to order. JG Ship & Shore is the island's small general store: basics, frozen foods, snacks; pricey, limited selection. Jan 1 hours for both are not verified, so call ahead. Full-shop fallback: {{place:greers}}, {{addr:greers}}, {{path:places.greers.phone}} — about 15 mi / 25 min off-island.` },
        { t: `1:00–4:00 PM`, w: `Beach time with the dogs at {{place:publicBeach}}, {{addr:publicBeach}}.`, n: `Open 8 AM–5 PM; dogs on leash. Parking is $5.35 per vehicle (winter rate, Oct 1–Mar 31) via ParkMobile Zone 95202, enforced 8 AM–5 PM; one payment covers all four town beaches the same day. Do NOT take the dogs to West End Beach (bird nesting habitat; no dogs). Island-wide leash law; clean up after the dogs; no glass, fires, or grills on the sand; no lifeguards.` },
        { t: `4:00–5:00 PM`, w: `Back to camp; Day 9 prep.`, n: `Fuel both vehicles, tire pressure, hitch, lights, batteries, water, food, and weather; confirm the Day 9 departure (8:50 AM with Fort Gaines, or 6:45 AM for the no-fort early start).` },
        { t: `5:00–6:30 PM`, w: `Dinner at camp.`, n: `Proposed, not locked: grilled shrimp skewers with foil-packet potatoes and corn, from Skinner's and Ship & Shore.` },
        { t: `6:30 PM on`, w: `Quiet New Year's Day evening at camp.`, n: `Early night; Day 9 departs at 8:50 AM with Fort Gaines, or 6:45 AM for the no-fort early start.` }
      ],
      facts: [{
        h: `New Year's Day closures (verified Dec 3, 2026)`,
        source: `Operator and Town of Dauphin Island listings, read Dec 3, 2026.`,
        items: [
          `Fort Gaines: CLOSED Jan 1. Normally open 9 AM–5 PM daily; closed Thanksgiving, Christmas Eve, Christmas Day, and New Year's Day. 51 Bienville Blvd, (251) 861-6992 (phone from a map listing; the fort's own site shows none). Admission normally $10 adults / $5 children 5–12.`,
          `Fort Morgan: CLOSED Jan 1. Grounds 8 AM–5 PM, museum 9 AM–4 PM; closed Thanksgiving, Christmas, and January 1. Gulf Shores, (251) 540-5257. Admission normally $8 adults.`,
          `Mobile Bay Ferry: does NOT run Jan 1 (closed Thanksgiving, Christmas Day, and New Year's Day). Otherwise the winter schedule is every 90 min, Dauphin Island 8:00 AM–5:00 PM, Fort Morgan 8:45 AM–5:45 PM; a car under 22 ft is $15 each way plus $6 per person, good all day.`,
          `Alabama Aquarium (Estuarium): CLOSED Jan 1 (and New Year's Eve). Normally 9 AM–5 PM.`,
          `There is no other day for the forts: Day 7 arrives after dark Dec 31 (Fort Gaines closes at 5 PM) and Day 9 leaves at 8:50 AM with Fort Gaines (or 6:45 AM for the no-fort early start) on Jan 2. Driving around the bay to Fort Morgan on Jan 1 would be about 2 hours each way to a closed fort, so it is not planned.`,
          `What IS possible: see Fort Gaines from the outside. East End Beach runs right past the fort walls, and the Audubon Bird Sanctuary next door is open for walking. The fort interior waits for a future trip.`
        ]
      }],
      backups: [`pirates`, `greers`],
      backupNote: `Backups only: Pirate's Bar & Grill is the lunch backup; Greer's Old Bay Market in Theodore is the full-shop grocery fallback, off-island.`,
      meals: { b: `Camp (proposed: eggs, bacon, toast + coffee, or Aaron breakfast sandwich)`, l: `Out at Islanders Restaurant & Bar (call ahead for Jan 1 hours; Pirate's Bar & Grill backup)`, d: `Camp (proposed: grilled shrimp skewers + foil-packet potatoes and corn)` },
      foodNotes: [
        `PROPOSED — Breakfast, 7:30–8:30 AM at camp: eggs, bacon, toast, and coffee; or repeat the Aaron breakfast sandwich.`,
        `Lunch, 11:00 AM–12:30 PM: out at Islanders Restaurant & Bar, 1504 Bienville Blvd (family-owned, fresh Gulf seafood, shrimp and grits, catch of the day; dog-friendly front deck). Call ahead to confirm Jan 1 hours, (251) 861-2225. Backup: Pirate's Bar & Grill, 918 Bienville Blvd, (251) 861-2969.`,
        `PROPOSED — Dinner, 5:00–6:30 PM at camp: grilled shrimp skewers with foil-packet potatoes and corn. Groceries on the island, 12:30–1:00 PM: Skinner's Seafood (fresh shrimp and oysters, will steam to order) and JG Ship & Shore (basics, frozen foods, snacks). Full-shop fallback: Greer's Old Bay Market in Theodore, about 15 mi off-island. Jan 1 hours are not verified; call ahead.`
      ],
      confirm: [`d8islanders`, `d8pirates`, `d8groceries`, `d8bakery`, `d8forecast`, `d8beach`, `dauphinHours`]
    },
    {
      n: 9, date: `2027-01-02`, dow: `Sat`, title: `Dauphin Island to Evansville, IN — with Fort Gaines or without (early start)`, short: `Drive home to Evansville`, mealsPlanned: true,
      depart: `08:50`, arrive: `00:22`, planLabel: `With Fort Gaines`, sunset: `4:42 PM`, dark: `5:12 PM`, camp: `dauphin`, legs: [`d9f1`, `d9f2`, `d9f3`, `d9f4`, `d9f5`, `d9f6`], totalMi: 637.7, totalMin: 720, includeOrigin: true, fixedMpg: 11, weather: `evansville`, kind: `drive`,
      alert: `Either schedule arrives after dark. With Fort Gaines you leave the campground at 8:50 AM and reach Evansville about 12:22 AM (OSRM driving times run slower than real interstate pace, so a realistic arrival is about 11:00 PM–12:22 AM); the no-fort early start leaves at 6:45 AM and arrives about 8:22 PM. Choose with the toggle above.`,
      note: `Route: Dauphin Island, the AL-193 causeway, I-10 E, I-65 N (448 mi), Nashville (I-40 Downtown Loop), I-24 W, I-169 (Pennyrile Pkwy), I-69 N, US-41, Evansville. Start FULL: both tow vehicles are fueled during Day 8 prep (4:00–5:00 PM Fri Jan 1). Planned at a flat 11 mpg for both vehicles, like Day 7 (the Tacoma 10/12 mpg toggle does not apply): the Tacoma's 18.2-gal tank is 200.2 mi absolute and the Bronco's 20.8 gal is 228.8 mi, so the Tacoma limits the leg lengths. Longest single leg: Chevron to Cullman, 176.9 mi (16.1 gal, about 2.1 gal in reserve). The Pilot #441 top-off at Decatur is REQUIRED: Cullman to Oak Grove direct is 204.3 mi, over the Tacoma's 200.2-mi range; Pilot #441 splits it into {{mi:d9f4}} + {{mi:d9f5}} mi. The Pilot to Oak Grove leg uses about 16.0 gal at 11 mpg, leaving about 2.2 gal; at 10 mpg it leaves only about 0.6 gal, so the plan assumes 11 mpg. Dogs are out at every fuel stop. This schedule (with Fort Gaines): {{dayMi1:9}} miles, 12 hr 00 min driving, about 1 hr 40 min of fuel stops, plus the 90-minute fort tour, 7:00 AM to about 12:22 AM; the header counts from leaving the campground at 8:50 AM (15 hr 32 min). Fuel at 11 mpg and $3.60/gal: 58.0 gal and $208.70 per vehicle, $417.40 combined. Fort Morgan is not an option on this day: the ferry out and back would eat the morning and push arrival to about 1–2:30 AM.`,
      rows: [
        { t: `7:00–8:00 AM`, w: `Breakfast at camp (quick camp breakfast) and dog walk.`, n: `{{place:dauphin}}, {{addr:dauphin}}, {{path:campgrounds.dauphin.phone}}.` },
        { t: `8:00–8:50 AM`, w: `Break camp and hitch both trailers.`, n: `50 minutes. Checkout time is unverified; leaving the site about 8:50 AM covers a normal 11 AM checkout.` },
        { t: `8:50–9:00 AM`, w: `Drive to Fort Gaines and park the rigs.`, n: `{{mi:d9f1}} miles / {{dur:d9f1}}. Confirm the lot fits two tow vehicles with teardrop trailers.` },
        { t: `9:00–10:30 AM`, w: `Fort Gaines tour (90 min), {{addr:fortGaines}}, {{path:places.fortGaines.phone}}.`, n: `Open 9 AM–5 PM Sat Jan 2 (closed only Thanksgiving, Christmas Eve, Christmas Day, and New Year's Day). Admission $10 adults (13+), $5 children 5–12: $40 for 4 adults. Ramparts, tunnels, museum, cannons. Dogs wait in the tow vehicles.` },
        { t: `10:30–10:45 AM`, w: `Back to the vehicles; depart about 10:45 AM.`, n: `Keep the dogs watered before leaving.` },
        { t: `10:45 AM–1:48 PM`, w: `Fort Gaines → {{place:chevronGreenville}}.`, n: `{{mi:d9f2}} miles / {{dur:d9f2}}.` },
        { t: `1:48–2:08 PM`, w: `Fuel at {{place:chevronGreenville}}, {{addr:chevronGreenville}}, {{path:places.chevronGreenville.phone}} (20 min), dogs out.`, n: `Open 24 hours; regular gasoline and diesel. A regular gas station, not a truck stop: no truck parking or dog park. The lot fits a 36-ft motorhome and goes around the store.` },
        { t: `2:08–5:23 PM`, w: `Chevron → {{place:loves877}}.`, n: `{{mi:d9f3}} miles / {{dur:d9f3}}. Longest leg of the day; about 2.1 gal in reserve at 11 mpg.` },
        { t: `5:23–6:08 PM`, w: `Fuel and LUNCH at {{place:loves877}}, {{addr:loves877}}, {{path:places.loves877.phone}} (45 min).`, n: `Packed lunch from camp supplies, or McDonald's or Subway at the Love's. 82 truck spaces. Dogs out.` },
        { t: `6:08–6:42 PM`, w: `Cullman → {{place:pilot441}}.`, n: `{{mi:d9f4}} miles / {{dur:d9f4}}.` },
        { t: `6:42–6:57 PM`, w: `REQUIRED top-off at {{place:pilot441}}, {{addr:pilot441}}, {{path:places.pilot441.phone}} (15 min), dogs out.`, n: `Open 24 hours; 70 truck parking spaces, 8 diesel lanes, CAT Scale. Cullman to Oak Grove direct is 204.3 miles, more than the Tacoma's 200.2-mile range. Store enhancements were under way in Sep 2026, so call ahead (see Confirm before you go).         At 10 mpg the next leg leaves only about 0.6 gal in reserve; the plan assumes 11 mpg.` },
                { t: `6:57–10:11 PM`, w: `Pilot #441 → {{place:loves782}}.`, n: `{{mi:d9f5}} miles / {{dur:d9f5}}. Uses about 16.0 gal at 11 mpg, leaving about 2.2 gal.` },
        { t: `10:11–10:31 PM`, w: `Fuel at {{place:loves782}}, {{addr:loves782}}, {{path:places.loves782.phone}} (20 min), dogs out.`, n: `Store open 24 hours. This Oak Grove complex is the Clarksville-area stop; there is no major truck stop directly in Clarksville on I-24.` },
        { t: `10:31 PM–12:22 AM`, w: `Oak Grove → Home, Evansville, IN.`, n: `{{mi:d9f6}} miles / {{dur:d9f6}}. Arrive about 12:22 AM. Unload, plug in, reset.` }
      ],
      fortPlans: {
        nofort: {
          planLabel: `Without Fort Gaines (early start)`, depart: `06:45`, arrive: `20:22`, legs: [`d9n1`, `d9f3`, `d9f4`, `d9f5`, `d9f6`], totalMi: 637.1, totalMin: 717,
          confirm: [`d9unverified`, `d9phones`, `d9pilot441`, `d9checkoutEarly`, `d9forecast`],
          alert: `Either schedule arrives after dark. This early start leaves at 6:45 AM and reaches Evansville about 8:22 PM (OSRM driving times run slower than real interstate pace, so the real arrival may be a little earlier). Choose with the toggle above.`,
          note: `Same route and the same four fuel stops as the Fort Gaines schedule; only the morning changes. Depart 6:45 AM, home about 8:22 PM (13 hr 37 min). Route: Dauphin Island, the AL-193 causeway, I-10 E, I-65 N (448 mi), Nashville (I-40 Downtown Loop), I-24 W, I-169 (Pennyrile Pkwy), I-69 N, US-41, Evansville. Start FULL: both tow vehicles are fueled during Day 8 prep (4:00–5:00 PM Fri Jan 1). Flat 11 mpg for both vehicles; the Tacoma's 18.2-gal tank is 200.2 mi absolute and limits the leg lengths. Longest single leg: Chevron to Cullman, 176.9 mi (16.1 gal, about 2.1 gal in reserve). The Pilot #441 top-off at Decatur is REQUIRED (Cullman to Oak Grove direct is 204.3 mi, over the Tacoma's 200.2-mi range); the Pilot to Oak Grove leg uses about 16.0 gal at 11 mpg, leaving about 2.2 gal, and only about 0.6 gal at 10 mpg, so the plan assumes 11 mpg. Dogs are out at every fuel stop. This schedule (no fort): {{dayMi1:9}} miles, 11 hr 57 min driving, about 1 hr 40 min of fuel stops, 6:45 AM to about 8:22 PM. Fuel at 11 mpg and $3.60/gal: 57.9 gal and $208.51 per vehicle, $417.01 combined.`,
          rows: [
            { t: `6:00–6:45 AM`, w: `Breakfast at camp (quick camp breakfast), break camp, and hitch.`, n: `{{place:dauphin}}, {{addr:dauphin}}, {{path:campgrounds.dauphin.phone}}.` },
            { t: `6:45 AM`, w: `Depart Dauphin Island Campground.`, n: `No fort stop on this schedule.` },
            { t: `6:45–9:48 AM`, w: `Dauphin Island → {{place:chevronGreenville}}.`, n: `{{mi:d9n1}} miles / {{dur:d9n1}}.` },
            { t: `9:48–10:08 AM`, w: `Fuel at {{place:chevronGreenville}}, {{addr:chevronGreenville}}, {{path:places.chevronGreenville.phone}} (20 min), dogs out.`, n: `Open 24 hours; regular gasoline and diesel. A regular gas station, not a truck stop: no truck parking or dog park. The lot fits a 36-ft motorhome and goes around the store.` },
            { t: `10:08 AM–1:23 PM`, w: `Chevron → {{place:loves877}}.`, n: `{{mi:d9f3}} miles / {{dur:d9f3}}. Longest leg of the day; about 2.1 gal in reserve at 11 mpg.` },
            { t: `1:23–2:08 PM`, w: `Fuel and LUNCH at {{place:loves877}}, {{addr:loves877}}, {{path:places.loves877.phone}} (45 min).`, n: `Packed lunch from camp supplies, or McDonald's or Subway at the Love's. 82 truck spaces. Dogs out.` },
            { t: `2:08–2:42 PM`, w: `Cullman → {{place:pilot441}}.`, n: `{{mi:d9f4}} miles / {{dur:d9f4}}.` },
            { t: `2:42–2:57 PM`, w: `REQUIRED top-off at {{place:pilot441}}, {{addr:pilot441}}, {{path:places.pilot441.phone}} (15 min), dogs out.`, n: `Open 24 hours; 70 truck parking spaces, 8 diesel lanes, CAT Scale. Cullman to Oak Grove direct is 204.3 miles, more than the Tacoma's 200.2-mile range. Store enhancements were under way in Sep 2026, so call ahead (see Confirm before you go).             At 10 mpg the next leg leaves only about 0.6 gal in reserve; the plan assumes 11 mpg.` },
                        { t: `2:57–6:11 PM`, w: `Pilot #441 → {{place:loves782}}.`, n: `{{mi:d9f5}} miles / {{dur:d9f5}}. Uses about 16.0 gal at 11 mpg, leaving about 2.2 gal.` },
            { t: `6:11–6:31 PM`, w: `Fuel at {{place:loves782}}, {{addr:loves782}}, {{path:places.loves782.phone}} (20 min), dogs out.`, n: `Store open 24 hours. This Oak Grove complex is the Clarksville-area stop; there is no major truck stop directly in Clarksville on I-24.` },
            { t: `6:31–8:22 PM`, w: `Oak Grove → Home, Evansville, IN.`, n: `{{mi:d9f6}} miles / {{dur:d9f6}}. Arrive about 8:22 PM. Unload, plug in, reset.` }
          ]
        }
      },
      backups: [`lovesFalkville`, `buceesAthens`, `quikTripClarksville`, `lovesHopeHull`, `lovesClanton`, `pilotOakGrove`, `lovesHanson`],
      backupNote: `Backups only; not part of either schedule. Named fallback: Love's #381 Falkville (I-65 Exit 322); Cullman to Falkville is about 17.9 mi and Falkville to Oak Grove is about 186.3 mi, leaving only about 1.3 gal at 11 mpg, and it FAILS at 10 mpg (about 18.6 gal needed, over the 18.2-gal tank), so use it only if Pilot #441 is disrupted and the Tacoma is genuinely getting 11 mpg. Emergency backup: Buc-ee's Athens (I-65 Exit 347), which is NOT a truck stop (no truck parking, no overnight RV parking), so trailers in a crowded Jan 2 lot are the risk. Last-chance backup: QuikTrip #7149 Clarksville, TN (I-24 Exit 8), which only moves the long leg to the front (nearly 190 mi). Also Love's #718 Hope Hull (I-65 Exit 158), Love's #368 Clanton (Exit 208), Pilot #49 Oak Grove (I-24 Exit 89), and Love's #725 Hanson (I-69 Exit 120). There is no major truck stop directly in Clarksville on I-24; the Oak Grove complex (Exits 86/89) is the Clarksville-area stop.`,
      meals: { b: `Quick camp breakfast`, l: `On the road at the Cullman stop: packed lunch from camp supplies (or McDonald's/Subway at the Love's)`, d: `At home in Evansville` },
      confirm: [`d9unverified`, `d9phones`, `d9pilot441`, `d9fortLot`, `d9checkout`, `d9forecast`]
    }
  ],

  campgrounds: [
    {
      id: `territory`, name: `Territory Route 66 RV Park`, nights: `Dec 25–26 (1 night)`, dayRef: 1, short: `Hinton, OK`,
      status: `Confirmed`, sites: `Back-in Sites 9 and 10`, hookups: `Standard Back-In FHU RV Site (full hookup) per the receipt`,
      checkin: `2:00 PM`, checkout: `11:00 AM`, address: `14144 Old 66 Road, Hinton, OK 73047`, phone: `(405) 542-6566`, tel: `+14055426566`,
      web: `https://territoryroute66.com/`, place: `territory`,
      reservations: [
        { site: `Site 10`, party: `2 adults, 1 pet`, confirmation: `R00000004756`, camping: 35.00, fee: 2.00 },
        { site: `Site 9`, party: `2 adults, 3 pets`, confirmation: `R00000004756`, camping: 35.00, fee: 2.00 }
      ],
      receipt: { paidOn: `Sep 28, 2026`, invoice: `I00000014602`, link: `https://reservation.campspot.com/order-details/8dab260a-1e5a-4a85-a58e-de613921de75/false?_w=Y29uc3VtZXItODE3MjA5OTQ%3D` },
      images: [{ src: `img/maps/territory-route-66-map.jpg`, alt: `Territory Route 66 RV Park map with Sites 9 and 10 outlined`, cap: `Park map: Sites 9 and 10 are outlined.` }],
      sections: [
        { h: `Christmas Day late arrival`, p: [`The campground confirmed by email on Sep 28, 2026 that arriving late with both reserved sites is not a problem. If the office is closed, use the after-hours arrival pamphlet on the clipboard beside the office door and the posted site map; call (405) 542-6566 for help.`] },
        { h: `Route from I-40`, ol: [`Take I-40 Exit 101 for Hinton.`, `Travel north about 0.2 mile.`, `Follow the left fork toward Route 66.`, `Continue west on Route 66 about 1.7 miles. The park is on the right (north) side of the road.`], p: [`GPS caution: the campground warns GPS may not be accurate. Exit 101 is the recommended approach. If the entrance is unclear, call rather than attempting a turnaround on rural Route 66.`] },
        { h: `Finding Sites 9 and 10`, ul: [`These are back-in sites in the rear row, not the Route 66 pull-through sites.`, `Enter through the main entrance; during office hours stop for the arrival pamphlet and site map. Back-in guests can reach their sites from inside the park.`, `The special one-way entry procedure applies to pull-through Sites 14–18, not Sites 9 and 10.`] },
        { h: `Arrival and campground notes`, ul: [`Office/check-in windows per the confirmation: 8:00–9:00 AM and 2:00–6:00 PM; hours may vary on Christmas.`, `Bathrooms, showers, and laundry are inside the office building; follow the private access instructions in the confirmation.`, `Ice is $2.50 per bag at the office.`, `Keep dogs leashed outside the campers and pick up after them.`, `Gas fire pits are allowed (confirmed Sep 28, 2026). Burn bans may restrict wood or charcoal fires; ask staff. Fire pits must be on gravel and fully extinguished.`] },
        { h: `Cancellation policy in the confirmation`, ul: [`At least 48 hours before check-in: 90% refund.`, `24–48 hours before check-in: 50% refund.`, `Within 24 hours or after check-in: non-refundable.`], p: [`Verify the current policy with the campground before relying on it. Private booking links, access codes, and Wi-Fi credentials are intentionally not included here.`] }
      ],
      confirm: []
    },
    {
      id: `hackberry`, name: `Hackberry Campground, Palo Duro Canyon State Park`, nights: `Dec 26–28 (2 nights)`, dayRef: 2, short: `Palo Duro Canyon, TX`,
      status: `Confirmed`, sites: `Sites 015 and 017 (Campsite Electric)`, hookups: `Electric (per the receipts)`,
      checkin: `2:00 PM`, checkout: `12:00 PM`, address: `Palo Duro Canyon State Park, 11450 Park Road 5, Canyon, TX 79015`, phone: `(806) 488-2227`, tel: `+18064882227`,
      web: `https://tpwd.texas.gov/state-parks/palo-duro-canyon`, place: `hackberry`,
      reservations: [
        { site: `Site 017`, confirmation: `2-21762655`, camping: 52.00, entry: 32.00, link: `https://texasstateparks.reserveamerica.com/reservationDetail.do?reservationNumber=2-21762655&contractCode=TX&mode=current` },
        { site: `Site 015`, confirmation: `2-21762656`, camping: 52.00, entry: 32.00, link: `https://texasstateparks.reserveamerica.com/reservationDetail.do?reservationNumber=2-21762656&contractCode=TX&mode=current` }
      ],
      entryNote: `Each receipt's entry fee covers two adults for Dec 26 and Dec 27 at $8 per adult per day.`,
      sections: [
        { h: `Dark arrival (Day 2)`, p: [`The locked Day 2 plan reaches Hackberry about {{arrive:2}}, after the {{sunset:2}} sunset. Headquarters is listed as open 7:30 AM–5:30 PM, so this is a late arrival. The park replied Dec 4, 2026 that it sends a late-arrival email to all campers on the day of their reservation, with detailed check-in instructions and the front gate access code for arrivals after 10:00 PM. Watch for that email on Sat Dec 26. No gate code is needed for the planned arrival, since the gate stays open until 10 PM.`] },
        { h: `Gate and park hours`, ul: [`Entrance gate: open daily to 10:00 PM. TPWD lists 7:30 AM opening; the reservation site says 7:00 AM.`, `Headquarters: 7:30 AM–5:30 PM (secondary source citing TPWD).`] },
        { h: `Dogs`, ul: [`A secondary source citing TPWD says dogs must be on a 6-foot leash, never left alone in a vehicle or tied up, and are not allowed in buildings or cabins. Confirm trail-specific rules (Lighthouse Trail) with the park.`] },
        { h: `Fires and firewood`, ul: [`A wood and charcoal fire ban was in place into 2026, but the park posted "BURN BAN LIFTED" on Oct 3, 2026 (park Facebook). Campfires only in fire rings; bring your own firewood, since gathering in the park is not allowed. The park follows Randall County's ban, so re-check the park's alerts near the trip.`] },
        { h: `Before you go`, ul: [`Keep both confirmations available offline.`, `Confirm canyon-road conditions and site fit for both campers.`] }
      ],
      confirm: [`hackberryLate`, `firewood`, `lighthouse`]
    },
    {
      id: `merus`, name: `MERUS Adventure Park`, nights: `Dec 28 (1 night)`, dayRef: 4, short: `Claude, TX`,
      status: `Confirmed`, sites: `Site 311, East Rise Camp (Area 300)`, hookups: `None — boondocking at Site 311: no water, no electric, and no dump`,
      checkin: `Lodging check-in 3:00–5:30 PM (MERUS's published rule); reserved lodging guests may check in for park use from 8:30 AM`, checkout: `Leave first thing Dec 29 (plan 7:15 AM)`, address: `4510 County Road 9, Claude, TX 79019`, phone: `(806) 944-5393`, tel: `+18069445393`, email: `info@merusadventure.com`, web: `https://merusadventure.com/`, place: `merus311`,
      reservations: [
        { site: `Site 311, 1 night, 4 guests`, confirmation: `W2OVGA`, camping: 40.00, fee: 5.06, lookup: true },
        { site: `Daily 4x4 pass, 2 rigs (Dec 28)`, camping: 50.00, fee: 3.18 },
        { site: `Daily adult entry pass, 4 adults (Dec 28)`, camping: 60.00, fee: 4.28 }
      ],
      receipt: { paidOn: `Sep 28, 2026`, invoice: `assets`, link: `img/receipts/merus-invoice.pdf`, local: true },
      images: [
        { src: `img/merus/merus-site-311-location.jpg`, alt: `Site 311 location on the West Rim perspective view`, cap: `Campsite location: the red arrow marks Site 311.` },
        { src: `img/merus/merus-site-311-aerial.jpg`, alt: `Aerial view of Site 311`, cap: `Aerial: Site 311 beside East Rise Camp.` },
        { src: `img/merus/merus-site-311-view.jpg`, alt: `Canyon view from Site 311`, cap: `View from Site 311.` }
      ],
      extraLinks: [{ label: `Full MERUS map (PDF, 25 MB)`, url: `img/maps/merus-map.pdf` }, { label: `Park map image (14 MB)`, url: `img/merus/merus-park-map.png` }, { label: `Entrance coordinates in Google Maps`,       url: `https://www.google.com/maps/search/?api=1&query=34.95439%2C-101.46856` }],
      sections: [
        { h: `Important note from MERUS`, p: [`"Thanks for reaching out! Since you'll be leaving first thing in the morning on the 29th, we do not require passes. If you are planning on hiking or off-roading, you will have to have passes that day. There is no electricity at 311; generators are allowed but have to be off by 10 pm for quiet hours."`] },
              { h: `East Rise and Site 311`, ul: [`East Rise (Area 300) access requires a 4WD vehicle and a 4WD vehicle park pass. Area 300 has six camping areas.`, `Site 311 is a large site on the north side of East Rise with canyon views and easy access to MERUS 101. Rig capacity 5; no wind block; no shade.`, `Site 311 has no water, no electric, and no dump. Generators are allowed but must be off by 10:00 PM.`, `Site GPS: 34.930048974379446, -101.45786800902884. Park address: 4510 County Road 9, Claude, TX 79019, geocoded Dec 2, 2026 to 34.95439, -101.46856.`] },
              { ref: `merusDirections` },
              { h: `Passes`, ul: [`Aaron bought 4 Daily Entry Passes and 2 Daily 4x4 Passes for Dec 28, 2026, with Reservation W2OVGA (MERUS payment receipt, Sep 28, 2026).`, `MERUS email, Sep 28, 2026: "Since you'll be leaving first thing in the morning on the 29th, we do not require passes. If you are planning on hiking or off-roading, you will have to have passes that day." So Dec 29 needs no passes if leaving first thing with no hiking or off-roading.`] },
              { h: `Contact`, ul: [`Phone (806) 944-5393 and email info@merusadventure.com (MERUS's own emails to Aaron, Sep 28, 2026).`] },
              { h: `Power and quiet hours`, ul: [`No water, electric, or dump at Site 311. Generators allowed but off by 10:00 PM; quiet hours are 10:00 PM–6:00 AM.`, `Plan battery, solar, water, and heating accordingly.`] }
      ],
            confirm: [`merusDropoff`, `merusTrailers`, `merusSlope`]
    },
    {
      id: `bigpines`, name: `Big Pines Campground, Tyler State Park`, nights: `Dec 29–31 (2 nights)`, dayRef: 5, short: `Tyler, TX`,
      status: `Confirmed`, sites: `BP-306 (50 ft) and BP-308 (70 ft)`, hookups: `Both full hookup with 30/50 amp electrical`,
      checkin: `2:00 PM`, checkout: `12:00 PM`, address: `Tyler State Park, 789 Park Road 16, Tyler, TX 75706`, phone: `(903) 597-5338`, tel: `+19035975338`,
      web: `https://tpwd.texas.gov/state-parks/tyler`, place: `bigpines`, email: `TylerSP@tpwd.texas.gov`,
      reservations: [
        { site: `BP-306`, confirmation: `2-21762775`, camping: 56.00, entry: 24.00, link: `https://texasstateparks.reserveamerica.com/sendConfLettByEmail.do?contractCode=TX&reservationNumber=2-21762775` },
        { site: `BP-308`, confirmation: `2-21762776`, camping: 56.00, entry: 24.00, link: `https://texasstateparks.reserveamerica.com/sendConfLettByEmail.do?contractCode=TX&reservationNumber=2-21762776` }
      ],
      entryNote: `Each receipt's entry fee covers two adults for Dec 29 and Dec 30 at $6 per adult per day.`,
      images: [
        { src: `img/tyler/campground-map.jpg`, alt: `Tyler State Park campground overview map`, cap: `Campground overview map.` },
        { src: `img/tyler/big-pines-loop-map.jpg`, alt: `Big Pines Loop map`, cap: `Big Pines Loop map.` },
        { src: `img/tyler/site-bp-306-ground-01.jpg`, alt: `Ground-level photo of site BP-306`, cap: `Site BP-306 ground-level photo.` },
        { src: `img/tyler/site-bp-308-ground-01.jpg`, alt: `Ground-level photo of site BP-308`, cap: `Site BP-308 ground-level photo.` }
      ],
      extraLinks: [{ label: `Tyler State Park map (PDF)`, url: `img/maps/tyler-state-park-map.pdf` }, { label: `Tyler State Park on TPWD`, url: `https://tpwd.texas.gov/state-parks/tyler` }],
      sections: [
        { h: `Booking status`, p: [`Sites BP-306 and BP-308 are confirmed and paid in full ($160 combined, $0 balance) per the two reservation receipts, the master plan, and docs/trip-inputs.md. The retired V1 "Choose Tyler Campsites" page said availability and fit "must be confirmed"; that was leftover wording from before booking and is superseded by the receipts. Nothing was rebooked or changed.`] },
        { h: `Late arrival (confirmed Dec 3, 2026)`, ul: [`Gates do not close until 10:00 PM, so the ~6:03 PM Plan A or ~6:44 PM Plan B arrival enters with no problem. Gate code 7358 is needed only after 10:00 PM; both Oct 2 ReserveAmerica confirmation emails list the same code.`, `The late-arrivals list is at the brown bulletin board in front of the office, also the self-pay station. Fill out an envelope with the reservation information for a temporary vehicle permit, then register at Headquarters the next morning.`, `Source: Brianna Lebaron, Tyler State Park, email reply "Late arrival instructions," Dec 3, 2026 at 12:00 PM CST.`] },
        { h: `Hookups and site fit (confirmed Dec 3, 2026)`, ul: [`BP-306 is 50 ft long; BP-308 is 70 ft long. Both have 30/50 amp electrical and full hookups.`, `Both reservations are paid in full: $80 each, $160 total, $0 balance. Check-in is 2:00 PM and checkout is 12:00 PM.`] },
        { h: `Contact and office`, ul: [`Tyler State Park, 789 Park Road 16, Tyler, TX 75706 · (903) 597-5338 · TylerSP@tpwd.texas.gov.`, `Office hours Mon–Fri 8:00 AM–5:00 PM.`] },
        { h: `Nearby`, ul: [`Laundry: {{svc:washateria|Washateria}}, about {{dist:washateria}} miles away.`, `Tyler State Park said overnight campers with reservations do not need separate day passes (per route notes).`] }
      ],
      confirm: []
    },
    {
      id: `dauphin`, name: `Dauphin Island Campground`, nights: `Dec 31–Jan 2 (2 nights)`, dayRef: 7, short: `Dauphin Island, AL`,
      status: `Confirmed (site numbers to confirm)`, sites: `Site numbers to confirm`, hookups: `Hookups to confirm`,
      checkin: `To confirm`, checkout: `To confirm`, address: `109 Bienville Blvd, Dauphin Island, AL 36528`, phone: `(251) 861-2742`, tel: `+12518612742`,
      web: `https://www.townofdauphinisland.org/campground`, place: `dauphin`, email: `thecampground@townofdauphinisland.org`,
      reservations: [{ site: `Campground stay, 2 nights (2 adjacent sites)`, confirmation: `#41008`, total: 162.24, paidNote: `Charged Sep 26, 2026; paid in full per the campground's Oct 25, 2026 email` }],
      extraLinks: [{ label: `Campground guidelines`, url: `https://www.townofdauphinisland.org/campground-guidelines` }],
      sections: [
        { h: `What we have`, ul: [`Confirmation #41008. The campground's Oct 25, 2026 email (thecampground@townofdauphinisland.org, "Re: Confirmation of Reservation") says the two sites are "back to back but adjacent to each other" and "we have a 2 night deposit for both sites so you are paid in full": $162.24 is the full balance for Dec 31–Jan 2 (2 nights).`, `The email does not name the site numbers, and no hookup specification was found, so both stay to-confirm and are not invented. The Town's page says reservations are by phone only.`, `Published site counts for the campground conflict between sources, and no official site map was found, so no site counts are shown.`] },
        { h: `Arrival and contact`, ul: [`(251) 861-2742 is the official reservation and information number. Email: thecampground@townofdauphinisland.org (information only).`, `Regular gatehouse hours (Campground Facebook flyer, Sep 27, 2026, and the Town listing): Sun–Thu 7:00 AM–6:30 PM; Fri–Sat 7:00 AM–7:00 PM. Guests are advised to arrive at least 45 minutes before closing to register. Dec 31 is a Thursday, so the regular hours would be 7:00 AM–6:30 PM and registration by about 5:45 PM, but that holds only if no holiday change applies, which is unverified. Route A arrives about 5:10 PM (35-minute margin); Route B about 5:03 PM (42-minute margin).`, `The open questions are the check-in time, check-out time, whether the Dec 31 holiday hours differ from the regular Thursday hours above, and after-hours instructions if delayed. The Dec 3, 2026 email is unanswered; check again Mon Dec 7.`] },
        { h: `Verified campground rules`, ul: [`Pets are allowed, must be leashed, and owners must clean up after them.`, `Paid in full (confirmation #41008, per the campground's Oct 25, 2026 email). Quiet time is 10:00 PM-7:00 AM.`, `Maximum 6 persons and 2 cars per site. Source: Town of Dauphin Island campground and guidelines pages, verified Dec 3, 2026.`] },
        { h: `Basecamp`, ul: [`The Town lists access to a secluded beach, the Audubon Bird Sanctuary, and public boat launches; verify current access and pet restrictions.`, `Day 8 keeps the campers here. Both forts, the Mobile Bay Ferry, and the Alabama Aquarium are all closed on New Year's Day, so Day 8 is a beach-and-dogs day on the island (see the Day 8 page). Refuel on Day 8 before the Day 9 drive home.`] }
      ],
      confirm: [`dauphinSites`, `dauphinArrival`, `fortFerry`]
    }
  ],

  services: [
    {
      id: `washateria`, type: `Coin laundry`, name: `Washateria`, area: `Tyler, TX`, days: [5, 6], near: `bigpines`,
      address: `12580 Chapman Rd, Tyler, TX 75708`, phone: `(903) 630-4139`, tel: `+19036304139`, website: ``, websiteNote: `No website found.`,
      hours: `7:00 AM – 8:00 PM daily`, rating: `4.6 stars (32 reviews)`, ratingNote: `Per Aaron's screenshot, Dec 1, 2026. Other listings show 4.5 (31 reviews) and 4.6 (24 reviews), so the live Google figure could not be independently confirmed.`,
      services: `Self-service laundry, wash/dry/fold, blanket & comforter cleaning, commercial laundry, dry cleaning (from listings).`,
      ll: `32.429171,-95.198948`, placeId: `2539594616210338`, mapQ: `Washateria, 12580 Chapman Rd, Tyler, TX 75708`,
      distance: { fromPlace: `bigpines`, mi: 11, min: 20, note: `Approximate road distance from Big Pines, mapped by OSRM (Dec 1, 2026).` },
      notVerified: `Prices, machine counts, and payment methods were not verified. Holiday hours are not confirmed.`
    },
    {
      id: `planesudz`, type: `Coin laundry`, name: `Plane Sudz Laundromat`, area: `Gulf Shores, AL (across Mobile Bay from Dauphin Island)`, days: [7], near: `dauphin`,
      address: `15849 AL-180 (State Hwy 180 W, Unit C, Ft. Morgan Rd.), Gulf Shores, AL 36542`, phone: `(251) 224-1074`, tel: `+12512241074`, website: `https://laundromatgulfshores.com/`, email: `planesudz@gmail.com`,
      hours: `7:00 AM – 9:00 PM daily`, rating: `4.9 stars (15 reviews)`, ratingNote: `Per Aaron's screenshot and listings, Dec 1, 2026 (one directory showed 4.8 / 13 reviews in 2025).`,
      services: `Self-service / coin laundry, wash & fold, commercial laundry, pickup and delivery (from listings).`,
      ll: `30.252991,-87.753050`, plusCode: `763W+5Q Gulf Shores, Alabama`, placeId: `841592477504822`, mapQ: `Plane Sudz Laundromat, 15849 AL-180, Gulf Shores, AL 36542`,
      distance: { fromPlace: `dauphin`, ferryMi: 21, ferryMin: 60, aroundMi: 89, aroundMin: 130, note: `This is NOT next door to the campground. Via the Mobile Bay Ferry (Dauphin Island to Fort Morgan, about 40 minutes crossing) it is about {{path:services.planesudz.distance.ferryMi}} miles / {{durp:services.planesudz.distance.ferryMin}} of travel plus waiting for the next boat (winter boats every 90 minutes, Dauphin Island departures 8:00 AM–5:00 PM). Driving around Mobile Bay is about {{path:services.planesudz.distance.aroundMi}} miles / {{durp:services.planesudz.distance.aroundMin}} each way. Mapped by OSRM, Dec 1, 2026; ferry timetable per secondary sources.` },
      notVerified: `Prices, machine counts, and payment methods were not verified. The Mobile Bay Ferry does not run on New Year's Day (verified Dec 3, 2026), so this is not a Day 8 trip. Holiday hours are not confirmed. Washing at Tyler on Day 6 avoids the detour.`
    }
  ],

  groceryPlaces: ['unitedAmarillo', 'unitedCanyon'],

  // Food page at-a-glance table: [meal, what it is, where, status]. Statuses: Planned | Proposed | Pick on the day | Not planned.
  mealTable: [
    { n: 1, rows: [
      ['Breakfast', 'Windmill doughnuts', 'At Windmill, Evansville', 'Planned'],
      ['Lunch', 'Picnic lunch', `Love's #458 Strafford`, 'Planned'],
      ['Dinner', `McDonald's / Godfather's Pizza / Love's Fresh Kitchen`, `Love's #169 Stroud`, 'Planned']] },
    { n: 2, rows: [
      ['Breakfast', 'No breakfast, or simple camp breakfast', 'Camp', 'Planned'],
      ['Lunch', 'Picnic lunch', 'Elk City', 'Planned'],
      ['Late lunch / early dinner', 'Big Texan Steak Ranch', 'Amarillo', 'Planned'],
      ['Snacks at camp', 'From United Amarillo groceries', 'Hackberry camp', 'Planned']] },
    { n: 3, rows: [
      ['Breakfast', 'Aaron Breakfast Sandwiches (English muffin, 450 cal each)', 'Hackberry camp', 'Planned'],
      ['Lunch', 'Hot chili + grilled cheese', 'Hackberry camp', 'Planned'],
      ['Dinner', 'Skillet tacos', 'Hackberry camp', 'Planned']] },
    { n: 4, rows: [
      ['Breakfast', 'Coffee, oatmeal or cereal, fruit', 'Hackberry camp', 'Proposed'],
      ['Lunch', 'Packed turkey sandwiches, fruit, chips, water', 'On the trails (probable spot Mission Mars)', 'Planned'],
      ['Dinner', 'One-pot sausage pasta', 'MERUS Site 311 camp', 'Proposed']] },
    { n: 5, rows: [
      ['Breakfast', 'Oatmeal or cereal + coffee', 'MERUS camp', 'Proposed'],
      ['Lunch', 'Packed turkey sandwiches, fruit, chips, water', `Love's #269 Wichita Falls`, 'Proposed'],
      ['Dinner', 'One-pot beef stew + bread', 'Big Pines camp', 'Proposed']] },
    { n: 6, rows: [
      ['Breakfast', 'Eggs, bacon, toast + coffee, or Aaron breakfast sandwich', 'Big Pines camp', 'Proposed'],
      ['Lunch', 'Out in Kilgore (dropdown pick)', 'Kilgore', 'Pick on the day'],
      ['Dinner', 'Camp burgers + chips', 'Big Pines camp', 'Proposed']] },
    { n: 7, rows: [
      ['Breakfast', 'Quick camp breakfast', 'Big Pines camp', 'Planned'],
      ['Lunch', 'Packed lunch, eaten on the road', 'On the road', 'Planned'],
      ['Dinner', 'Camp', 'Dauphin Island Campground', 'Planned']] },
    { n: 8, rows: [
      ['Breakfast', 'Eggs, bacon, toast + coffee, or Aaron breakfast sandwich', 'Dauphin Island camp', 'Proposed'],
      ['Lunch', `Islanders Restaurant & Bar (Pirate's backup)`, `1504 Bienville Blvd, 11:00 AM–12:30 PM`, 'Planned'],
      ['Dinner', 'Grilled shrimp skewers + foil-packet potatoes and corn', 'Dauphin Island camp', 'Proposed']] },
    { n: 9, rows: [
      ['Breakfast', 'Quick breakfast at camp', 'Dauphin Island camp', 'Planned'],
      ['Lunch', 'On the road at the Cullman stop', 'Love\'s #877 Cullman', 'Planned'],
      ['Dinner', 'At home in Evansville', 'Home', 'Planned']] }
  ],
  helpfulNotes: [
    `Ice: Territory Route 66 RV Park office sells ice for $2.50 per bag; its bathrooms, showers, and laundry are inside the office building.`,
    `Propane: Ace Hardware, 900 23rd St, Canyon, TX 79015, (806) 655-7191, on Day 4 (propane refill or exchange, researched Nov 22, 2026; regular hours Mon–Sat 7:30 AM–8 PM, Sun 9 AM–5 PM). Holiday hours around Dec 28 are not verified: call ahead that week. Family B runs a propane heater. MERUS does not offer propane onsite.`,
    `Emergency: call 911. For campground help use the numbers on the Contacts page.`
  ],

  confirm: [
    { id: `d1xmas`, text: `Christmas Day food at Love's #169 Stroud (Dec 25 dinner, 4:52–5:37 PM). Fuel stops verified Dec 4, 2026: Love's #169 Stroud store is open 24 hours (loves.com), and Pilot #1225 Mascoutah is open 24 hours (pilotflyingj.com); the Love's pages for #341 Rolla, #458 Strafford and #727 Big Cabin were not opened individually, but the chain-wide 24-hour pattern supports them, so those three are not per-store verified. Food stays TO CONFIRM: McDonald's 2026 Christmas hours were not announced as of Dec 1 (franchise-dependent), Godfather's chain guidance says closed Christmas Day (franchise owner decides; not verified for this store), and no Christmas information was found for Love's Fresh Kitchen. Call Love's #169 Stroud, (918) 968-2208.` },
    { id: `clintonFee`, resolved: true, text: `Resolved Dec 4, 2026 (Oklahoma Historical Society, okhistory.org Plan Your Visit): adults $10; the $7 figure is the group rate (10+) and an outdated City of Clinton page. Seniors 62+ $8, students 6–18 $5, under 5 free, OHS members, veterans and active military free, family (up to 6) $30. Hours Mon–Sat 9 AM–5 PM; closed Dec 24–25, 2026, so Sat Dec 26 is open 9–5. 2229 W Gary Blvd, (580) 323-7866.` },
    { id: `elkCityDec26`, resolved: true, text: `Resolved Dec 4, 2026 (elkcity.com and TravelOK): National Route 66 Museum open Sat 9 AM–5 PM (Sundays 1–5 PM only Memorial Day–Labor Day); adults $5, children 6–16 and seniors $4, under 5 free. Closed Christmas Eve and Christmas, so Sat Dec 26 is open. 2717 W 3rd St, (580) 225-3542.` },
    { id: `d2hours`, resolved: true, text: `Resolved Dec 4, 2026, with a note. The Big Texan Steak Ranch, 7701 I-40, (806) 372-6000: daily 10:00 AM–10:30 PM, closing only Thanksgiving and Christmas Day, so Dec 26 should run regular hours (no Dec 26-specific schedule is published); the 3:44–4:44 PM stop fits either way. Cross of Our Lord Jesus Christ, Groom, (806) 248-9006: grounds open 24/7 per the ministry's listing (gift shop hours vary, winter about 9 AM–5:30 PM per a secondary source); the 1:46–2:06 PM stop is a grounds visit, so it works regardless. Address 112 I-40, also listed as 2880 Co Rd 2, same site. Hutch's #103 is listed open 24 hours.` },
    { id: `unitedHours`, resolved: true, text: `Resolved Dec 4, 2026 (operator's store page, local.unitedsupermarkets.com): United Supermarkets Amarillo is open 7:00 AM–11:00 PM daily; grocery phone (806) 373-2122. Dec 26 holiday hours are not published; regular Saturday hours are expected.` },
    { id: `unitedExpress`, resolved: true, text: `Resolved Dec 4, 2026 for the pumps: fuel is open 24/7 per Phillips 66's own station page. The convenience-store hours conflict (United's fuel page says 7 AM–10 PM; ShowMeLocal says 7 AM–11 PM). The 5:27–5:37 PM top-off fits every version.` },
    { id: `lucillesAddr`, resolved: true, text: `Resolved Dec 4, 2026, with a correction: the stop is the historic Provine Service Station, 3004 U.S. Route 66, Hydro, OK 73048, (405) 258-0008, coordinates 35.537091, -98.588212. It is a free exterior photo stop; the buildings are closed to the public and there are no services. NPS confirms it is half a mile west of the Hwy 58 / I-40 intersection, National Register listed 1997 (I-40 Exit 88, then 1.5 mi west on the north frontage road, old Route 66). Do not confuse it with Lucille's Roadhouse, 1301 N Airport Rd, Weatherford, OK, a different place.` },
    { id: `hackberryLate`, resolved: true, text: `Resolved Dec 4, 2026, 9:45 AM (Palo Duro Canyon State Park, PaloDuroCanyonSP@tpwd.texas.gov): "We send a late-arrival email to all campers on the day of their reservation. This email includes detailed check-in instructions, as well as the front gate access code for arrivals after 10:00 p.m." Watch for that email on Sat Dec 26. No gate code is needed for the planned 6:15-6:30 PM arrival, since the gate stays open until 10 PM; the code is only for arrivals after 10 PM. Park address: 11450 Park Road 5, Canyon, TX.` },
    { id: `firewood`, resolved: true, text: `Resolved Dec 4, 2026 (Palo Duro's official Facebook, Oct 3, 2026): "BURN BAN LIFTED – Resume Normal Fire Safety Guidelines." Campfires only in designated fire rings; do not gather firewood in the park, bring your own; no open fires in the hike-in/backpack area (containerized fuel stoves only); fireworks not allowed. The park follows Randall County's ban, which can be reimposed, so re-check the park's Facebook or alerts near the trip.` },
    { id: `d9unverified`, resolved: true, text: `Resolved Dec 4, 2026: the two earlier Athens, AL fuel stops at I-65 Exit 351 (a Flying J at 16387 Blackburn Rd and a TA at 16001 Lucas Ferry Rd) could not be verified. The Flying J does not resolve in geocoding or appear in Pilot's locator, and the TA appears only on a low-quality directory that gets other store numbers wrong. Both are removed from the plan. The required top-off is now Pilot Travel Center #441, 3240 Point Mallard Pkwy, Decatur, AL 35603 (I-65 Exit 334), verified on Pilot's own store page.` },
    { id: `d9phones`, resolved: true, text: `Verified Dec 4, 2026: Pilot #441 Decatur (256) 353-5252 (Pilot's own page); Greenville Chevron (334) 371-4302, open 24 hours, lot fits a 36-ft motorhome (three independent listings, an Aug 2026 reviewer, and the user; Manta's (334) 382-2627 is stale); Love's #877 Cullman (256) 615-6360 and Love's #782 Oak Grove (270) 640-6053 (loves.com); Pilot #49 Oak Grove (270) 439-1776 (Pilot's locator; the (833) 260-7867 number appeared in no source, and Pilot store #439 at 12900 Fort Campbell Blvd, (270) 439-0153, is a different Pilot). Love's Fresh Kitchen is not listed at Cullman; McDonald's and Subway are.` },
    { id: `d9flyingJ`, resolved: true, text: `Resolved Dec 4, 2026: the earlier Exit 351 Flying J does not exist per Pilot's locator, so there is no pin to confirm. It is replaced by Pilot #441 Decatur (34.538039, -86.910458 on Pilot's page).` },
    { id: `d9pilot441`, text: `Call Pilot #441 Decatur, (256) 353-5252, before the trip to confirm the fuel lanes and lot are navigable with trailers (store enhancements were under way in Sep 2026). This stop is required: the Tacoma cannot run Cullman to Oak Grove direct (204.3 mi against a 200.2-mi range).` },
    { id: `d9fortLot`, text: `Fort Gaines lot: does it fit two tow vehicles with teardrop trailers? Call (251) 861-6992 (the Town's page lists that number as the group-tour contact, not a main line). The Town's page gives no street address for the fort; 51 Bienville Blvd comes from map listings. Hours and admission (9 AM–5 PM Sat Jan 2, $10 adults 13+, $5 children 5–12) are from the Town's fort page.` },
    { id: `d9checkout`, text: `Dauphin Island Campground check-out time, with Fort Gaines (leaving the site about 8:50 AM covers a normal 11 AM check-out, but the time itself is unverified).` },
    { id: `d9checkoutEarly`, text: `Dauphin Island Campground check-out time, no-fort early start (leaving at 6:45 AM covers a normal 11 AM check-out, but the time itself is unverified).` },
    { id: `d9forecast`, text: `Jan 2 forecast for the drive and the dogs-in-vehicles fort plan (the 16-day forecast reaches Jan 2 around Dec 17; the weather page shows "forecast not yet available" until then).` },
    { id: `d49meals`, text: `Day 8 breakfast and dinner are proposed, not locked; lunch at Islanders is planned (Jan 1 hours to confirm). Day 9 meals are planned: breakfast at camp, lunch on the road at the Cullman stop, dinner at home. Day 5 and Day 6 breakfasts and dinners are proposed, not locked; the Day 6 lunch is chosen on the day; Day 7 is a packed lunch eaten on the road.` },
    { id: `lighthouse`, text: `Lighthouse Trail, Sun Dec 27: TPWD lists it 2.8 mi one way, about 2 hours, Moderate; dogs are allowed on a 6-ft leash; carry at least a quart of water per person per mile, plus extra for the dogs (verified Dec 4, 2026). TPWD's alert page shows the hunt closure ending 7:30 AM Dec 14 (backcountry Dec 18), so the trail should be open. Conditions on Dec 27 cannot be verified this far out: re-check the park's alerts and Facebook closer to Dec 27 (rain closures and prescribed burns, planned December through March, are possible).` },
    { id: `merusDropoff`, resolved: true, text: `Confirmed Dec 3, 2026 (MERUS reply, Reservation W2OVGA): with a Dec 28 reservation you may enter when the park opens at 8:00 AM; if you arrive before standard check-in you can stage both campers in the parking area, go off-roading, and set up at Site 311 later; if there is no prior booking you may set up camp early; leaving first thing Dec 29 needs no passes and nothing extra.` },
    { id: `merusTrailers`, resolved: true, text: `Resolved: MERUS confirmed in writing that both teardrops can use Site 311. Sep 27, 2026 email from MERUS (info@merusadventure.com) to Aaron (aaron@aaronloudermilk.com), "Re: Camper question": "Since you'll have two teardrops, site 311 is definitely a good choice; 210 is a bit easier to get to. As well as 113, They'll all be accessible for your campers as long as you take it slow." Earlier, a Sep 12, 2026 email from the same address said: "Yes, your 2023 T@G Boondock XL can make it through to spot 311 and the other rim sites... take it slow and drive carefully rather than fast." MERUS's Hours & Directions page still says "Towing trailers are not permitted at campsites or cabins"; that blanket rule does not apply to the confirmed sites (311, 210, 113), per the Sep 27 email.` },
    { id: `merusSlope`, resolved: true, text: `MERUS reply, Dec 4, 2026, 8:41 AM, to Aaron's question about 300-area sites. Site 311 "does have a bit of a slope. The 300 area sites generally have some variation in terrain as they are along the rim, but many are workable for teardrops." MERUS recommends "the Campoint sites 130-150; most of these sites will be relatively flat." And: "We do have some other availability on the 28th, so if you'd like to scope out the area when you arrive, we can definitely see about switching you to a flatter or more secluded rim site if one is open. Just check in with us at the office when you arrive." Site 311 remains the booked site; the Day 4 schedule is unchanged. Plan: scope the area on arrival.` },
    { id: `aceHours`, text: `Ace Hardware Canyon (806) 655-7191, propane: refill versus exchange is NOT verified (Ace corporate says check locally; the store lists "Propane" as a service). Call to confirm refill, exchange, or both. Hours are resolved: Mon–Sat 7:30 AM–8 PM, Sun 9 AM–5 PM (acehardware.com/store-details/14161, Dec 4, 2026); Mon Dec 28 is not a holiday (a third-party holiday list shows nothing special that day), so call to confirm if it is critical.` },
    { id: `unitedCanyonHours`, text: `United Express Canyon: trailer and truck access to the lot has no published statement, so it is not confirmed. Hours are resolved (Dec 4, 2026, local.unitedsupermarkets.com): grocery 7 AM–11 PM daily including Mondays, (806) 655-2300; fuel station 7 AM–11 PM with pumps available 24/7 and diesel. Propane is not listed here; the plan buys propane at Ace.` },
    { id: `d4meals`, resolved: true, text: `Dogs resolved with a check-in caveat (Dec 4, 2026): MERUS's FAQ (merusadventure.com/faq, reviewed Aug 14, 2026) says dogs are allowed, leashed and under full control, never unattended in a cabin; the Park Rules page says the same, and no published rule prohibits dogs on trails or in trail vehicles. No MERUS page says "dogs allowed on the trails" in those words, so confirm at check-in for trail vehicles. Day 4 breakfast (simple camp breakfast) and dinner (one-pot sausage pasta) stay proposed, not locked.` },
    { id: `d5southfork`, text: `Southfork Ranch event calendar: check before Dec 29, because private events sometimes close the ranch to tours or limit slots. Access is resolved (southforkranch.com/tours, Dec 4, 2026): open daily 10 AM–5 PM, Tue Dec 29 included; office (972) 442-7800; the 30-minute photo stop fits within hours. Admission $30 adults, $25 seniors 60+ and children 6–12 (2026). The address appears as both 3700 Hogge Dr and 3700 Hogge Road (the same road).` },
    { id: `d5raceway`, resolved: true, text: `Resolved Dec 4, 2026: it is a Raceway owned by RaceTrac. TCEQ's registry lists "RACEWAY 7022 – DECATUR, 1306 E BUSINESS 380, DECATUR, TX 76234" (operator RaceTrac Inc.); the locator's "RaceTrac #7022 at 1306 Woodruff Way" is the same store (Woodruff Way is the side street). Open 24 hours per the Sep 16, 2026 opening announcement and the on-site ATM listing; ribbon cutting Sep 23, 2026; gas, diesel, truck parking. The site's pin is unchanged (33.240512, -97.572208); the TCEQ/locator coordinates, about 33.24065, -97.57268, are within a block of it.` },
    { id: `d5taExpress`, resolved: true, text: `Resolved Dec 4, 2026: 3400 S US Highway 287, Decatur, TX 76234 on the TA Petro locator (ta-petro.com/location/tx/ta-express-decatur/), phone (940) 245-8146, opened Feb 2026 (showers, fuel, CAT Scale, DEF, laundry, parking, food). It is a backup stop only. The 10:30 AM–10 PM figure in listings appears to be store or restaurant hours; fuel hours were not separately verified (TA Express fuel is typically 24/7, but this site was not confirmed).` },
    { id: `d6lunch`, text: `Country Tavern (903) 984-9954, Dec 30 holiday hours: no holiday announcement was found, so call before relying on it. Regular hours are resolved (Dec 4, 2026, about ten listings including countrytavern.shop): Mon–Thu 11 AM–9 PM, Fri–Sat 11 AM–10 PM, Sun closed, so a normal Wednesday is 11 AM–9 PM. Road construction nearby; access is via the Exxon driveway. Circle Cafe and McKay's Ranch House close at 2:00 PM. Cell service drops out on FM 2767, so call before leaving signal.` },
    { id: `laundryHours`, text: `Washateria holiday hours, prices, machine counts and payment methods: nothing is published, so call (903) 630-4139. Regular hours are resolved (Dec 4, 2026, LaundryRank and LaundryArchive): 7 AM–8 PM daily; phone confirmed.` },
    { id: `dauphinHours`, text: `Dauphin Island Campground, (251) 861-2742: whether the Jan 1 (Friday) hours differ from the regular Fri-Sat gatehouse hours of 7:00 AM-7:00 PM (Campground Facebook flyer, Sep 27, 2026; Town listing). Register at least 45 minutes before closing. The Dec 3 email is unanswered; check again Mon Dec 7.` },
    { id: `d8islanders`, text: `Islanders Restaurant & Bar (251) 861-2225, Jan 1 hours: call ahead. The phone is consistent across TripAdvisor, MapQuest and others (the restaurant's own site is a "Coming Soon" page). Regular hours conflict between sources (one says Mon closed, Tue–Sun 11 AM–9 PM; most say daily 11 AM–9 PM), so Jan 1 (a Friday) is not verified.` },
    { id: `d8pirates`, text: `Pirate's Bar & Grill Jan 1 hours.` },
    { id: `d8groceries`, text: `Skinner's Seafood Jan 1 hours, and JG Ship & Shore (251) 861-2262 Jan 1 hours: call ahead. The JG phone is confirmed on the YellowPages listing and corroborated by four other directories (its own site will not load). Regular hours conflict (6 AM–10 PM daily vs 5 AM–11 PM), so none is stated.` },
    { id: `d8bakery`, text: `Lighthouse Bakery is CLOSED Dec 24–Jan 4 (reopens Jan 5) — no bakery stop.` },
    { id: `d8forecast`, text: `Jan 1 forecast for the beach plan (check closer to the date; the 16-day forecast reaches Jan 1 around Dec 16).` },
    { id: `d8beach`, resolved: true, text: `Resolved Dec 4, 2026 from the Town of Dauphin Island's Middle Beach page: 1551 Bienville Blvd, open 8 AM–5 PM.` },
    { id: `allsupsPhone`, resolved: true, text: `Resolved Dec 4, 2026: Allsup's #2399, 225 W 1st St, Claude, TX keeps (806) 226-5038 (BBB, MapQuest and Manta agree, but none is the operator). The allsups.com locator (crawled Nov 20, 2026) lists the store but shows no phone for it; (806) 607-5176 appears only in one Meta AI place record. A live check of the locator's store detail or a call would settle it fully.` },
    { id: `dauphinArrival`, text: `Dauphin Island Campground, (251) 861-2742: the check-in time, and whether the Dec 31 (Thursday) holiday hours differ from the regular Sun-Thu gatehouse hours of 7:00 AM-6:30 PM (Campground Facebook flyer, Sep 27, 2026; Town listing; register at least 45 minutes before closing). Also ask for after-hours instructions in case of delay. The Dec 3, 2026 email is unanswered; check again Mon Dec 7.` },
    { id: `dauphinSites`, text: `Dauphin Island Campground site NUMBERS and hookups, and the access route for both under-14-ft campers. Resolved by the campground's Oct 25, 2026 email (Confirmation #41008): the two sites are back to back but adjacent, and the 2-night deposit for both sites means $162.24 is paid in full. Site counts conflict between sources, so none is shown.` },
    { id: `fortFerry`, resolved: true, text: `Verified Dec 3, 2026: Fort Gaines CLOSED Jan 1; Fort Morgan CLOSED Jan 1; Mobile Bay Ferry does NOT run Jan 1; Alabama Aquarium CLOSED Jan 1 (and Dec 31).` }
  ],

  dogs: {
    intro: `Aaron + Lisa: 1 large dog. Eric + Victoria: 2 German Shepherds.`,
    items: [
      `Day 2: Lucille's has no dog stop. Clinton and Elk City museums: dogs stay in the cars. Hutch's fuel stop and the Cross of Our Lord: dogs out. Cadillac Ranch: dogs in the cars (leashed dogs are welcome there). Keep a temperature check on every car stop.`,
      `Palo Duro (Days 2–4): 6-foot leash; never left alone in a vehicle or tied up; not allowed in buildings (secondary source citing TPWD). Confirm Lighthouse Trail dog rules.`,
      `Territory RV Park: keep dogs leashed outside the campers and pick up after them.`,
      `Day 6: dogs wait in the tow vehicles at the Oil Museum (do a dog check at about 11:00 AM with same-day re-entry) and at Kilgore lunch spots other than Edgar's, about 45 min in cool weather. Late-December Kilgore highs are normally in the 50s; check the Dec 30 forecast.`,
      `Dauphin Island (Day 8): island-wide leash law, always. Dogs are allowed on leash at East End Beach, the Public Beach (Middle Beach), and the Audubon Bird Sanctuary, but NOT at West End Beach (bird nesting habitat). Dogs are not allowed inside Fort Morgan's museum or fort interior (moot on Jan 1, closed). Fort Gaines' dog policy for the grounds is not stated; the beach walk is the dog plan, not the fort.`,
      `Carry water for every dog on every drive day; walk dogs at each fuel stop.`
    ]
  },

  checklists: [
    { id: `break-camp`, name: `Break Camp Checklist`, docId: `1cdOw3bBvXijx8-fRtJvkU7vRWK_5pKgsv3T1AsoFdfQ`, edit: `https://docs.google.com/document/d/1cdOw3bBvXijx8-fRtJvkU7vRWK_5pKgsv3T1AsoFdfQ/edit` },
    { id: `leaving-home`, name: `Leaving Home Checklist`, docId: `1nFwyXPN-uJ1ZPcpvgWkvEatHyUbeSgCFAKr3aVDeiuk`, edit: `https://docs.google.com/document/d/1nFwyXPN-uJ1ZPcpvgWkvEatHyUbeSgCFAKr3aVDeiuk/edit` }
  ],

  trailsIntro: `Planned outing: Dec 28, 12:00–4:00 PM · MERUS Site 311 (both campers parked at the main gates until 4:00 PM). Pick from the list: nothing is locked and 0 routes are selected. Daylight only, with lunch on the trails (probable lunch spot: Mission Mars, about 1:30 PM). Vehicles: a stock 2025 Toyota Tacoma TRD Off-Road and a 2023 Ford Bronco Outer Banks with the Sasquatch package. Use only routes approved by MERUS. East Rise (Area 300) access requires a 4WD vehicle and a 4WD vehicle park pass; confirm current route access, vehicle limits, and conditions with the park. MERUS guide estimates exclude transitions and conditions can change difficulty. MERUS ratings: Green Circle = Beginner (stock 4x4 fine); Blue Square = Intermediate (slightly lifted, 32"+ tires recommended); Black Diamond = Advanced (2"+ lift and 35"+ tires); Double Black Diamond = 3"+ lift, 37"+ tires, lockers; Purple Hexagon = Expert (40"+ tires, lockers required).`,
  trailsSource: `Sources: onX Offroad MERUS trail listings and Cali Raised LED, "Discovering Merus Adventure Park" (Jan 6, 2025), checked Dec 2, 2026; the rest from the MERUS trail guide as recorded earlier on this site.`,
  merusInfo: {
    source: { label: `MERUS Adventure Park, Hours & Directions`, url: `https://merusadventure.com/hours-directions/`, note: `checked Dec 2, 2026; the page says its hours were checked Aug 14, 2026, all times Central` },
    warning: [
      `Do not follow GPS onto nearby county roads.`,
      `GPS may incorrectly suggest County Roads 10, 11, or 12. Stay on paved FM 1258 until County Road 9.`,
      `1. Stay on FM 1258 until County Road 9 — At the sharp curve, turn south onto County Road 9.`,
      `2. Pass Figure 3 Ranch — Continue past Figure 3 Ranch and the "Cowboy Morning" sign.`,
      `3. Continue to the end of the road — Stay on County Road 9 for approximately one mile to the end of the road.`,
      `4. Look for the MERUS entrance — A hay shed and double-swinging metal gates mark the park entrance.`
    ],
    arrival: [
      `Reserved lodging guests may check in for park use beginning at 8:30 AM.`,
      `Lodging check-in is 3:00–5:30 PM; accommodations may not be ready before 3:00 PM.`,
      `Free truck-and-trailer parking is available at the main gates.`,
      `Towing trailers are not permitted at campsites or cabins; RVs may proceed to assigned RV sites.`
    ],
    note: `Annotation (not MERUS text): the towing line above is a blanket rule and does not apply to the confirmed rim sites (311, 210 and 113). MERUS's Sep 27, 2026 email to Aaron (aaron@aaronloudermilk.com), "Re: Camper question", says "They'll all be accessible for your campers as long as you take it slow."`
  },
  trails: [
    { id: `merus-101`, name: `MERUS 101`, pick: `suggested`, onx: `onX says 4.4 mi, Easy (rating 3).`, why: `Scenic 4x4 trail running the length of the park: the essential MERUS route, best fit for a first afternoon.`, color: `Green`, level: `beginner`, rating: 3, mi: 4.5, min: 40, desc: `Runs most of the park's length, beginning with the Drop-In into the canyon and crossing Salt Fork Creek several times. Expect short ledges, steep short climbs and drops, and tight rocky steps.`, consider: `The Drop-In is a 21-degree rock, sand, and gravel descent. Rain can make the route slick and crossings wet or muddy.`, access: `Connects to Deep Creek, Northbound, Salt Fork Sections 1 and 2, Middle Earth, Huckleberry, Sagissor Blue and Black, 101 Loop Back, Carnage, and Back 40.`, imgs: [`merus-101-1`, `merus-101-2`, `merus-101-3`, `merus-101-4`] },
    { id: `landrys-landing`, name: `Landry's Landing`, pick: `suggested`, onx: `onX says 0.9 mi, Easy.`, why: `Newest access trail into the canyon, designed to be the easiest access in, with a landing and vista at the top.`, color: `Green`, level: `beginner`, rating: 3, mi: 1, min: 15, desc: `Canyon-access descent from Camp Point toward MERUS 101 and the Drop In ridge, ending at an old cattle gate. The route sheet described it as one-way into the canyon while under construction.`, consider: `Drops up to 17 degrees and sharp turns, with soft trail edges and brush near the creek bed. Stay centered on the route.`, access: `Area 170 campsite on the south side of Camp Point Trail. No side trips listed; a canyon overlook follows the first descent.`, imgs: [`landrys-landing`, `landrys-landing-2`, `landrys-landing-3`, `landrys-landing-4`] },
    { id: `northbound`, name: `Northbound`, color: `Green`, level: `beginner`, rating: 3, mi: 1.5, min: 30, desc: `Scenic route through creek beds beside the canyon walls toward the back of the canyon, with native wildflowers, grasses, yucca, prickly pear, mesquite, cottonwood, western soapberry, and hackberry.`, consider: `Generally easy but requires 4-low; includes creek crossings, a few rocky climbs, and descents. Crossings are usually dry unless it is actively raining.`, access: `MERUS 101 near an open old gate; also accessible from Salt Fork Section 1, Tin Tin, and Kate the Great. Ends at shaded Meadows Campground.`, imgs: [`northbound-1`, `northbound-2`, `northbound-3`, `northbound-4`] },
    { id: `roundabout`, name: `Roundabout`, color: `Green`, level: `beginner`, rating: 3, mi: 0.5, min: 10, desc: `Scenic, tree-lined connector between Northbound and Tin Tin, with a creek crossing and panoramic canyon views. A beginner route suitable for a novice in a stock vehicle.`, consider: `A few descents and the creek crossing may challenge long-wheelbase vehicles with poor departure angles. The Tin Tin entrance/exit has soft sand that can be difficult to climb when dry.`, access: `From Tin Tin or Northbound. A good short-break route.`, imgs: [`roundabout-1`, `roundabout-2`, `roundabout-3`, `roundabout-4`] },
    { id: `spicy`, name: `Spicy`, color: `Green`, level: `beginner`, rating: 3, mi: 1, min: 30, desc: `Starts on MERUS 101 and climbs toward the Boulders hike trailhead, then follows arroyos along the park's eastern boundary with quick, tight turns. North-to-south travel is recommended because afternoon sun can be blinding.`, consider: `Still rated Green, but the tight turns demand attention and give beginners practice before harder Blue trails.`, access: `Starts and finishes on MERUS 101; the Boulders hike is an optional stop with views from the top.`, imgs: [`spicy-1`, `spicy-2`, `spicy-3`, `spicy-4`] },
    { id: `sidewinder`, name: `Sidewinder`, color: `Blue`, level: `intermediate`, rating: 5, mi: 1.54, min: 35, desc: `Runs along the canyon rim. From Park Road West it winds through mesquite brush with a mogul, tight turns, dips, and built-up hills; near MERUS 101 it descends steeply before a sharp turn into an incline with a two-foot wall.`, consider: `Tight turns and moguls challenge suspension. Longer-wheelbase vehicles may need three-point turns; assess the final descent and rock wall for your vehicle and experience. May also be run in reverse.`, access: `Left off Park Road West just past the V-notch, or begin from MERUS 101 in reverse.`, imgs: [`sidewinder`, `sidewinder-1`, `sidewinder-2`, `sidewinder-3`] },
    { id: `deep-creek`, name: `Deep Creek`, color: `Blue`, level: `intermediate`, rating: 4, mi: 1, min: 20, desc: `Narrow, rocky trail through a canyon riverbed with red sandstone and white Satin Spar Gypsum veins. Fragile cryptobiotic living soil covers the ground and rocks.`, consider: `Frequent small-to-medium rocks and narrow passages. Careful line choice and tire placement help avoid high-centering.`, access: `Enter from MERUS 101 and exit onto Salt Fork Section 2.`, imgs: [`deep-creek-1`, `deep-creek-2`, `deep-creek-3`, `deep-creek-4`] },
    { id: `the-chute`, name: `The Chute`, color: `Blue`, level: `intermediate`, rating: 4, mi: 1, min: 15, desc: `One-way descent into the north end of the canyon through two rock walls, followed by sharp turns to the canyon floor and a creek-bed run to Tin Tin.`, consider: `Starts with an immediate 22-degree descent. Soft dirt and soft edges; stay centered. Steep descents but no significant obstacles.`, access: `East side of Festival Hilltop camping area near the park entrance. Connects with Tin Tin near Kate the Great.`, imgs: [`the-chute-1`, `the-chute-2`, `the-chute-3`, `the-chute-4`] },
    { id: `salt-fork-2`, name: `Salt Fork Section 2`, color: `Blue`, level: `intermediate`, rating: 5, mi: 0.38, min: 15, desc: `Short creek-bed route along the historic Salt Fork, with medium rocks, multiple lines, and a dry waterfall feature.`, consider: `Line choices range from easy to difficult. Rocks, sand, and red clay make tire placement important; the creek bed can be dangerous in rain.`, access: `MERUS 101, Deep Creek, Lonesome Dove, and Salt Fork Sections 1 and 3.`, imgs: [`salt-fork-section-2-1`, `salt-fork-section-2-2`, `salt-fork-section-2-3`,     `salt-fork-section-2-4`] },
        { id: `mission-mars`, name: `Mission Mars`, pick: `suggested`, level: `easy`, mi: null, min: null, why: `Mars-like red-rock landscape with scenic views and photos. Probable lunch spot, about 1:30 PM (Aaron, Dec 2, 2026).`, desc: `Mars-like red-rock landscape, scenic views and photos. Easy. Suggested route, added from the Dec 2, 2026 research (it was not on this page before).`, consider: `Probable lunch spot, about 1:30 PM (Aaron, Dec 2, 2026). Distance and time were not given.`, access: `Not in our earlier trail-guide notes; confirm access, vehicle limits, and conditions with the park.`, imgs: [] },
        { id: `park-road-west`, name: `Park Road West`, pick: `suggested`, level: `easy`, mi: 2.4, min: null, why: `Easy rim road (2.4 mi) with rim views and access to the East Rise / Area 300 campsites.`, desc: `Easy rim road giving rim views and access to East Rise / Area 300 campsites. Suggested rim option, added from the Dec 2, 2026 research.`, consider: `Time was not given.`, access: `Rim road; also the start of Sidewinder (left off Park Road West just past the V-notch).`, imgs: [] },
        { id: `park-road-north`, name: `Park Road North`, pick: `suggested`, level: `easy`, mi: 1.2, min: null, why: `Easy rim road (1.2 mi) with rim views and access to the East Rise / Area 300 campsites.`, desc: `Easy rim road giving rim views and access to East Rise / Area 300 campsites. Suggested rim option, added from the Dec 2, 2026 research.`, consider: `Time was not given.`, access: `Rim road.`, imgs: [] },
        { id: `east-rise-point`, name: `East Rise Point Trail`, pick: `suggested`, level: `easy`, mi: 0.6, min: null, why: `Easy (0.6 mi); overlooks the drop-in.`, desc: `Short Easy trail that overlooks the drop-in. Suggested rim option, added from the Dec 2, 2026 research.`, consider: `Time was not given.`, access: `Near the East Rise / Area 300 campsites.`, imgs: [] },
        { id: `the-drop-in`, name: `The Drop-In`, pick: `avoid`, color: `Black Diamond`, level: `advanced`, mi: null, min: null, why: `Black Diamond (Advanced). Steep descents, large drop-offs, and a 35-degree off-camber slope. Not for a first afternoon and not with a stock Tacoma.`, desc: `Black Diamond (Advanced). Steep descents, large drop-offs, 35-degree off-camber slope.`, consider: `Not for a first afternoon, and not with a stock Tacoma.`, access: `Avoid for this outing.`, imgs: [] },
        { id: `kate-the-great`, name: `Kate The Great`, pick: `avoid`, color: `Black Diamond`, level: `advanced`, mi: null, min: null, why: `Black Diamond (Advanced). Steep inclines, jagged rocks, and tight turns.`, desc: `Black Diamond (Advanced). Steep inclines, jagged rocks, tight turns.`,         consider: `Marked AVOID in the Dec 2, 2026 research.`, access: `Avoid for this outing.`, imgs: [] }
  ],

  // Weather-page pickers: the four overnight stops, and which one each campground (day.camp) maps to.
  weatherPicker: [`hinton`, `palo_duro`, `tyler`, `dauphin_island`],
  weatherByCamp: { territory: `hinton`, hackberry: `palo_duro`, merus: `palo_duro`, bigpines: `tyler`, dauphin: `dauphin_island` },

  weatherLocations: {
    hinton: { label: `Hinton, Oklahoma`, lat: 35.5369521, lon: -98.3827146 },
    palo_duro: { label: `Palo Duro Canyon, Texas`, lat: 34.9670, lon: -101.6713 },
    merus: { label: `MERUS Site 311, Claude, Texas`, lat: 34.930048974379446, lon: -101.45786800902884 },
    tyler: { label: `Tyler State Park, Texas`, lat: 32.479733, lon: -95.3005328 },
    dauphin_island: { label: `Dauphin Island, Alabama`, lat: 30.2550, lon: -88.1100 },
    evansville: { label: `Evansville, Indiana`, lat: 38.0406412, lon: -87.5406968 }
  }
};
