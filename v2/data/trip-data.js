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
    fuelPrice: 3.60,
    tankTacoma: 18.2,
    tankBronco: 20.8,
    southfork: { mi: 17, min: 34 },
    method: `Method: Day 1 miles and times are Google Maps directions for each leg between the named stops (checked Dec 1, 2026, "usual traffic"), cross-checked against two open routers (OSRM and Valhalla), which agree within 2 miles on every leg. Day 2 was re-mapped for the locked plan: each leg is the average of OSRM and Valhalla (OpenStreetMap-based, Dec 1, 2026). Days 4, 5, 7 and 9 use the Google Maps estimates recorded in V1 (checked Sep 29, 2026). Miles are rounded to the nearest mile and times to the nearest minute (Day 2: 5 minutes), with no towing allowance. Fuel = miles ÷ mpg × price per gallon at ${'$'}3.60/gal and 11 mpg per vehicle. Tacoma tank 18.2 gal (2025 TRD Off-Road spec), Bronco 20.8 gal. Every time is Central Standard Time; all stops on the loop, including Evansville, are in the Central zone. "Travel with stops" is departure-to-arrival on the schedule. Re-check any leg with its Google Maps link.`,
    sources: `Sources: the repository's trip files (docs/route-option-1.md, docs/trip-inputs.md, the V1 pages and receipts) and the locked Day 2 plan of Dec 1, 2026. Verification sources are cited beside each fact.`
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
    windmill: { name: `Windmill Marathon & Bakery`, addr: `6801 US-41, Evansville, IN 47711` },
    pilot: { name: `Pilot Travel Center #1225`, addr: `9810 Perrin Rd, Mascoutah, IL 62258 (I-64 Exit 23)`, phone: `(618) 566-2021`, tel: `+16185662021`, hours: `Open 24 hours`, gas: `Gasoline and diesel`, parking: `Truck parking; RV lanes not listed` },
    oasis: { name: `Oasis Travel Plaza`, addr: `27050 MO-133, Richland, MO 65556 (I-44 corridor, near Gascozark)`, phone: `(573) 765-4880`, tel: `+15737654880`, hours: `Listed open 24 hours (Apple Maps; no operator page found)`, gas: `Sinclair gasoline (MapQuest)`, parking: `Independent stop; truck/RV parking not verified`, rvConfirm: true },
    bigcabin: { name: `Love's Travel Stop #727`, addr: `437071 E 310 Rd, Big Cabin, OK 74332 (I-44 Exit 283)`, phone: `(918) 783-5300`, tel: `+19187835300`, ll: `36.568104,-95.218264`, pid: `ChIJOawQh0PTt4cRhOCUgqO8nys`, hours: `Store open 24 hours`, gas: `Unleaded, midgrade, premium`, parking: `82 truck spaces plus 5 back-in RV spaces` },
    okc: { name: `Love's Travel Stop #205`, addr: `12225 N I-35, Oklahoma City, OK 73131 (I-35 Exit 137)`, phone: `(405) 478-5766`, tel: `+14054785766`, ll: `35.594066,-97.436685`, pid: `ChIJzeFe1wAisocRtbiE-FyEZ0o`, hours: `Store open 24 hours`, gas: `Unleaded, midgrade, premium`, parking: `Only 18 truck spaces; no RV-friendly parking listed`, rvConfirm: true },
    territory: { name: `Territory Route 66 RV Park`, addr: `14144 Old 66 Rd, Hinton, OK 73047` },
    cherokee: { name: `Cherokee Restaurant`, addr: `201 S Walbaum Rd, Calumet, OK 73014`, phone: `(405) 884-2508`, tel: `+14058842508`, hours: `Posted 6 AM–10 PM (Fri–Sat 11 PM); Christmas Day not confirmed` },
    cherokeeFuel: { name: `Cherokee Travel Plaza`, addr: `505 S Walbaum Rd, Calumet, OK 73014`, phone: `(405) 884-5585`, tel: `+14058845585`, hours: `Open 24 hours`, gas: `Phillips 66 gasoline (Google); next to the restaurant`, parking: `Dinner stop is without the campers` },
    strafford: { name: `Love's Travel Stop #458`, addr: `400 N State Highway 125, Strafford, MO 65757 (I-44 Exit 88)`, phone: `(417) 736-9043`, tel: `+14177369043`, ll: `37.27699,-93.11256`, pid: `ChIJv3D9xxKAxYcRM-mc9ygOcRY`, hours: `Store open 24 hours`, gas: `Unleaded, midgrade, premium`, parking: `90 truck spaces, RV dump, dog park` },
    taStrafford: { name: `TA Travel Center #0137`, addr: `225 E Evergreen St, Strafford, MO 65757`, phone: `(417) 736-2161`, tel: `+14177362161`, hours: `Open 24 hours`, gas: `Gasoline sold per fuel-price listing` },
    lucilles: { name: `Lucille's Service Station`, addr: `Hydro, OK` },
    clinton: { name: `Oklahoma Route 66 Museum`, addr: `2229 W Gary Blvd, Clinton, OK 73601` },
    elkcity: { name: `National Route 66 Museum`, addr: `2717 W 3rd St, Elk City, OK 73644` },
    sandhills: { name: `Sandhills Curiosity Shop`, addr: `201 S Sheb Wooley Ave, Erick, OK` },
    udrop: { name: `U-Drop Inn / Tower Station`, addr: `105 E 12th St, Shamrock, TX 79079` },
    devilsrope: { name: `Devil's Rope Museum`, addr: `100 Kingsley St, McLean, TX`, phone: `(806) 779-2225`, tel: `+18067792225`, hours: `Tue–Sat 10 AM–4 PM` },
    groom: { name: `Leaning Tower of Texas (Britten water tower)`, addr: `Groom, TX` },
    loves229: { name: `Love's Travel Stop #229`, addr: `9701 I-40, Panhandle, TX 79068 (I-40 Exit 96, east of Amarillo)` },
    cadillac: { name: `Cadillac Ranch`, addr: `13651 I-40 Frontage Rd, Amarillo, TX 79124` },
    bigtexan: { name: `The Big Texan Steak Ranch`, addr: `7701 I-40 Access Rd, Amarillo, TX` },
    unitedAmarillo: { name: `United Supermarkets (Amarillo)`, addr: `4701 S Washington St, Amarillo, TX 79110` },
    unitedCanyon: { name: `United Express + United Supermarkets (Canyon)`, addr: `201 N 23rd St, Canyon, TX` },
    hackberry: { name: `Hackberry Campground, Palo Duro Canyon State Park`, addr: `11450 Park Road 5, Canyon, TX 79015` },
    lighthouse: { name: `Lighthouse Trailhead, Palo Duro Canyon State Park`, addr: `11450 Park Road 5, Canyon, TX 79015` },
    merus: { name: `MERUS Adventure Park entrance`, addr: `4510 CR 9, Claude, TX 79019`, ll: `34.953799947592124,-101.46784182591728`, dirLL: true },
    merus311: { name: `MERUS Site 311`, addr: `East Rise Camp`, ll: `34.930048974379446,-101.45786800902884`, dirLL: true },
    allsups: { name: `Allsup's #2399`, addr: `225 W 1st St, Claude, TX` },
    loves269: { name: `Love's Travel Stop #269`, addr: `1124 Central Fwy E, Wichita Falls, TX` },
    taTerrell: { name: `TA Travel Center`, addr: `1700 Wilson Rd, Terrell, TX` },
    bigpines: { name: `Big Pines Campground, Tyler State Park`, addr: `789 Park Road 16, Tyler, TX 75706` },
    dauphin: { name: `Dauphin Island Campground`, addr: `109 Bienville Blvd, Dauphin Island, AL 36528` },
    washateria: { name: `Washateria`, addr: `12580 Chapman Rd, Tyler, TX 75708` },
    planesudz: { name: `Plane Sudz Laundromat`, addr: `15849 AL-180, Gulf Shores, AL 36542` },
    southfork: { name: `Southfork Ranch`, addr: `Parker, TX` },
    oilmuseum: { name: `East Texas Oil Museum`, addr: `Kilgore, TX` },
    evansville: { name: `Home (Evansville)`, addr: `8650 Manchester Ct, Evansville, IN 47725`, addrOnly: true }
  },

  legs: {
    d1l1: { fuel: true, from: `windmill`, to: `pilot`, mi: 142, min: 134, stop: 25, stopNote: `Fuel, restroom, dog break` },
    d1l2: { fuel: true, from: `pilot`, to: `oasis`, mi: 169, min: 153, stop: 25, stopNote: `Fuel, packed lunch, dog break` },
    d1l3: { fuel: true, from: `oasis`, to: `bigcabin`, mi: 193, min: 168, stop: 25, stopNote: `Fuel, restroom, dog break` },
    d1l4: { fuel: true, from: `bigcabin`, to: `okc`, mi: 149, min: 135, stop: 25, stopNote: `Fuel, restroom, dog break` },
    d1l5: { from: `okc`, to: `territory`, mi: 63, min: 65, stop: 45, stopNote: `Drop the campers and set up in the dark` },
    d1l6: { fuel: true, fuelPlace: `cherokeeFuel`, from: `territory`, to: `cherokee`, mi: 9, min: 12, stop: 75, stopNote: `Dinner and fuel top-off (campers stay at camp)` },
    d1l7: { from: `cherokee`, to: `territory`, mi: 9, min: 12, stop: 0 },
    d1b1: { from: `oasis`, to: `strafford`, mi: 57, min: 53, stop: 0, backup: true },
    d1b2: { from: `strafford`, to: `bigcabin`, mi: 136, min: 121, stop: 0, backup: true },

    d2l1: { from: `territory`, to: `lucilles`, mi: 12, min: 15, stop: 30, stopNote: `Photo + dog walk` },
    d2l2: { from: `lucilles`, to: `clinton`, mi: 25, min: 30, stop: 60, notBefore: `09:00`, stopNote: `Museum (opens 9:00 AM)` },
    d2l3: { from: `clinton`, to: `elkcity`, mi: 30, min: 35, stop: 0, stopNote: `Drive-through / exterior photo only` },
    d2l4: { from: `elkcity`, to: `sandhills`, mi: 31, min: 35, stop: 0, stopNote: `Photo if open; Texola drive-through on the way` },
    d2l5: { from: `sandhills`, to: `udrop`, mi: 23, min: 25, stop: 45, stopNote: `Exterior photos + packed lunch` },
    d2l6: { from: `udrop`, to: `devilsrope`, mi: 20, min: 20, stop: 45, stopNote: `Devil's Rope Museum + Phillips 66 station` },
    d2l7: { from: `devilsrope`, to: `groom`, mi: 29, min: 30, stop: 30, stopNote: `Outdoor photo stops` },
    d2l8: { fuel: true, from: `groom`, to: `loves229`, mi: 18, min: 20, stop: 25, stopNote: `Fuel (standard 25-minute stop)` },
    d2l9: { from: `loves229`, to: `cadillac`, mi: 35, min: 40, stop: 30, stopNote: `Cadillac Ranch` },
    d2l10: { from: `cadillac`, to: `bigtexan`, mi: 15, min: 20, stop: 60, stopNote: `Late lunch / early dinner` },
    d2l11: { from: `bigtexan`, to: `unitedAmarillo`, mi: 8, min: 10, stop: 30, stopNote: `Groceries, water, firewood check` },
    d2l12: { from: `unitedAmarillo`, to: `hackberry`, mi: 25, min: 40, stop: 0 },

    d3bl1: { from: `hackberry`, to: `merus`, mi: 51, min: 60, stop: 0 },
    d3bl2: { from: `merus`, to: `hackberry`, mi: 51, min: 60, stop: 0 },

    d4l1: { fuel: true, from: `hackberry`, to: `unitedCanyon`, mi: 17, min: 28, stop: 55, stopNote: `Fuel at United Express + groceries` },
    d4l2: { from: `unitedCanyon`, to: `merus`, mi: 43, min: 47, stop: 45, stopNote: `Check-in + site setup` },

    d5l1: { fuel: true, from: `merus`, to: `allsups`, mi: 17, min: 25, stop: 25, stopNote: `Fuel + dog break` },
    d5l2: { fuel: true, from: `allsups`, to: `loves269`, mi: 198, min: 179, stop: 45, stopNote: `Fuel + packed lunch` },
    d5l3: { fuel: true, from: `loves269`, to: `taTerrell`, mi: 172, min: 189, stop: 20, stopNote: `Fuel + dog break` },
    d5l4: { from: `taTerrell`, to: `bigpines`, mi: 63, min: 61, stop: 0 }
  },

  // mapped totals for days where the leg-by-leg stops are not yet chosen
  mappedOnly: {
    d7: { from: `bigpines`, to: `dauphin`, mi: 533, min: 505, note: `Fuel-stop locations still to be chosen against the actual route and 11 mpg range.` },
    d9: { from: `dauphin`, to: `evansville`, mi: 639, min: 578, note: `Fuel-stop locations still to be chosen along the confirmed northbound route.` }
  },

  days: [
    {
      n: 1, date: `2026-12-25`, dow: `Fri`, title: `Evansville, Indiana to Hinton, Oklahoma`, short: `Drive to Hinton`,
      depart: `05:45`, arrive: `18:20`, elapsedEnd: `20:44`, sunset: `5:24 PM`, dark: `5:54 PM`, camp: `territory`, legs: [`d1l1`, `d1l2`, `d1l3`, `d1l4`, `d1l5`, `d1l6`, `d1l7`],
      weather: `hinton`, kind: `drive`, stopPlaces: [`cherokeeFuel`],
      alert: `After-dark arrival. Reach Hinton about {{arrive:1}}, after the {{sunset:1}} sunset and {{dark:1}} darkness; set up Sites 9 and 10 with lights. Fuel plan: 4 stops, longest leg {{maxLeg:1}} miles (Oasis to Love's #727). The Tacoma's {{tankTacoma}}-gallon tank at {{mpg}} mpg is {{tacRange}} miles with zero reserve, which leaves only about {{reserveMi:1}} miles on that leg. If the gauge drops faster than expected (headwind, cold, towing), top off at the Strafford backup (Love's #458, {{mi:d1b1}} miles past Oasis) instead of pushing on.`,
      note: `Four fuel stops: {{mi:d1l1}}, {{mi:d1l2}}, {{mi:d1l3}} and {{mi:d1l4}} miles apart, then {{mi:d1l5}} miles to camp. Drop the campers, set up, then drive {{mi:d1l6}} miles to Cherokee for dinner and top off both vehicles at the Cherokee Travel Plaza next door so Day 2 starts full, and return {{mi:d1l7}} miles. Total {{dayMi:1}} miles including the {{sum:d1l6,d1l7}}-mile dinner round trip; {{dayDrive:1}} driving, about {{dayElapsed:1}} on the schedule to the return. Live traffic and route choices can change.`,
      rows: [
        { t: `5:00–5:30 AM`, w: `Final packing, dog care, hitch, lights, and tire checks.`, n: `Start both vehicles full; check fuel range and weather.` },
        { t: `5:30 AM`, w: `Meet at Windmill Marathon & Bakery.`, n: `Confirm both tow vehicles and campers are ready; verify early access to the meeting location.` },
        { t: `5:45 AM`, w: `Depart Evansville for Mascoutah, IL.`, n: `{{mi:d1l1}} miles / {{dur:d1l1}} via I-64 West.` },
        { t: `7:59–8:24 AM`, w: `Fuel stop 1: {{place:pilot}}, {{addr:pilot}}.`, n: `{{stop:d1l1}}-minute stop; cumulative {{cum:d1l1}} miles.` },
        { t: `8:24–10:57 AM`, w: `Drive to Oasis Travel Plaza on I-44 West ({{mi:d1l2}} miles).`, n: `About {{dur:d1l2}} through the St. Louis area.` },
        { t: `10:57–11:22 AM`, w: `Fuel stop 2: {{place:oasis}}, {{addr:oasis}}. Packed lunch.`, n: `{{stop:d1l2}}-minute stop; cumulative {{cum:d1l2}} miles.` },
        { t: `11:22 AM–2:10 PM`, w: `Drive to Big Cabin, OK on I-44 West ({{mi:d1l3}} miles).`, n: `About {{dur:d1l3}}. Longest leg of the day; the Strafford backup is {{mi:d1b1}} miles in.` },
        { t: `2:10–2:35 PM`, w: `Fuel stop 3: {{place:bigcabin}}, {{addr:bigcabin}}.`, n: `{{stop:d1l3}}-minute stop; cumulative {{cum:d1l3}} miles. Fill up completely.` },
        { t: `2:35–4:50 PM`, w: `Drive to Oklahoma City ({{mi:d1l4}} miles).`, n: `About {{dur:d1l4}} on I-44 West (includes the turnpike toll).` },
        { t: `4:50–5:15 PM`, w: `Fuel stop 4: {{place:okc}}, {{addr:okc}}.`, n: `{{stop:d1l4}}-minute stop; cumulative {{cum:d1l4}} miles. Small lot, so use the fuel island and keep it short.` },
        { t: `5:15–6:20 PM`, w: `Drive to Territory Route 66 RV Park, Hinton, OK ({{mi:d1l5}} miles).`, n: `About {{dur:d1l5}} via I-40 West; arrive after sunset and darkness.` },
        { t: `6:20–7:05 PM`, w: `Drop the campers and set up Sites 9 and 10 in the dark.`, n: `Use the after-hours instructions and site map; arrange safe lighting for backing in.` },
        { t: `7:05–7:17 PM`, w: `Drive to Cherokee Restaurant, 201 S Walbaum Rd, Calumet, OK ({{mi:d1l6}} miles).`, n: `About {{dur:d1l6}} without the campers.` },
        { t: `7:17–8:32 PM`, w: `Dinner at Cherokee Restaurant, then top off both vehicles at {{place:cherokeeFuel}}, {{addr:cherokeeFuel}}.`, n: `About {{stop:d1l6}} minutes. Plaza is open 24 hours; restaurant Christmas hours are unconfirmed, so keep a camp meal as the backup and still top off.` },
        { t: `8:32–8:44 PM`, w: `Drive back to Territory Route 66 RV Park ({{mi:d1l7}} miles).`, n: `Day 2 starts with both vehicles full.` }
      ],
      routeNote: `The route starts at the Windmill meeting point. Google may offer a different road for the longest leg; keep to I-44 West.`,
      backups: [`strafford`, `taStrafford`],
      backupNote: `Emergency backups only, not planned stops, for the {{maxLeg:1}}-mile Oasis to Big Cabin leg. Love's #458 at I-44 Exit 88 is {{mi:d1b1}} miles past Oasis and leaves {{mi:d1b2}} miles to Big Cabin; TA #0137 is at the same exit.`,
      meals: { b: `Home / snacks`, l: `Packed lunch at the Oasis fuel stop`, d: `Cherokee Restaurant if open; camp meal backup` },
      confirm: [`cherokee`, `territoryHours`, `d1xmas`, `d1rv`]
    },
    {
      n: 2, date: `2026-12-26`, dow: `Sat`, title: `Hinton to Hackberry Campground, Palo Duro Canyon, via Route 66`, short: `Route 66 to Palo Duro`,
      depart: `07:00`, arrive: `18:30`, arriveFrom: `18:15`, arriveLocked: true, sunset: `5:38 PM`, dark: `6:08 PM`, camp: `hackberry`,
      legs: [`d2l1`, `d2l2`, `d2l3`, `d2l4`, `d2l5`, `d2l6`, `d2l7`, `d2l8`, `d2l9`, `d2l10`, `d2l11`, `d2l12`],
      weather: `palo_duro`, kind: `drive`, timingCheck: true,
      alert: `Setup will be in the dark. Arrival at Hackberry is planned for about {{arrive:2}}; sunset is {{sunset:2}} and darkness {{dark:2}}. Plan lights for Sites 015 and 017. There is no Big Texan outing after arrival.`,
      note: `Locked plan (Dec 1, 2026): depart {{depart:2}} (breakfast and break camp 5:30–7:00). Clinton museum only; Elk City is a drive-through / exterior photo. U-Drop Inn Cafe is closed Dec 24–Jan 3, so Shamrock is exterior photos only and lunch is packed. Cadillac Ranch is kept. Dogs stay in the cars during the indoor museum stop. The Big Texan is a late lunch on the way through Amarillo, and groceries are at United Supermarkets in Amarillo (not Canyon). Mapped legs total {{dayMi:2}} miles / {{dayDrive:2}} driving.`,
      rows: [
        { t: `5:30–7:00 AM`, w: `Breakfast, break camp, hitch, and checks at Territory Route 66 RV Park, Hinton. Depart 7:00 AM.`, n: `Start with both vehicles fueled from Day 1.` },
        { t: `7:15–7:45 AM`, w: `{{place:lucilles}}, Hydro: photo + dog walk (30 min).`, n: `Historic photo stop; not a fuel stop. About {{mi:d2l1}} miles from camp.` },
        { t: `7:45–9:00 AM`, w: `Drive to Clinton ({{mi:d2l2}} miles), arriving about 8:15 AM; the rest is slack / buffer.`, n: `The museum does not open until 9:00 AM, so the early start buys buffer rather than a full extra hour of sightseeing.` },
        { t: `9:00–10:00 AM`, w: `{{place:clinton}}, {{addr:clinton}}.`, n: `Winter hours Tue–Sat 9 AM–5 PM. Adult admission is ${'$'}10 per the Oklahoma Historical Society (the City of Clinton page still lists ${'$'}7) — confirm at the door. Dogs stay in the cars.` },
        { t: `10:00–10:30 AM`, w: `Drive to Elk City ({{mi:d2l3}} miles): drive-through / exterior photo of the National Route 66 Museum complex only ({{addr:elkcity}}).`, n: `No inside visit is scheduled.` },
        { t: `10:30–11:15 AM`, w: `Drive via Sayre to Erick ({{mi:d2l4}} miles): {{place:sandhills}}, {{addr:sandhills}}, photo stop if open; Texola drive-through.`, n: `Sandhills hours are irregular / not published.` },
        { t: `11:15–11:45 AM`, w: `Drive Erick to Shamrock ({{mi:d2l5}} miles).`, n: `This drive block is implied between the locked Erick and Shamrock times.` },
        { t: `11:45 AM–12:15 PM`, w: `Shamrock: {{place:udrop}}, {{addr:udrop}}. Exterior photos ONLY.`, n: `The cafe is closed Dec 24–Jan 3, 2026. No lunch here.` },
        { t: `12:00–12:30 PM`, w: `Packed lunch in Shamrock.`, n: `Overlaps the photo stop; eat from the cooler.` },
        { t: `12:30–1:00 PM`, w: `Drive to McLean ({{mi:d2l6}} miles).`, n: `` },
        { t: `1:00–1:45 PM`, w: `{{place:devilsrope}}, {{addr:devilsrope}}, phone {{path:places.devilsrope.phone}}, plus the restored 1929 Phillips 66 station nearby (45 min).`, n: `Hours {{path:places.devilsrope.hours}}.` },
        { t: `1:45–2:15 PM`, w: `Drive to Groom ({{mi:d2l7}} miles).`, n: `` },
        { t: `2:15–2:45 PM`, w: `Leaning Tower of Texas (Britten water tower) and the Cross of Our Lord Jesus Christ, Groom: outdoor photo stops.`, n: `` },
        { t: `2:45–3:15 PM`, w: `Drive toward Amarillo; fuel at {{place:loves229}}, {{addr:loves229}}.`, n: `{{mi:d2l8}} miles to the fuel stop, then {{mi:d2l9}} miles on to Cadillac Ranch.` },
        { t: `3:15–3:45 PM`, w: `{{place:cadillac}}, {{addr:cadillac}}.`, n: `Free, open 24/7, leashed dogs welcome, free parking on the frontage-road shoulder (trailers fit); the field can be muddy after rain. Spray paint is sold on site 9 AM–5 PM.` },
        { t: `3:45–4:00 PM`, w: `Drive to {{place:bigtexan}}, {{addr:bigtexan}} ({{mi:d2l10}} miles).`, n: `` },
        { t: `4:00–5:00 PM`, w: `The Big Texan: late lunch / early dinner.`, n: `Nothing else is planned after this stop except the drive to camp.` },
        { t: `5:00–5:15 PM`, w: `Drive to {{place:unitedAmarillo}}, {{addr:unitedAmarillo}} ({{mi:d2l11}} miles).`, n: `Store page lists 7 AM–11 PM daily; Dec 26 holiday hours are not published — confirm.` },
        { t: `5:15–5:45 PM`, w: `Grocery shop at United Amarillo: campsite groceries, water, and firewood.`, n: `Firewood availability and Palo Duro fire rules are unverified — confirm before buying.` },
        { t: `5:45–6:30 PM`, w: `Drive Amarillo → Canyon → Hackberry Campground, Palo Duro Canyon ({{mi:d2l12}} miles). Arrive about 6:15–6:30 PM. Sites 015 and 017.`, n: `Setup in the dark. Gate open to 10 PM; confirm late-arrival permit steps.` }
      ],
      meals: { b: `Campground (5:30–7:00 AM)`, l: `Packed lunch in Shamrock`, d: `The Big Texan, 4:00–5:00 PM (late lunch / early dinner)` },
      confirm: [`clintonFee`, `unitedHours`, `hackberryLate`, `firewood`, `sandhillsHours`, `d2timing`]
    },
    {
      n: 3, date: `2026-12-27`, dow: `Sun`, title: `Palo Duro basecamp, Lighthouse Trail, and camp day`, short: `Hike + camp day`,
      depart: ``, arrive: ``, sunset: `5:39 PM`, dark: `6:09 PM`, camp: `hackberry`, legs: [], weather: `palo_duro`, kind: `camp`,
      stopPlaces: [`lighthouse`],
      note: `No towing or intercity travel is planned; only the short drive to the trailhead and back (park-road mileage is not measured — allow 30 minutes each way). Verify Lighthouse Trail access, conditions, water, and dog rules before leaving camp. Option B swaps the camp day for a MERUS day trip.`,
      rows: [
        { t: `7:00–7:45 AM`, w: `Breakfast at camp and prepare for the hike.`, n: `Water for every person and dog, snacks, sun protection, first aid, waste bags.` },
        { t: `7:45–8:15 AM`, w: `Drive to the Lighthouse Trailhead.`, n: `Confirm parking and current trail conditions; keep campers secured.` },
        { t: `8:15–11:30 AM`, w: `Hike the Lighthouse Trail and return to the trailhead.`, n: `Relaxed pace; turn around early for heat, weather, dog, or group concerns.` },
        { t: `11:30 AM–12:00 PM`, w: `Return to camp and cool down.`, n: `Refresh water, clean up gear, check dogs for paw or heat problems.` },
        { t: `12:00–1:00 PM`, w: `Lunch at the campsite.`, n: `Simple hot lunch; keep food secured.` },
        { t: `1:00–3:30 PM`, w: `Hang out at camp and rest.`, n: `Reading, conversation, naps, cards, a low-key camper reset.` },
        { t: `3:30–4:30 PM`, w: `Optional short campground walk and camp setup.`, n: `Refill water, organize gear, and prepare dinner before daylight fades.` },
        { t: `4:30–6:00 PM`, w: `Dinner preparation and dinner at camp.`, n: `Use a sheltered cooking area if windy or cold.` },
        { t: `6:00–8:30 PM`, w: `Evening at camp.`, n: `Conversation, cards, quiet music, stargazing if clear.` },
        { t: `8:30–9:00 PM`, w: `Final dog walk, cleanup, and quiet hours.`, n: `Secure food and gear; prepare clothing and water for Day 4.` }
      ],
      optionB: {
        title: `Hike, MERUS overlanding, and dinner back at Hackberry`,
        legs: [`d3bl1`, `d3bl2`], depart: `12:15`, arrive: `18:00`,
        note: `Leave the campers at Hackberry. After the Lighthouse hike and a quick lunch, allow about 75 minutes each way for the {{mi:d3bl1}}-mile drive to MERUS. Spend three hours there (1:30–4:30 PM including check-in and overlanding); exit by 4:45 PM, before the {{sunset:3}} sunset. Returning to camp after dark is planned. Confirm separate Dec 27 MERUS passes and park access; the reservation is for Dec 28.`,
        rows: [
          { t: `7:00–7:45 AM`, w: `Breakfast at Hackberry and prepare for the hike.`, n: `Pack hiking water and snacks, lunch, dog supplies, and overlanding gear.` },
          { t: `7:45–8:15 AM`, w: `Drive to Lighthouse Trailhead.`, n: `Leave campers secured; confirm trail conditions and dog rules.` },
          { t: `8:15–11:30 AM`, w: `Hike the Lighthouse Trail.`, n: `Turn around early if needed; protect the MERUS departure time.` },
          { t: `11:30 AM–12:15 PM`, w: `Return to Hackberry, eat lunch, and prepare vehicles.`, n: `Allow 30 minutes for the park road and 15 for a packed lunch and dog care.` },
          { t: `12:15–1:30 PM`, w: `Drive to MERUS Adventure Park without the campers.`, n: `About {{mi:d3bl1}} miles / 1 hour mapped; allow 75 minutes; check fuel before leaving.` },
          { t: `1:30–4:30 PM`, w: `Three hours at MERUS: check-in, trail briefing, and overlanding.`, n: `Confirm Dec 27 vehicle/adult passes, 4WD access, dogs, and approved routes. Finish riding by 4:30 PM.` },
          { t: `4:30–4:45 PM`, w: `Exit MERUS before sunset.`, n: `Allow 15 minutes to leave the park.` },
          { t: `4:45–6:00 PM`, w: `Drive back to Hackberry Campground.`, n: `Allow 75 minutes; may be after dusk. Confirm canyon road and gate access.` },
          { t: `6:00–7:00 PM`, w: `Dinner back at camp.`, n: `Keep it simple and prepare for the Day 4 move to MERUS.` }
        ]
      },
      meals: { b: `Camp`, l: `Camp`, d: `Camp` },
      confirm: [`lighthouse`, `hackberryLate`]
    },
    {
      n: 4, date: `2026-12-28`, dow: `Mon`, title: `Move camp from Palo Duro to MERUS Site 311`, short: `Move to MERUS`,
      depart: `09:30`, arrive: `12:00`, sunset: `5:40 PM`, dark: `6:10 PM`, camp: `merus`, legs: [`d4l1`, `d4l2`], weather: `merus`, kind: `drive`, trails: true,
      note: `Tow both campers from Hackberry to MERUS Site 311. Fuel both vehicles and buy groceries at United Express / United Supermarkets in Canyon, then continue to MERUS for setup, picnic lunch, daylight overlanding, and dinner at camp. The two mapped road legs total {{dayMi:4}} miles / {{dayDrive:4}} before stops; allow extra time for towing, shopping, and park access. Hackberry checkout is 12:00 PM.`,
      rows: [
        { t: `7:00–8:00 AM`, w: `Breakfast and a final morning at Hackberry.`, n: `Pack the picnic, secure dogs, check the boondocking water and power plan, inspect recovery gear.` },
        { t: `8:00–9:30 AM`, w: `Break camp and hitch both trailers.`, n: `Water, power, leveling, tire, light, and hitch checks.` },
        { t: `9:30–10:05 AM`, w: `Drive from Hackberry to Canyon.`, n: `About {{mi:d4l1}} miles / {{dur:d4l1}} mapped; allow 35 minutes with campers.` },
        { t: `10:05–11:00 AM`, w: `Fuel at United Express and shop at United Supermarkets, {{addr:unitedCanyon}}.`, n: `Confirm trailer access and hours; buy dinner, breakfast, drinks, dog supplies, water, ice.` },
        { t: `11:00 AM–12:00 PM`, w: `Drive the campers from Canyon to MERUS.`, n: `About {{mi:d4l2}} miles / {{dur:d4l2}} mapped; allow an hour and follow MERUS entrance instructions, not GPS shortcuts.` },
        { t: `12:00–12:45 PM`, w: `Check in and position both campers at Site 311.`, n: `Confirm the 4WD approach, trailer fit, purchased passes, and site access.` },
        { t: `12:45–1:30 PM`, w: `Picnic lunch at the MERUS campsite.`, n: `Manage food and dogs around the vehicles.` },
        { t: `1:30–4:00 PM`, w: `Overlanding at MERUS.`, n: `Approved routes and daylight only — see {{link:trails.html|MERUS trail options}}.` },
        { t: `4:00–4:45 PM`, w: `Return to the MERUS campsite and finish setup.`, n: `Finish the off-road outing before dark; check water, heat, battery, food storage.` },
        { t: `4:45–6:30 PM`, w: `Finish camp setup and prepare dinner.`, n: `Check battery, solar, water, heat, and leveling before dark.` },
        { t: `6:30–8:30 PM`, w: `Dinner and evening at MERUS Site 311.`, n: `Prepare for the Day 5 drive; generator quiet hours begin at 10:00 PM.` }
      ],
      meals: { b: `Hackberry`, l: `Picnic at MERUS`, d: `MERUS camp` },
      confirm: [`merusPass`, `unitedHours`]
    },
    {
      n: 5, date: `2026-12-29`, dow: `Tue`, title: `Move from MERUS to Big Pines Campground, Tyler`, short: `MERUS to Tyler`,
      depart: `07:15`, arrive: `17:30`, sunset: `5:25 PM`, dark: `5:55 PM`, camp: `bigpines`, legs: [`d5l1`, `d5l2`, `d5l3`, `d5l4`], weather: `tyler`, kind: `drive`, services: [`washateria`], stopPlaces: [`southfork`],
      alert: `Arrival may be around or after the {{sunset:5}} sunset, and after the park office closes. Arrange after-hours entry with Tyler State Park before leaving MERUS.`,
      note: `Tow both campers from MERUS to Big Pines, {{dayMi:5}} miles via Claude, Wichita Falls, and Terrell ({{dayDrive:5}} of mapped driving; about {{dayElapsed:5}} on the schedule). Fuel at the first opportunity in Claude, combine the next fuel stop with lunch in Wichita Falls, and top off at TA Terrell. Southfork Ranch is optional only if well ahead (it adds about {{path:meta.southfork.mi}} miles / {{path:meta.southfork.min}} minutes plus the photo stop and is not in the totals). Laundry is nearby at the Washateria — see Day 6.`,
      rows: [
        { t: `5:30–6:15 AM`, w: `Breakfast at MERUS Site 311.`, n: `Pack lunch and dog water; prepare for a long towing day.` },
        { t: `6:15–7:15 AM`, w: `Break down the boondock site and hitch both campers.`, n: `Check tires, hitch, lights, battery, water, and recovery gear.` },
        { t: `7:15–7:50 AM`, w: `Leave MERUS and drive to Claude.`, n: `Follow park exit instructions; about {{mi:d5l1}} miles to the first fuel stop.` },
        { t: `7:50–8:15 AM`, w: `Fuel both vehicles at {{place:allsups}}, {{addr:allsups}}.`, n: `Top off after Day 4 overlanding; confirm trailer clearance.` },
        { t: `8:15–11:35 AM`, w: `Drive toward Wichita Falls.`, n: `About {{mi:d5l2}} miles; monitor the smaller Bronco tank and stop earlier if range is tight.` },
        { t: `11:35 AM–12:20 PM`, w: `Fuel, packed lunch, restroom, and dog break at {{place:loves269}}, {{addr:loves269}}.`, n: `Allow about {{stop:d5l2}} minutes; inspect both rigs.` },
        { t: `12:20–3:55 PM`, w: `Drive toward TA Terrell; optional Southfork Ranch photo stop around 3:15 PM if well ahead.`, n: `About {{mi:d5l3}} miles. Bypass Southfork to protect camp arrival.` },
        { t: `3:55–4:15 PM`, w: `Top off at {{place:taTerrell}}, {{addr:taTerrell}}.`, n: `Restroom and dog break before the final Tyler approach.` },
        { t: `4:15–5:30 PM`, w: `Drive to Big Pines Campground, Tyler State Park.`, n: `About {{mi:d5l4}} miles; arrival may be after sunset.` },
        { t: `Evening`, w: `Set up Sites BP-306 and BP-308, eat dinner, prepare for Day 6.`, n: `Use Day 4 groceries; confirm after-hours entry in advance.` }
      ],
      links: [{ label: `Southfork Ranch (optional)`, url: `https://southforkranch.com/tours/` }],
      meals: { b: `MERUS camp`, l: `Packed lunch`, d: `Camp` },
      confirm: [`bigPinesLate`, `d5southfork`]
    },
    {
      n: 6, date: `2026-12-30`, dow: `Wed`, title: `Big Pines basecamp and East Texas Oil Museum`, short: `Oil Museum + laundry`,
      depart: ``, arrive: ``, sunset: `5:25 PM`, dark: `5:55 PM`, camp: `bigpines`, legs: [], weather: `tyler`, kind: `camp`, services: [`washateria`], stopPlaces: [`oilmuseum`, `washateria`],
      note: `No camper relocation is planned. Visit the East Texas Oil Museum in Kilgore, return to Big Pines for lunch and a relaxed afternoon, then prepare for the long New Year's Eve drive. This is the day to do laundry at the {{svc:washateria|Washateria}} (about {{dist:washateria}} miles from Big Pines).`,
      rows: [
        { t: `7:30–8:30 AM`, w: `Breakfast at Big Pines Campground.`, n: `Use camp supplies; keep the morning easy after Day 5.` },
        { t: `8:30–9:15 AM`, w: `Dog care and prepare for the museum outing.`, n: `Walk and water the dogs, secure food, confirm museum hours, admission, parking.` },
        { t: `9:15–10:00 AM`, w: `Drive to the East Texas Oil Museum, Kilgore.`, n: `Travel without campers; confirm a dog-safe temperature plan before leaving vehicles.` },
        { t: `10:00 AM–12:00 PM`, w: `Visit the East Texas Oil Museum.`, n: `Allow about two hours; verify Wednesday holiday hours.` },
        { t: `12:00–12:45 PM`, w: `Return to Big Pines.`, n: `Pick up fuel or ice only if it does not add a delay.` },
        { t: `12:45–1:45 PM`, w: `Lunch at camp.`, n: `Hot campsite lunch; refresh water for people and dogs.` },
        { t: `1:45–4:00 PM`, w: `Relax at camp — or run laundry at the Washateria (open {{path:services.washateria.hours}}).`, n: `Reading, cards, naps, a short campground walk, camper maintenance.` },
        { t: `4:00–5:00 PM`, w: `Prepare for the next travel day.`, n: `Check fuel, tire pressure, hitch, lights, batteries, water, food, and weather.` },
        { t: `5:00–6:30 PM`, w: `Dinner at camp.`, n: `Simple meal; organize a packed lunch for Day 7.` },
        { t: `6:30–8:30 PM`, w: `Quiet evening at Big Pines.`, n: `Secure gear, charge devices, confirm checkout (12:00 PM), set the New Year's Eve departure target.` }
      ],
      links: [{ label: `East Texas Oil Museum — visit info`, url: `https://easttexasoilmuseum.kilgore.edu/visit/` }],
      meals: { b: `Camp`, l: `Camp`, d: `Camp` },
      confirm: [`oilMuseum`, `laundryHours`]
    },
    {
      n: 7, date: `2026-12-31`, dow: `Thu`, title: `Move from Big Pines to Dauphin Island`, short: `Tyler to Dauphin Island`,
      depart: `06:00`, arrive: `16:35`, sunset: `5:04 PM`, dark: `5:34 PM`, camp: `dauphin`, legs: [], mapped: `d7`, weather: `dauphin_island`, kind: `drive`, services: [`planesudz`],
      alert: `Setup may continue after the {{sunset:7}} sunset. Confirm gatehouse access and bring safe lighting. Fuel-stop locations are provisional.`,
      note: `Plan about {{dayMi:7}} miles / {{dayDrive:7}} moving, plus the listed fuel, dog and lunch stops: {{dayElapsed:7}} from departure to arrival. A {{depart:7}} departure puts arrival around {{arrive:7}} before additional towing or traffic delays. Keep New Year's Eve simple after the long tow. Checkout at Big Pines is 12:00 PM.`,
      rows: [
        { t: `4:45–5:15 AM`, w: `Breakfast at Big Pines.`, n: `Quick camp breakfast; fill dog-water containers and pack the lunch cooler.` },
        { t: `5:15–6:00 AM`, w: `Break camp and hitch both campers.`, n: `Leveling, water, power, lights, tires, hitch, and brake checks.` },
        { t: `6:00 AM`, w: `Depart Big Pines for Dauphin Island.`, n: `Start with both tow vehicles fueled; keep the convoy together.` },
        { t: `8:15–8:40 AM`, w: `Fuel, restroom, and dog break near the Tyler-to-Shreveport corridor.`, n: `Fuel-stop location to be confirmed along the route.` },
        { t: `10:45–11:15 AM`, w: `Fuel, restroom, and dog break near Shreveport or western Louisiana.`, n: `Top off before continuing south; refill dog water.` },
        { t: `11:15 AM–12:00 PM`, w: `Picnic lunch in the vehicles or at a safe roadside stop.`, n: `Keep lunch packed and efficient.` },
        { t: `1:45–2:15 PM`, w: `Fuel, restroom, and dog break along the confirmed route.`, n: `Confirm enough fuel for the island arrival.` },
        { t: `4:35–5:35 PM`, w: `Arrive at Dauphin Island Campground and set up.`, n: `Estimated arrival before extra delays; finish hookups with lights if setup runs past sunset.` },
        { t: `5:35–6:30 PM`, w: `Dinner preparation and dinner at camp.`, n: `Simple meal.` },
        { t: `6:30–8:30 PM`, w: `Quiet New Year's Eve at camp.`, n: `Conversation, cards, a short dog walk; follow quiet hours.` },
        { t: `8:30–9:00 PM`, w: `Secure camp and prepare for New Year's Day.`, n: `Protect food, charge devices, confirm the next day's plan.` }
      ],
      meals: { b: `Quick camp breakfast`, l: `Packed picnic lunch`, d: `Camp` },
      confirm: [`dauphinHours`, `dauphinSites`]
    },
    {
      n: 8, date: `2027-01-01`, dow: `Fri`, title: `Dauphin Island basecamp, fort, beach walks, and Airbnb scouting`, short: `Island day`,
      depart: ``, arrive: ``, sunset: `5:05 PM`, dark: `5:35 PM`, camp: `dauphin`, legs: [], weather: `dauphin_island`, kind: `camp`, services: [`planesudz`], stopPlaces: [`planesudz`],
      note: `Keep the campers at the campground while the group tours one nearby fort, walks the beach, eats seafood, and scouts the island for a future Airbnb. Choose Fort Gaines or Fort Morgan based on ferry, holiday hours, weather, parking, and dog logistics. The Mobile Bay Ferry takes about 40 minutes and, per one secondary source, does not run on New Year's Day — confirm before planning Fort Morgan. Laundry option: {{svc:planesudz|Plane Sudz}} in Gulf Shores is across the bay (see its card for the route).`,
      rows: [
        { t: `7:00–8:00 AM`, w: `Breakfast at the campground and dog walk.`, n: `Pack water, beach gear, sunscreen, towels, waste bags, and a small cooler.` },
        { t: `8:00–9:00 AM`, w: `Beach walk and first island exploration loop.`, n: `Note beach access, parking, quiet areas, grocery distance, possible rental neighborhoods.` },
        { t: `9:00 AM–12:00 PM`, w: `Tour Fort Gaines or Fort Morgan.`, n: `Choose one; verify holiday hours, ferry or driving logistics, admission, parking, dog rules.` },
        { t: `12:00–1:30 PM`, w: `Seafood lunch.`, n: `Practical parking and a dog plan; reserve if needed.` },
        { t: `1:30–3:30 PM`, w: `Explore Dauphin Island for future Airbnb planning.`, n: `Compare beach access, restaurants, groceries, neighborhoods, parking, pet policies, storm exposure.` },
        { t: `3:30–4:30 PM`, w: `Second beach walk or relaxed shoreline time.`, n: `Photos and a final look at potential vacation areas.` },
        { t: `4:30–6:00 PM`, w: `Return to camp and rest.`, n: `Refresh the dogs, secure purchases, prepare dinner.` },
        { t: `6:00–7:30 PM`, w: `Dinner at camp or a seafood dinner alternative.`, n: `Flexible based on lunch and group energy.` },
        { t: `7:30–8:30 PM`, w: `Review island notes and prepare for Day 9.`, n: `Check fuel, weather, checkout, hitch, lights, tires, water.` }
      ],
      meals: { b: `Camp`, l: `Seafood lunch`, d: `Camp or a second seafood meal` },
      confirm: [`fortFerry`, `dauphinHours`, `laundryHours`]
    },
    {
      n: 9, date: `2027-01-02`, dow: `Sat`, title: `Return from Dauphin Island to Evansville`, short: `Drive home`,
      depart: `06:45`, arrive: `18:38`, sunset: `4:42 PM`, dark: `5:12 PM`, camp: `dauphin`, legs: [], mapped: `d9`, weather: `evansville`, kind: `drive`,
      alert: `Expect to arrive after dark. Keep the planned 7:30–9:00 PM arrival/unloading window as a buffer; no fort or island detour is scheduled.`,
      note: `Plan about {{dayMi:9}} miles / {{dayDrive:9}} moving, plus the listed fuel, dog and lunch stops: {{dayElapsed:9}} before towing, traffic and weather buffers. A {{depart:9}} departure gives a {{arrive:9}} earliest estimated arrival. Work resumes January 4, 2027; January 2–3 are recovery and weather-buffer days.`,
      rows: [
        { t: `4:45–5:15 AM`, w: `Wake, walk the dogs, and prepare a quick breakfast.`, n: `Secure the campsite and pack a cooler with water, snacks, and lunch supplies.` },
        { t: `5:15–6:00 AM`, w: `Final dog walk and campsite check.`, n: `Secure food, check the weather, and confirm the return route before breaking camp.` },
        { t: `6:00–6:45 AM`, w: `Break camp and hitch both campers.`, n: `Leveling, water, power, lights, tires, hitch, and brake checks.` },
        { t: `6:45 AM`, w: `Depart Dauphin Island for Evansville.`, n: `Keep the return drive moving; no fort or island detour is planned.` },
        { t: `8:45–9:10 AM`, w: `Fuel, restroom, and dog break along the confirmed northbound route.`, n: `Trailer-accessible station; inspect tires and hitch.` },
        { t: `11:30 AM–12:30 PM`, w: `Picnic lunch at a safe roadside stop.`, n: `Keep lunch efficient; preserve the daylight and arrival margin.` },
        { t: `1:45–2:15 PM`, w: `Fuel, restroom, and dog break along the confirmed northbound route.`, n: `Top off before the final long leg; refill dog water.` },
        { t: `4:30–4:50 PM`, w: `Final fuel and restroom break along the confirmed northbound route.`, n: `Keep it short and check the remaining arrival estimate.` },
        { t: `7:30–9:00 PM`, w: `Arrive home in Evansville, unload essentials, secure the campers.`, n: `Actual arrival depends on traffic, weather, and stops.` }
      ],
      meals: { b: `Quick breakfast at camp`, l: `Packed lunch on the road`, d: `Home` },
      confirm: [`dauphinHours`]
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
      confirm: [`territoryHours`]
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
        { h: `Dark arrival (Day 2)`, p: [`The locked Day 2 plan reaches Hackberry about {{arrive:2}}, after the {{sunset:2}} sunset. Headquarters is listed as open 7:30 AM–5:30 PM, so this is a late arrival. The reservation site says a late-arrival camping permit must be completed at headquarters before 9 AM the next morning; the exact permit pickup steps for campsites are not confirmed — call the park before leaving Hinton.`] },
        { h: `Gate and park hours`, ul: [`Entrance gate: open daily to 10:00 PM. TPWD lists 7:30 AM opening; the reservation site says 7:00 AM.`, `Headquarters: 7:30 AM–5:30 PM (secondary source citing TPWD).`] },
        { h: `Dogs`, ul: [`A secondary source citing TPWD says dogs must be on a 6-foot leash, never left alone in a vehicle or tied up, and are not allowed in buildings or cabins. Confirm trail-specific rules (Lighthouse Trail) with the park.`] },
        { h: `Fires and firewood`, ul: [`A wood and charcoal fire ban was reported from October 2025 into late October 2026 (secondary source). Current status was not verified — confirm before buying firewood.`] },
        { h: `Before you go`, ul: [`Keep both confirmations available offline.`, `Confirm canyon-road conditions and site fit for both campers.`] }
      ],
      confirm: [`hackberryLate`, `firewood`, `lighthouse`]
    },
    {
      id: `merus`, name: `MERUS Adventure Park`, nights: `Dec 28–29 (1 night)`, dayRef: 4, short: `Claude, TX`,
      status: `Confirmed`, sites: `Site 311, East Rise Camp (Area 300)`, hookups: `None — boondocking; no electricity at 311`,
      checkin: `Site time on invoice: 3:00 PM`, checkout: `Leave first thing Dec 29 (plan 7:15 AM)`, address: `4510 CR 9, Claude, TX 79019`, phone: ``, web: `https://merusadventure.com/`, place: `merus311`,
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
      extraLinks: [{ label: `Full MERUS map (PDF, 25 MB)`, url: `img/maps/merus-map.pdf` }, { label: `Park map image (14 MB)`, url: `img/merus/merus-park-map.png` }, { label: `Entrance coordinates in Google Maps`, url: `https://www.google.com/maps/search/?api=1&query=34.953799947592124%2C-101.46784182591728` }],
      sections: [
        { h: `Important note from MERUS`, p: [`"Thanks for reaching out! Since you'll be leaving first thing in the morning on the 29th, we do not require passes. If you are planning on hiking or off-roading, you will have to have passes that day. There is no electricity at 311; generators are allowed but have to be off by 10 pm for quiet hours."`] },
        { h: `East Rise and Site 311`, ul: [`East Rise (Area 300) access requires a 4WD vehicle and a 4WD vehicle park pass. Area 300 has six camping areas.`, `Site 311 is a large site on the north side of East Rise with canyon views and easy access to MERUS 101. Rig capacity 5; no wind block; no shade.`, `Site GPS: 34.930048974379446, -101.45786800902884. Entrance GPS: 34.953799947592124, -101.46784182591728. Use the park's entrance-to-site directions, not an unverified GPS shortcut with a camper.`] },
        { h: `Passes`, ul: [`The invoice lists two daily 4x4 passes and four adult entry passes for Dec 28.`, `MERUS's rates page says the vehicle pass applies only when a vehicle travels beyond the designated 4×4 boundary. Whether the Area 300 approach counts, and whether the Dec 29 "no passes if leaving first thing" exception covers the vehicle pass for Area 300 access, is NOT confirmed — ask MERUS.`] },
        { h: `Power and quiet hours`, ul: [`No electrical hookup at Site 311. Generators allowed but off by 10:00 PM.`, `Plan battery, solar, water, and heating accordingly.`] }
      ],
      confirm: [`merusPass`]
    },
    {
      id: `bigpines`, name: `Big Pines Campground, Tyler State Park`, nights: `Dec 29–31 (2 nights)`, dayRef: 5, short: `Tyler, TX`,
      status: `Confirmed`, sites: `Sites BP-306 and BP-308 (Campsite Full Hookup)`, hookups: `Full hookup (per the receipts)`,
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
        { h: `Late arrival (Day 5)`, ul: [`Day 5 arrival is planned around {{arrive:5}}, after the park office closes (office hours listed 8:30 AM–4:30 PM daily).`, `The park's reservation page says campers arriving after hours receive a 4-digit gate code, are listed on the Headquarters Late Arrival Board, and must register at Headquarters the next morning (8:40–10:00 AM). It also asks campers to call the park first. Details for our reservations are not confirmed — call (903) 597-5338.`] },
        { h: `Hookups and site fit`, ul: [`Receipts list both as "Campsite Full Hookup" with check-in 2:00 PM and checkout 12:00 PM.`, `Pad length, amperage, and pull-through/back-in details for BP-306 and BP-308 are not in our records — confirm with the park.`] },
        { h: `Nearby`, ul: [`Laundry: {{svc:washateria|Washateria}}, about {{dist:washateria}} miles away.`, `Tyler State Park said overnight campers with reservations do not need separate day passes (per route notes).`] }
      ],
      confirm: [`bigPinesLate`]
    },
    {
      id: `dauphin`, name: `Dauphin Island Campground`, nights: `Dec 31–Jan 2 (2 nights)`, dayRef: 7, short: `Dauphin Island, AL`,
      status: `Confirmed (site numbers to confirm)`, sites: `Site numbers to confirm`, hookups: `Hookups to confirm`,
      checkin: `To confirm`, checkout: `To confirm`, address: `109 Bienville Blvd, Dauphin Island, AL 36528`, phone: `(251) 861-2742`, tel: `+12518612742`,
      web: `https://www.townofdauphinisland.org/campground`, place: `dauphin`, email: `thecampground@townofdauphinisland.org`,
      reservations: [{ site: `Campground stay, 2 nights (no itemized breakdown)`, total: 162.24, paidNote: `Charged Sep 26, 2026` }],
      extraLinks: [{ label: `Campground guidelines`, url: `https://www.townofdauphinisland.org/campground-guidelines` }],
      sections: [
        { h: `What we have`, ul: [`A card-charge record of $162.24 for Dec 31–Jan 2 (2 nights). It lists no site numbers and no itemized hookup specification, and the Town's page says reservations are by phone only (no online or email booking).`, `Site numbers and hookups were NOT found in any source I could check; they are left to-confirm and not invented.`, `The Town's page says a two-night minimum payment is non-refundable and the balance is due on arrival; whether $162.24 is the full amount is to-confirm.`] },
        { h: `Arrival and contact`, ul: [`(251) 861-2742 is the official reservation and information number. Email: thecampground@townofdauphinisland.org (information only).`, `Gatehouse hours: Sun–Thu 7:00 AM–6:30 PM; Fri–Sat 7:00 AM–7:00 PM. Day 7 (Thu) is planned to arrive about {{arrive:7}}; confirm New Year's Eve and New Year's Day hours and obtain after-hours instructions if delayed.`, `Confirm check-in/out times, pet rules for the dogs, and the access route for both under-14-ft campers, and whether the two sites are together.`] },
        { h: `Basecamp`, ul: [`The Town lists access to a secluded beach, the Audubon Bird Sanctuary, and public boat launches; verify current access and pet restrictions.`, `Day 8 keeps the campers here. Check fort and ferry holiday operations before choosing Fort Gaines or Fort Morgan. Refuel before the early Day 9 return.`] }
      ],
      confirm: [`dauphinSites`, `dauphinHours`, `fortFerry`]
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
      id: `planesudz`, type: `Coin laundry`, name: `Plane Sudz Laundromat`, area: `Gulf Shores, AL (across Mobile Bay from Dauphin Island)`, days: [7, 8], near: `dauphin`,
      address: `15849 AL-180 (State Hwy 180 W, Unit C, Ft. Morgan Rd.), Gulf Shores, AL 36542`, phone: `(251) 224-1074`, tel: `+12512241074`, website: `https://laundromatgulfshores.com/`, email: `planesudz@gmail.com`,
      hours: `7:00 AM – 9:00 PM daily`, rating: `4.9 stars (15 reviews)`, ratingNote: `Per Aaron's screenshot and listings, Dec 1, 2026 (one directory showed 4.8 / 13 reviews in 2025).`,
      services: `Self-service / coin laundry, wash & fold, commercial laundry, pickup and delivery (from listings).`,
      ll: `30.252991,-87.753050`, plusCode: `763W+5Q Gulf Shores, Alabama`, placeId: `841592477504822`, mapQ: `Plane Sudz Laundromat, 15849 AL-180, Gulf Shores, AL 36542`,
      distance: { fromPlace: `dauphin`, ferryMi: 21, ferryMin: 60, aroundMi: 89, aroundMin: 130, note: `This is NOT next door to the campground. Via the Mobile Bay Ferry (Dauphin Island to Fort Morgan, about 40 minutes crossing) it is about {{path:services.planesudz.distance.ferryMi}} miles / {{durp:services.planesudz.distance.ferryMin}} of travel plus waiting for the next boat (winter boats every 90 minutes, Dauphin Island departures 8:00 AM–5:00 PM). Driving around Mobile Bay is about {{path:services.planesudz.distance.aroundMi}} miles / {{durp:services.planesudz.distance.aroundMin}} each way. Mapped by OSRM, Dec 1, 2026; ferry timetable per secondary sources.` },
      notVerified: `Prices, machine counts, and payment methods were not verified. A secondary source says the ferry does not run on Christmas Day or New Year's Day, so it may not run on Jan 1 (Day 8); ferry fares conflict between sources — confirm with the operator. Holiday hours are not confirmed. Washing at Tyler on Day 6 avoids the detour.`
    }
  ],

  groceryPlaces: ['unitedAmarillo', 'unitedCanyon'],
  helpfulNotes: [
    `Ice: Territory Route 66 RV Park office sells ice for $2.50 per bag; its bathrooms, showers, and laundry are inside the office building.`,
    `Propane: no propane refill locations have been researched or verified for this route. To confirm — Family B runs a propane heater.`,
    `Emergency: call 911. For campground help use the numbers on the Contacts page.`
  ],

  confirm: [
    { id: `cherokee`, text: `Cherokee Restaurant Christmas Day hours (published hours conflict between sources).` },
    { id: `territoryHours`, text: `Territory RV Park office/after-hours instructions for Christmas Day.` },
    { id: `d1xmas`, text: `Christmas Day operation of the Day 1 stops: Pilot #1225, Oasis Travel Plaza, Love's #727 and #205, and Cherokee Travel Plaza. Pilot and Love's pages list them open 24 hours and Google lists the Plaza open 24 hours; Oasis is on an Apple Maps listing only. None states a Christmas schedule. Backups: Love's #458 and TA #0137 at Strafford.` },
    { id: `d1rv`, text: `Trailer parking at Oasis (independent stop, unverified) and Love's #205 Oklahoma City (18 truck spaces, no RV parking listed); Pilot #1225 lists no RV lanes. Also the 193-mile Oasis to Love's #727 leg leaves only about 7 miles of Tacoma range.` },
    { id: `clintonFee`, text: `Clinton museum admission: Oklahoma Historical Society lists $10 adult; the City of Clinton page lists $7. Winter hours Tue–Sat 9–5 are consistent.` },
    { id: `unitedHours`, text: `United Supermarkets Amarillo Dec 26 holiday hours (regular hours listed 7 AM–11 PM). Also Route 66 museum / Canyon store holiday hours.` },
    { id: `hackberryLate`, text: `Hackberry late-arrival/gate instructions for a ~6:15–6:30 PM arrival.` },
    { id: `firewood`, text: `Firewood availability and Palo Duro fire/ban status.` },
    { id: `sandhillsHours`, text: `Sandhills Curiosity Shop hours (irregular / not published).` },
    { id: `d2timing`, text: `Day 2 timing: the locked schedule is tighter than the mapped legs plus stops (see the schedule check on Day 2).` },
    { id: `lighthouse`, text: `Lighthouse Trail conditions and dog rules.` },
    { id: `merusPass`, text: `Whether the MERUS vehicle pass for Area 300 access is covered, and whether the Dec 29 no-pass exception applies.` },
    { id: `bigPinesLate`, text: `Tyler State Park after-hours entry (gate code) for a ~5:30 PM arrival, and BP-306/BP-308 pad length and amperage.` },
    { id: `d5southfork`, text: `Southfork Ranch access and holiday conditions (optional stop).` },
    { id: `oilMuseum`, text: `East Texas Oil Museum Wed Dec 30 hours, admission, and parking.` },
    { id: `laundryHours`, text: `Laundromat holiday hours; prices, machine counts, and payment methods were not verified.` },
    { id: `dauphinHours`, text: `Dauphin Island Campground New Year's Eve / New Year's Day hours, check-in/out times, and pet rules.` },
    { id: `dauphinSites`, text: `Dauphin Island site numbers and hookups; whether $162.24 is the full balance.` },
    { id: `fortFerry`, text: `Fort Gaines / Fort Morgan and Mobile Bay Ferry holiday operations (ferry may not run Jan 1; fares conflict).` }
  ],

  dogs: {
    intro: `Aaron + Lisa: 1 large dog. Eric + Victoria: 2 German Shepherds.`,
    items: [
      `Day 2: dogs stay in the cars during the indoor Clinton museum stop (locked decision). Cadillac Ranch welcomes leashed dogs. Keep a temperature check on every car stop.`,
      `Palo Duro (Days 2–4): 6-foot leash; never left alone in a vehicle or tied up; not allowed in buildings (secondary source citing TPWD). Confirm Lighthouse Trail dog rules.`,
      `Territory RV Park: keep dogs leashed outside the campers and pick up after them.`,
      `Day 6: confirm a dog-safe temperature plan before leaving vehicles at the Oil Museum.`,
      `Dauphin Island: pet rules and beach restrictions to confirm.`,
      `Carry water for every dog on every drive day; walk dogs at each fuel stop.`
    ]
  },

  checklists: [
    { id: `break-camp`, name: `Break Camp Checklist`, docId: `1cdOw3bBvXijx8-fRtJvkU7vRWK_5pKgsv3T1AsoFdfQ`, edit: `https://docs.google.com/document/d/1cdOw3bBvXijx8-fRtJvkU7vRWK_5pKgsv3T1AsoFdfQ/edit` },
    { id: `leaving-home`, name: `Leaving Home Checklist`, docId: `1nFwyXPN-uJ1ZPcpvgWkvEatHyUbeSgCFAKr3aVDeiuk`, edit: `https://docs.google.com/document/d/1nFwyXPN-uJ1ZPcpvgWkvEatHyUbeSgCFAKr3aVDeiuk/edit` }
  ],

  trailsIntro: `Planned outing: Dec 28, 1:30–4:00 PM at MERUS Site 311. Use only routes approved by MERUS. East Rise (Area 300) access requires a 4WD vehicle and a 4WD vehicle park pass; confirm current route access, vehicle limits, and conditions with the park. MERUS guide estimates exclude transitions and conditions can change difficulty.`,
  trails: [
    { id: `merus-101`, name: `MERUS 101`, color: `Green`, level: `beginner`, rating: 3, mi: 4.5, min: 40, desc: `Runs most of the park's length, beginning with the Drop-In into the canyon and crossing Salt Fork Creek several times. Expect short ledges, steep short climbs and drops, and tight rocky steps.`, consider: `The Drop-In is a 21-degree rock, sand, and gravel descent. Rain can make the route slick and crossings wet or muddy.`, access: `Connects to Deep Creek, Northbound, Salt Fork Sections 1 and 2, Middle Earth, Huckleberry, Sagissor Blue and Black, 101 Loop Back, Carnage, and Back 40.`, imgs: [`merus-101-1`, `merus-101-2`, `merus-101-3`, `merus-101-4`] },
    { id: `landrys-landing`, name: `Landry's Landing`, color: `Green`, level: `beginner`, rating: 3, mi: 1, min: 15, desc: `Canyon-access descent from Camp Point toward MERUS 101 and the Drop In ridge, ending at an old cattle gate. The route sheet described it as one-way into the canyon while under construction.`, consider: `Drops up to 17 degrees and sharp turns, with soft trail edges and brush near the creek bed. Stay centered on the route.`, access: `Area 170 campsite on the south side of Camp Point Trail. No side trips listed; a canyon overlook follows the first descent.`, imgs: [`landrys-landing`, `landrys-landing-2`, `landrys-landing-3`, `landrys-landing-4`] },
    { id: `northbound`, name: `Northbound`, color: `Green`, level: `beginner`, rating: 3, mi: 1.5, min: 30, desc: `Scenic route through creek beds beside the canyon walls toward the back of the canyon, with native wildflowers, grasses, yucca, prickly pear, mesquite, cottonwood, western soapberry, and hackberry.`, consider: `Generally easy but requires 4-low; includes creek crossings, a few rocky climbs, and descents. Crossings are usually dry unless it is actively raining.`, access: `MERUS 101 near an open old gate; also accessible from Salt Fork Section 1, Tin Tin, and Kate the Great. Ends at shaded Meadows Campground.`, imgs: [`northbound-1`, `northbound-2`, `northbound-3`, `northbound-4`] },
    { id: `roundabout`, name: `Roundabout`, color: `Green`, level: `beginner`, rating: 3, mi: 0.5, min: 10, desc: `Scenic, tree-lined connector between Northbound and Tin Tin, with a creek crossing and panoramic canyon views. A beginner route suitable for a novice in a stock vehicle.`, consider: `A few descents and the creek crossing may challenge long-wheelbase vehicles with poor departure angles. The Tin Tin entrance/exit has soft sand that can be difficult to climb when dry.`, access: `From Tin Tin or Northbound. A good short-break route.`, imgs: [`roundabout-1`, `roundabout-2`, `roundabout-3`, `roundabout-4`] },
    { id: `spicy`, name: `Spicy`, color: `Green`, level: `beginner`, rating: 3, mi: 1, min: 30, desc: `Starts on MERUS 101 and climbs toward the Boulders hike trailhead, then follows arroyos along the park's eastern boundary with quick, tight turns. North-to-south travel is recommended because afternoon sun can be blinding.`, consider: `Still rated Green, but the tight turns demand attention and give beginners practice before harder Blue trails.`, access: `Starts and finishes on MERUS 101; the Boulders hike is an optional stop with views from the top.`, imgs: [`spicy-1`, `spicy-2`, `spicy-3`, `spicy-4`] },
    { id: `sidewinder`, name: `Sidewinder`, color: `Blue`, level: `intermediate`, rating: 5, mi: 1.54, min: 35, desc: `Runs along the canyon rim. From Park Road West it winds through mesquite brush with a mogul, tight turns, dips, and built-up hills; near MERUS 101 it descends steeply before a sharp turn into an incline with a two-foot wall.`, consider: `Tight turns and moguls challenge suspension. Longer-wheelbase vehicles may need three-point turns; assess the final descent and rock wall for your vehicle and experience. May also be run in reverse.`, access: `Left off Park Road West just past the V-notch, or begin from MERUS 101 in reverse.`, imgs: [`sidewinder`, `sidewinder-1`, `sidewinder-2`, `sidewinder-3`] },
    { id: `deep-creek`, name: `Deep Creek`, color: `Blue`, level: `intermediate`, rating: 4, mi: 1, min: 20, desc: `Narrow, rocky trail through a canyon riverbed with red sandstone and white Satin Spar Gypsum veins. Fragile cryptobiotic living soil covers the ground and rocks.`, consider: `Frequent small-to-medium rocks and narrow passages. Careful line choice and tire placement help avoid high-centering.`, access: `Enter from MERUS 101 and exit onto Salt Fork Section 2.`, imgs: [`deep-creek-1`, `deep-creek-2`, `deep-creek-3`, `deep-creek-4`] },
    { id: `the-chute`, name: `The Chute`, color: `Blue`, level: `intermediate`, rating: 4, mi: 1, min: 15, desc: `One-way descent into the north end of the canyon through two rock walls, followed by sharp turns to the canyon floor and a creek-bed run to Tin Tin.`, consider: `Starts with an immediate 22-degree descent. Soft dirt and soft edges; stay centered. Steep descents but no significant obstacles.`, access: `East side of Festival Hilltop camping area near the park entrance. Connects with Tin Tin near Kate the Great.`, imgs: [`the-chute-1`, `the-chute-2`, `the-chute-3`, `the-chute-4`] },
    { id: `salt-fork-2`, name: `Salt Fork Section 2`, color: `Blue`, level: `intermediate`, rating: 5, mi: 0.38, min: 15, desc: `Short creek-bed route along the historic Salt Fork, with medium rocks, multiple lines, and a dry waterfall feature.`, consider: `Line choices range from easy to difficult. Rocks, sand, and red clay make tire placement important; the creek bed can be dangerous in rain.`, access: `MERUS 101, Deep Creek, Lonesome Dove, and Salt Fork Sections 1 and 3.`, imgs: [`salt-fork-section-2-1`, `salt-fork-section-2-2`, `salt-fork-section-2-3`, `salt-fork-section-2-4`] }
  ],

  weatherLocations: {
    hinton: { label: `Hinton, Oklahoma`, lat: 35.5369521, lon: -98.3827146 },
    palo_duro: { label: `Palo Duro Canyon, Texas`, lat: 34.9670, lon: -101.6713 },
    merus: { label: `MERUS Site 311, Claude, Texas`, lat: 34.930048974379446, lon: -101.45786800902884 },
    tyler: { label: `Tyler State Park, Texas`, lat: 32.479733, lon: -95.3005328 },
    dauphin_island: { label: `Dauphin Island, Alabama`, lat: 30.2550, lon: -88.1100 },
    evansville: { label: `Evansville, Indiana`, lat: 38.0406412, lon: -87.5406968 }
  }
};
