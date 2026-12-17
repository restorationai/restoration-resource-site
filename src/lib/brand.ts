// Brand config — hydrated at scaffold time by build_site.py from
// plan-input.json and the client record. All {{TOKENS}} are replaced
// by the scaffold step; this file should not be hand-edited after that.

export const brand = {
  slug: "restoration-resource",
  displayName: "Restoration Resource",
  shortName: "Restoration Resource",
  legalName: "Restoration Resource",
  // Registered DBA / trade name — filled by rename_site_sync.py the moment
  // the state approves the client's DBA filing (empty until then). When set,
  // the footer carries the "[legal] doing business as [DBA]" line and schema
  // declares it as the business name, so Google/BrightLocal find the new
  // name corroborated on the site before and during the GBP rename.
  dbaName: "Restoration Resource - 24/7 Emergency Plumbing, Water, Mold & Fire Damage Restoration",
  // THE BUSINESS NAME every name block prints (Santino 2026-12-06,
  // scripts/site_name_match.py): Google's public name for the main profile,
  // or the full new name once the rename switched the site. Read through
  // src/lib/siteName.ts googleNameOr(). Empty = each block's older field.
  googleName: "Restoration Resource - 24/7 Emergency Plumbing, Water, Mold & Fire Damage Restoration",
  // Brand name as text beside the header logo (Santino 2026-11-21): set
  // ONLY by the rename flow (header_name_rollout.py) from the Citations
  // Building stage on. false = logo only.
  headerName: true,
  domain: "restorationresource365.com",
  canonicalUrl: "https://restorationresource365.com",
  phone: "(509) 528-1166",
  phoneRaw: "+15095281166",
  hideMobileHeaderCall: false,
  // A2P/SMS-registration legal entity. When set, the estimate forms render
  // the carrier-compliant consent checkbox naming this entity (exact wording
  // matters to reviewers — do not paraphrase). Empty = generic consent only.
  smsConsentEntity: "",
  // Sitewide call-tracking number (2026-08-24). When BOTH fields are set,
  // a tiny inline script in BaseLayout swaps every visible phone mention
  // and tel: link to this number AFTER the page renders. The HTML source,
  // the JSON-LD in schema.ts, and anything crawlers/citation-checkers read
  // keep the canonical NAP number above — humans dial the tracked line,
  // Google sees consistent NAP. Empty = feature off (default at scaffold;
  // filled by the call-tracking provisioning step).
  trackingPhone: "(509) 461-8940",
  trackingPhoneRaw: "+15094618940",
  email: "logan@restorationresource365.com",
  hours: "24/7",
  // AVAILABILITY 24/7 (Santino 2026-11-21, scripts/availability.py): calls are
  // answered 24/7 (the AI receptionist), every trade, default true; false only
  // when the client said not to. Separate from the emergency-SERVICE rule
  // (emergency_policy.py, the `hours` gate above). openingHoursSpec = the
  // schema hours (scripts/schema_hours.py): 24/7 when available, else the
  // real Google hours, else none.
  available247: true,
  openingHoursSpec: [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "00:00", "closes": "23:59"}] as { days: string[]; opens: string; closes: string }[],
  foundedYear: "",
  primaryCity: "Pasco",
  primaryState: "WA",
  // SERVICE REGION (Santino 2026-11-19): multi-metro clients name the region
  // on every region-wide surface (see src/lib/region.ts); city pages and the
  // address/NAP keep the city. Empty = one-metro client, city wording.
  serviceRegion: "Pasco, WA & the Tri-Cities",
  serviceRegionDetail: "Kennewick, Richland, West Richland, Benton City, Connell, Prosser, Grandview",
  // primaryCity/primaryState = the #1 MARKETING city (headlines, coverage
  // copy). addressCity/addressState = where the business PHYSICALLY is.
  // They are usually the same and often diverge (DISS: Farrell PA office,
  // Youngstown OH target) — only the address pair may go in a PostalAddress.
  addressCity: "Pasco",
  addressState: "WA",
  streetAddress: "3003 N Capitol Ave",
  postalCode: "99301",
  lat: "46.2583389",
  lng: "-119.078755",
  placeId: "ChIJK2yX91k7z4YR5GrxBvlpClU",
  googleCid: "",
  imagesBase: "https://images.restorationresource365.com",
  googleMapsApiKey: "",
  // Analytics — set post-scaffold (scripts/analytics_set.py / create_ga4.py); no-op if empty
  ga4MeasurementId: "G-YEBFT8B01W",
  clarityProjectId: "zmcj8ozvfq",
  logoUrl: "/images/logo.png",
  licenseNumbers: ["RESTORL764CE"] as string[],
  licenseAuthority: "",
  // State license-verification page — the footer links the license number here.
  licenseLookupUrl: "https://secure.lni.wa.gov/verify/",
  licenseType: "",
  // Operator-confirmed "licensed & insured" attestation from plan-input.json —
  // lets the TrustStrip show the badge before a license number is on file.
  licensedInsuredAttested: true as boolean,
  certifications: [] as string[],
  trustBadges: ["Licensed & Insured", "24/7 Emergency Service", "Locally Owned & Operated"] as string[],
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/3928160660e279fe9e56.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/ed3c21dab2ee8af4640b.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/19a85f5c6ac32bb23f35.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/743d1d0f0a7bfd1096f4.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/1edcf9a6975a720e228d.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/6d19bbf6e9edb1b4c3f7.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/91b05d98a0470b3998ac.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/f24082182abfe229b15a.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/f83d079411dce8bd9f49.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/ddecefcc865357814405.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/6e41cdcff9e4b8c76d30.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/377374642e0831043f8e.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/574e55dbb844a137cfcb.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/7d1895612d27765f3a83.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/4a238535b8758a6680ae.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/61735a4f7af7073fe833.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/2417015e8568df689718.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/c73861e240209d62324d.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/a9b389f11ab6c2f6ae60.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/700529f210feb9c43c74.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/bb46b5003fce6fc12660.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/fedb784a674c770bc6de.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/b2be06befb50e95ec3eb.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1790805304013/site-gallery/cdf7862e9d4ab628c6f4.jpg"] as string[],
  sameAsUrls: ["https://www.facebook.com/RestorationResource", "https://www.instagram.com/restorationresource/", "https://maps.google.com/maps?cid=6127826761275239140", "https://www.yelp.com/biz/restoration-resource-pasco", "https://homeguide.com/wa/pasco/water-damage-restoration/restoration-resource---24-7-emergency-plumbing--water--mold---fire-damage-restoration-HNYy0sBo9"] as string[],
  credentials: [{"name": "Contractor License", "kind": "license", "number": "RESTORL764CE", "state": "WA", "url": "https://secure.lni.wa.gov/verify/", "holder": "company"}] as { name: string; kind: string; number?: string; authority?: string; url?: string; since?: string; state?: string; holder?: string; course?: string }[],
  credentialsLine: [{"text": "Licensed in WA (#RESTORL764CE)"}] as { text: string; url?: string }[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "5.0",
  gbpReviewCount: "47",
  gbpReviews: [
    { author: "Donna", rating: 5, text: "Logan and his Tri-Cities team are amazing with their flood cleanup. Professional, timely, reliable. Thank you for your service!", when: "October 2026" },
    { author: "Brennen", rating: 5, text: "They were so helpful throughout the whole water damage process in Kennewick Wa! They were quick, professional, and made a stressful situation so much easier. We really appreciate all their help!", when: "October 2026" },
    { author: "Kip", rating: 5, text: "Great service! Easy to work with, and would definitely let him do my house again.", when: "October 2026" },
    { author: "Ryker", rating: 5, text: "I would definitely recommend Logan at Restoration Resource. A supply line under our kitchen sink broke and caused water to spread into the cabinet, flooring, and part of the adjacent wall. Logan responded quickly, explained what needed to be done, and immediately got to work. He was…", when: "October 2026" },
    { author: "Parker", rating: 5, text: "Logan is a knowledgeable restoration professional with great customer service. Would recommend Restoration Resource to anyone!", when: "October 2026" },
    { author: "Raeanne", rating: 5, text: "I had a great experience working with this company, Logan in particular. I needed their services to fulfill a real estate contract obligation in Richland, Wa. They were professional, responsive, and timely throughout the entire process. The work was completed within a short timeframe, which was…", when: "September 2026" },
  ] as { author: string; rating: number; text: string; when: string }[],
  tagline: "24/7 restoration services in Pasco, WA.",
  // optional custom insurance positioning line (Hero renders only when set)
  insuranceTrustLine: "",
  ctaLabel: "24/7 Emergency Line",
  // Vertical trade-identity copy — resolved at scaffold time from
  // templates/{vertical}/vertical-tokens.json (see scripts/verticals.py).
  // Components must use these instead of hardcoding a trade phrase.
  // vertical gates layout too: restoration is call-first, so the homepage
  // hero renders NO estimate form there (Santino 2026-09-11).
  vertical: "restoration",
  tradeNoun: "restoration",
  specialistPhrase: "Damage Restoration Specialists",
  announcementSuffix: "24/7 Emergency Response",
  homeAboutBlurb: "Restoration Resource  serves Pasco and the surrounding WA area with professional damage restoration for homes and businesses. From the first emergency call to the final walkthrough, our team manages the entire recovery, and we answer the phone 24/7, so help is on the way the moment something goes wrong.",
} as const;

export const entityId = `${brand.canonicalUrl}/#identity`;
