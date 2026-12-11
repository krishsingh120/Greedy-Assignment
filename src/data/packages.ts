export interface PackageTier {
  id: string;
  name: string;
  badge?: string;
  description: string;
  priceDisplay: string;
  priceNumeric: number;
  currency: string;
  inclusions: string[];
}

export interface SkydivingPackage {
  id: string;
  slug: string;
  category: "tandem" | "course";
  title: string;
  shortTitle: string;
  destination: string;
  country: string;
  countryFlagUrl: string;
  dropzone: string;
  duration: string;
  altitude: string;
  freefallDuration?: string;
  difficulty: string;
  startingPriceDisplay: string;
  homepageSummaryNote?: string;
  description: string;
  photoUrl: string;
  photoAlt: string;
  galleryPhotos: string[];
  videoUrl?: string;
  videoPosterUrl?: string;
  included: string[];
  notIncluded: string[];
  highlights: string[];
  itinerary: { step: string; title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
  tiers: PackageTier[];
}

export const DESTINATIONS = [
  {
    id: "pattaya",
    name: "Pattaya",
    country: "Thailand",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/1x1/th.svg",
    imageUrl: "https://images.unsplash.com/photo-1644902617098-45abe72a7445",
    imageAlt: "The carved wooden Sanctuary of Truth temple in Pattaya",
    altitude: "13,000 ft",
    startingFrom: "฿9,500",
    comingSoon: false,
  },
  {
    id: "nepal",
    name: "Nepal",
    country: "Nepal",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/1x1/np.svg",
    imageUrl: "https://images.unsplash.com/photo-1582466520428-6241f6cae6a9",
    imageAlt: "The snow-capped Machapuchare peak above Pokhara, Nepal",
    altitude: "10,000 ft",
    startingFrom: "US$400",
    comingSoon: false,
  },
  {
    id: "mount-abu",
    name: "Mount Abu",
    country: "India",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/1x1/in.svg",
    imageUrl: "https://images.unsplash.com/photo-1630825828191-6f14ad0b84b8",
    imageAlt: "Nakki Lake and the hills of Mount Abu",
    altitude: "10,000 ft",
    startingFrom: "₹29,999",
    comingSoon: false,
  },
  {
    id: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/1x1/ae.svg",
    imageUrl: "https://images.unsplash.com/photo-1640968272493-8bc83db2cf41",
    imageAlt: "A tandem skydiver in freefall above Palm Jumeirah, Dubai",
    altitude: "13,000 ft",
    startingFrom: "AED 2,199",
    comingSoon: false,
  },
  {
    id: "indonesia",
    name: "Indonesia",
    country: "Indonesia",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/1x1/id.svg",
    imageUrl: "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
    imageAlt: "A multi-tiered Balinese temple reflected in a calm lake in Bali, Indonesia",
    altitude: undefined,
    startingFrom: undefined,
    comingSoon: true,
  },
  {
    id: "russia",
    name: "Russia",
    country: "Russia",
    flagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/1x1/ru.svg",
    imageUrl: "https://images.unsplash.com/photo-1520106212299-d99c443e4568",
    imageAlt: "Colorful domes and snow in Russia",
    altitude: undefined,
    startingFrom: undefined,
    comingSoon: true,
  },
] as const;

export const SKYDIVING_PACKAGES: SkydivingPackage[] = [
  {
    id: "palm-tandem-skydive-dubai",
    slug: "/destinations/dubai/palm-tandem-skydive-dubai",
    category: "tandem",
    title: "Palm Tandem Skydive",
    shortTitle: "Palm Tandem Skydive",
    destination: "Dubai",
    country: "United Arab Emirates",
    countryFlagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/ae.svg",
    dropzone: "Palm Dropzone, Dubai",
    duration: "4 hours",
    altitude: "13,000 ft",
    difficulty: "First-timer friendly (no experience required)",
    startingPriceDisplay: "AED 2,749",
    homepageSummaryNote:
      "The Dubai destination card notes 'From AED 2,199', while the listed Photos & Video package on the Palm Dropzone page is AED 2,749 per person.",
    description:
      "See Palm Jumeirah from freefall on a tandem skydive with an instructor. The Photos & Video package brings together the jump, photographs, and a 3-minute edited film of the experience.",
    photoUrl: "https://v2studio.greedyadventures.com/api/public/media/c3792264-83ad-49ca-9124-ff64156dbbc6",
    photoAlt: "A tandem pair in freefall directly above Palm Jumeirah",
    galleryPhotos: [
      "https://v2studio.greedyadventures.com/api/public/media/c3792264-83ad-49ca-9124-ff64156dbbc6",
      "https://v2studio.greedyadventures.com/api/public/media/16deaa05-0704-4eb5-a7da-5de92c83fb46",
      "https://v2studio.greedyadventures.com/api/public/media/1d03dbdc-194d-4fe2-837f-fccfa2b1a997",
      "https://v2studio.greedyadventures.com/api/public/media/342508d9-1e37-4d99-98ea-9723a414ba5d",
    ],
    included: [
      "Tandem instructor and equipment",
      "Skydive photographs",
      "3-minute edited video",
      "Insurance",
    ],
    notIncluded: [],
    highlights: [
      "The Palm shrinks below you",
      "One step, then nothing",
      "The rush of freefall",
      "Arms wide over the Palm",
      "Floating down to the skyline",
    ],
    itinerary: [
      {
        step: "Step 1",
        title: "Gear up",
        detail:
          "Store phones and cameras in the lockers, then get fitted with a harness and checked by your instructor.",
      },
      {
        step: "Step 2",
        title: "Fly up",
        detail:
          "Board with your instructor, fasten your belt and sit beside them as the plane climbs over the Palm.",
      },
      {
        step: "Step 3",
        title: "Jump",
        detail:
          "In the door, hold your harness and keep your head back. On 'ready, set, go' you leave the plane together.",
      },
      {
        step: "Step 4",
        title: "Freefall",
        detail:
          "Arch with hips forward and head up, then arms out after the tap on the shoulder. Smile for the camera flyer.",
      },
      {
        step: "Step 5",
        title: "Land",
        detail:
          "The parachute opens at about 5,500 ft. Lift your legs for landing and keep them up until you stop.",
      },
    ],
    faqs: [
      {
        question: "Is tandem suitable for beginners?",
        answer: "Yes. You jump attached to an instructor who manages deployment and landing.",
      },
      {
        question: "How long does the experience take?",
        answer:
          "The experience takes 4 hours. Your reservation time is check-in time; weather can extend the visit.",
      },
      {
        question: "What weight and BMI limits apply?",
        answer:
          "Women: up to 90 kg and BMI 27.5. Men: up to 100 kg and BMI 30. Measurements include clothing and shoes.",
      },
      {
        question: "What documents should I bring?",
        answer:
          "Bring government photo identification. The operator also requires medical clearance in specified circumstances; review its requirements before booking.",
      },
      {
        question: "What should I wear?",
        answer:
          "Choose athletic clothing and lace-up sports shoes. Check the operator's clothing restrictions before travelling.",
      },
      {
        question: "Can I wear prescription eyewear?",
        answer: "Yes. Protective goggles accommodate glasses or contact lenses.",
      },
      {
        question: "When will photos and video arrive?",
        answer: "The operator normally emails standard photos and video within 48 hours.",
      },
      {
        question: "Can weather affect my jump?",
        answer:
          "Yes. Visibility, rain or wind can delay or stop operations; keep your itinerary flexible.",
      },
    ],
    tiers: [
      {
        id: "dubai-photos-video",
        name: "Photos & Video",
        description: "Tandem jump over the Palm with photos and video.",
        priceDisplay: "AED 2,749",
        priceNumeric: 2749,
        currency: "AED",
        inclusions: [
          "Tandem instructor and equipment",
          "Skydive photographs",
          "3-minute edited video",
          "Insurance",
        ],
      },
    ],
  },
  {
    id: "sea-view-tandem-skydive-pattaya",
    slug: "/destinations/pattaya/sea-view-tandem-skydive-pattaya",
    category: "tandem",
    title: "Sea View Tandem Skydive – Pattaya",
    shortTitle: "Sea View Tandem Skydive",
    destination: "Pattaya",
    country: "Thailand",
    countryFlagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/th.svg",
    dropzone: "Dropzone Thailand, Pattaya / Rayong",
    duration: "4-5 hours",
    altitude: "13,000 ft",
    freefallDuration: "60s freefall",
    difficulty: "Easy — No prior experience",
    startingPriceDisplay: "฿9,500",
    description:
      "Climb above the Pattaya coastline and take the leap with your tandem instructor from approximately 13,000 ft for around 60 seconds of freefall with sweeping views of the Gulf of Thailand.",
    photoUrl: "https://v2studio.greedyadventures.com/api/public/media/712ce8e8-5a4a-49db-9dbb-bdcfa8193b9c",
    photoAlt: "Tandem skydiver jumping above the Pattaya coastline and Gulf of Thailand",
    galleryPhotos: [
      "https://v2studio.greedyadventures.com/api/public/media/712ce8e8-5a4a-49db-9dbb-bdcfa8193b9c",
      "https://v2studio.greedyadventures.com/api/public/media/0142c002-5eea-41f5-99fd-ff76baced49f",
      "https://v2studio.greedyadventures.com/api/public/media/206cf36c-d200-436b-ada5-09900b0845a0",
      "https://v2studio.greedyadventures.com/api/public/media/28e0ebaa-f816-4ee7-90bf-96f3498dd94e",
    ],
    videoUrl: "https://greedyadventures.com/media/reels/thailand_tandem2.mp4",
    videoPosterUrl: "https://greedyadventures.com/media/reels/thailand_tandem2.jpg",
    included: [
      "Tandem jump and instructor support",
      "Safety briefing and aircraft ascent",
      "Certificate",
    ],
    notIncluded: [
      "Media coverage outside your selected package",
      "Optional Bangkok pickup",
    ],
    highlights: [
      "Watch the Gulf of Thailand turn turquoise beneath you",
      "That first step out into open sky",
      "Sixty seconds of pure, grinning freedom",
      "Feet on the grass, heart still up there",
    ],
    itinerary: [
      {
        step: "Step 1",
        title: "Arrival and check-in",
        detail: "Arrive at the dropzone, meet the team and complete check-in. Bring your photo ID for registration.",
      },
      {
        step: "Step 2",
        title: "Safety briefing and gear fitting",
        detail: "Meet your tandem instructor for the safety briefing and harness fitting before boarding.",
      },
      {
        step: "Step 3",
        title: "Pre-jump interview",
        detail: "Capture the excitement before your jump with a short on-camera interview at the dropzone.",
      },
      {
        step: "Step 4",
        title: "Boarding and the climb",
        detail: "Board the aircraft with your instructor and climb to jump altitude above the Pattaya / Rayong coastline.",
      },
      {
        step: "Step 5",
        title: "Exit and freefall",
        detail: "Exit the aircraft attached to your tandem instructor and experience freefall with views over the Gulf of Thailand.",
      },
      {
        step: "Step 6",
        title: "Canopy flight and landing",
        detail: "After the parachute opens, enjoy the canopy flight with your instructor and return to the dropzone for landing.",
      },
    ],
    faqs: [
      {
        question: "Where does the activity take place?",
        answer: "The experience takes place with Dropzone Thailand in the Pattaya / Rayong area of Thailand.",
      },
      {
        question: "Which package should I choose?",
        answer:
          "Choose ECO for the tandem jump and certificate, Deluxe to add handycam video, or VIP for handycam and personal-cameraman video, photos and an edited video.",
      },
      {
        question: "Is Bangkok pickup available?",
        answer:
          "Bangkok pickup can be requested. Dropzone Thailand will contact you to confirm the transfer arrangements and quote the additional cost.",
      },
    ],
    tiers: [
      {
        id: "pattaya-eco",
        name: "ECO",
        description: "The standard tandem skydive with an instructor over the Gulf of Thailand. No video.",
        priceDisplay: "฿9,500",
        priceNumeric: 9500,
        currency: "THB",
        inclusions: ["Tandem jump from 13,000 feet", "Certificate", "Insurance"],
      },
      {
        id: "pattaya-deluxe",
        name: "Deluxe",
        description: "The tandem skydive experience with handycam video coverage.",
        priceDisplay: "฿12,500",
        priceNumeric: 12500,
        currency: "THB",
        inclusions: ["Tandem jump from 13,000 feet", "Handycam video", "Certificate", "Insurance"],
      },
      {
        id: "pattaya-vip",
        name: "VIP",
        description:
          "Tandem skydive from 13,000 ft with handycam and personal-cameraman coverage, photos and an edited video.",
        priceDisplay: "฿14,000",
        priceNumeric: 14000,
        currency: "THB",
        inclusions: [
          "Tandem jump from 13,000 feet",
          "Handycam video",
          "Video from the cameraman",
          "Photos and Edited Video",
          "Personal cameraman",
          "Certificate",
          "Insurance",
        ],
      },
      {
        id: "pattaya-double-cameraman",
        name: "Double Cameraman",
        description:
          "Tandem skydive from 13,000 ft with two personal cameramen filming you from different angles, plus handycam video, photos and an edited video.",
        priceDisplay: "฿20,000",
        priceNumeric: 20000,
        currency: "THB",
        inclusions: [
          "Tandem jump from 13,000 feet",
          "Handycam video",
          "Two personal cameramen",
          "Video from both cameramen",
          "Photos and Edited Video",
          "Certificate",
          "Insurance",
        ],
      },
    ],
  },
  {
    id: "mount-abu-tandem-skydiving",
    slug: "/destinations/mount-abu/mount-abu-tandem-skydiving",
    category: "tandem",
    title: "Tandem Skydive — Mount Abu, Rajasthan",
    shortTitle: "Mount Abu Tandem Skydive",
    destination: "Mount Abu",
    country: "India",
    countryFlagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/in.svg",
    dropzone: "Mount Abu / Abu Road, Rajasthan",
    duration: "3–4 hours",
    altitude: "About 10,000 ft",
    freefallDuration: "~30s freefall",
    difficulty: "First-timer friendly (age 12+, no experience needed)",
    startingPriceDisplay: "₹35,400",
    homepageSummaryNote:
      "The Mount Abu destination card notes 'From ₹29,999', while the two published packages on the booking page are Handycam Video (₹35,400) and Outside Cameraman (₹47,200).",
    description:
      "Experience a tandem skydive above the Aravalli landscape at Abu Road, near Mount Abu. Choose instructor handcam video or a separate outside cameraman, with the briefing, equipment and tandem jump included.",
    photoUrl: "https://v2studio.greedyadventures.com/api/public/media/f6240ed8-204e-4df2-989d-34694b2378e6",
    photoAlt: "Tandem skydiver and instructor exiting an aircraft above Mount Abu",
    galleryPhotos: [
      "https://v2studio.greedyadventures.com/api/public/media/f6240ed8-204e-4df2-989d-34694b2378e6",
      "https://v2studio.greedyadventures.com/api/public/media/07221341-2d40-4dee-a829-97a3dd4f242e",
      "https://v2studio.greedyadventures.com/api/public/media/15a4a810-7c34-4f39-a81a-1b005325256c",
      "https://v2studio.greedyadventures.com/api/public/media/1e92730f-30c2-4fb3-a044-2c7464573fb2",
    ],
    videoUrl: "https://greedyadventures.com/media/reels/india_tandem2.mp4",
    videoPosterUrl: "https://greedyadventures.com/media/reels/india_tandem2.jpg",
    included: [
      "Safety briefing and equipment",
      "Tandem instructor",
      "Freefall, parachute descent and landing",
      "First-jump certificate",
    ],
    notIncluded: ["Participant insurance"],
    highlights: [
      "And just like that, you're airborne",
      "Falling above the clouds",
      "Chasing the sunset",
      "Pure, wide-open freedom",
      "The valley beneath your feet",
    ],
    itinerary: [
      {
        step: "Step 1",
        title: "Arrival and check-in",
        detail: "Check in at the dropzone with your government ID or passport, booking confirmation and completed waivers.",
      },
      {
        step: "Step 2",
        title: "Safety briefing and equipment",
        detail: "Meet your tandem instructor for the safety briefing, then have your harness and equipment fitted and checked.",
      },
      {
        step: "Step 3",
        title: "Flight to altitude",
        detail: "Board the GippsAero GA8 Airvan with your instructor for the climb to jump altitude.",
      },
      {
        step: "Step 4",
        title: "Freefall and parachute descent",
        detail: "Exit attached to your tandem instructor, experience the freefall, then descend under the parachute.",
      },
      {
        step: "Step 5",
        title: "Canopy flight and landing",
        detail: "Fly under the parachute with your instructor and land back at the Mount Abu dropzone.",
      },
    ],
    faqs: [
      {
        question: "Do beginners need experience or training?",
        answer: "No experience is needed. An instructor guides the tandem jump after a briefing.",
      },
      {
        question: "How high is the jump?",
        answer: "The advertised altitude is approximately 10,000 feet above ground.",
      },
      {
        question: "How long does freefall last?",
        answer: "Expect roughly 30 seconds before the parachute descent.",
      },
      {
        question: "How long does the experience take?",
        answer: "The experience takes 3–4 hours for briefing, the flight, jump and post-jump activities.",
      },
      {
        question: "What weight limits and surcharges apply?",
        answer: "Maximum weight is 113 kg. Weight surcharges apply to participants in the 95–104 kg and 105–113 kg bands.",
      },
      {
        question: "May I take a phone or camera?",
        answer: "Personal recording devices cannot accompany you on the jump; choose the package filming option.",
      },
      {
        question: "Can family watch?",
        answer: "Yes. Accompanying guests can watch from the viewing area.",
      },
      {
        question: "What is the minimum age?",
        answer: "The tandem page states 12+, with parental or guardian consent for ages 12–17.",
      },
      {
        question: "What should I bring?",
        answer: "Bring government ID or a passport, booking confirmation and required waivers.",
      },
      {
        question: "What should I wear?",
        answer: "Wear sports clothing and closed shoes; avoid loose accessories.",
      },
      {
        question: "Is insurance supplied?",
        answer: "The operator does not provide skydiving insurance; check suitable cover independently.",
      },
      {
        question: "What happens during bad weather?",
        answer: "The tandem page offers weather rescheduling without an additional jump charge.",
      },
    ],
    tiers: [
      {
        id: "mount-abu-handycam",
        name: "Handycam Video",
        description: "Tandem jump with instructor-recorded video.",
        priceDisplay: "₹35,400",
        priceNumeric: 35400,
        currency: "INR",
        inclusions: [
          "Safety briefing and equipment",
          "Tandem instructor",
          "Freefall, parachute descent and landing",
          "First-jump certificate",
          "Handcam video recording",
        ],
      },
      {
        id: "mount-abu-cameraman",
        name: "Outside Cameraman",
        description: "Tandem jump filmed by a separate cameraman.",
        priceDisplay: "₹47,200",
        priceNumeric: 47200,
        currency: "INR",
        inclusions: [
          "Safety briefing and equipment",
          "Tandem instructor",
          "Freefall, parachute descent and landing",
          "First-jump certificate",
          "Outside cameraman coverage",
        ],
      },
    ],
  },
  {
    id: "tandem-skydive-pokhara-nepal",
    slug: "/destinations/nepal/tandem-skydive-pokhara-nepal",
    category: "tandem",
    title: "Tandem Skydive — Pokhara, Nepal",
    shortTitle: "Pokhara Tandem Skydive",
    destination: "Nepal",
    country: "Nepal",
    countryFlagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/np.svg",
    dropzone: "Pame Dropzone, Pokhara (Annapurna and Phewa Lake)",
    duration: "3 hours",
    altitude: "13,000 ft, as advertised",
    freefallDuration: "~50s freefall",
    difficulty: "First-timer friendly (no prior experience necessary)",
    startingPriceDisplay: "$750",
    homepageSummaryNote:
      "The Nepal destination card lists 'From US$400' (10,000 ft), while the Pokhara tandem booking page offers Deluxe ($750), VIP ($900), and Platinum ($1,200) at 13,000 ft.",
    description:
      "Skydive above Pokhara with views of Phewa Lake and the Annapurna range. Choose a tandem filming package, with an instructor, equipment and return transfers within Pokhara included in the published vendor offer.",
    photoUrl: "https://v2studio.greedyadventures.com/api/public/media/82db9a6f-c4ee-4dd8-b228-fb02614a97a7",
    photoAlt: "Tandem pair exiting a red helicopter above the Pokhara valley with snow-covered mountains",
    galleryPhotos: [
      "https://v2studio.greedyadventures.com/api/public/media/82db9a6f-c4ee-4dd8-b228-fb02614a97a7",
      "https://v2studio.greedyadventures.com/api/public/media/1ebab7a3-ee92-4ec9-a5ed-7e135bf18b94",
      "https://v2studio.greedyadventures.com/api/public/media/257b23c8-7fe9-479c-aa1c-d5d9abdf8c8b",
      "https://v2studio.greedyadventures.com/api/public/media/36e4c3b6-2540-4012-ab7f-b0602a4f3dd2",
    ],
    included: [
      "Return transfer within Pokhara valley",
      "Safety equipment and tandem instructor",
      "Briefing and harness fitting",
      "Aircraft, dropzone and landing fees",
      "Travel/adventure sports insurance, as advertised",
    ],
    notIncluded: [
      "Accommodation and meals",
      "Transport to Pokhara",
      "Personal expenses and tips",
      "Any later reschedule fee, subject to confirmed terms",
    ],
    highlights: [
      "The world drops away",
      "Fifty seconds of pure rush",
      "Eye to eye with the Himalayas",
      "A grin you can't wipe off",
      "Then, sudden silence",
    ],
    itinerary: [
      {
        step: "Step 1",
        title: "Pickup and check in",
        detail: "A van collects you from your Pokhara hotel and drives you to the Pame dropzone. Paperwork, the waiver and a weigh-in, then meet your instructors.",
      },
      {
        step: "Step 2",
        title: "Briefing and harness",
        detail: "About twenty minutes on body position, the exit and the landing. Your instructor then fits your harness.",
      },
      {
        step: "Step 3",
        title: "Board and climb",
        detail: "Board with your instructor and climb over Phewa Lake, with the Annapurna range filling the window.",
      },
      {
        step: "Step 4",
        title: "Exit and freefall",
        detail: "The door opens at 13,000 ft. About fifty seconds of freefall, with the Himalayas in front of you.",
      },
      {
        step: "Step 5",
        title: "Canopy and landing",
        detail: "About six minutes under the parachute, then a landing at the dropzone. Your footage and certificate are handed over before the drive back.",
      },
    ],
    faqs: [
      {
        question: "Is prior experience necessary?",
        answer: "No. Your instructor manages the jump after a briefing of about twenty minutes.",
      },
      {
        question: "What is the weight limit?",
        answer: "The operator states 95 kg including clothing. Contact it before booking if you are close to this limit.",
      },
      {
        question: "Are hotel transfers included?",
        answer: "All packages include return transfers within Pokhara valley. Guests outside the valley meet at the dropzone.",
      },
      {
        question: "How long does the outing take?",
        answer: "The outing takes 3 hours, including hotel transfers.",
      },
      {
        question: "What should I wear?",
        answer: "Wear lace-up trainers, trousers and a light layer; leave loose valuables behind.",
      },
      {
        question: "Can I wear glasses or contacts?",
        answer: "Yes. Goggles fit over glasses; contact lenses are also accepted.",
      },
      {
        question: "May friends or family watch?",
        answer: "Yes. Let the operator know beforehand so it can consider transport space.",
      },
      {
        question: "How do the filming tiers differ?",
        answer: "Deluxe uses handcam; VIP adds one camera flyer; Platinum adds a second and first-slot priority.",
      },
      {
        question: "When is footage delivered?",
        answer: "Handcam files are supplied before departure. VIP and Platinum edited reels normally arrive by download in two to three days.",
      },
      {
        question: "Can weather change the plan?",
        answer: "Yes. The chief instructor decides whether conditions permit jumping and the operator sends updates by WhatsApp.",
      },
    ],
    tiers: [
      {
        id: "nepal-deluxe",
        name: "Deluxe",
        description: "Instructor handcam coverage.",
        priceDisplay: "$750",
        priceNumeric: 750,
        currency: "USD",
        inclusions: [
          "Tandem jump from 13,000 ft",
          "Instructor handcam video",
          "Hotel pickup and drop in Pokhara",
          "Jump Certificate",
          "Insurance",
        ],
      },
      {
        id: "nepal-vip",
        name: "VIP",
        badge: "Most booked",
        description: "Handcam plus one dedicated camera flyer and an edited reel.",
        priceDisplay: "$900",
        priceNumeric: 900,
        currency: "USD",
        inclusions: [
          "Tandem jump from 13,000 ft",
          "Instructor handcam video",
          "Hotel pickup and drop in Pokhara",
          "Jump Certificate",
          "Insurance",
          "One dedicated cameraman",
          "Edited highlight reel with music",
        ],
      },
      {
        id: "nepal-platinum",
        name: "Platinum",
        description: "Handcam plus two camera flyers, edited footage and first-slot priority.",
        priceDisplay: "$1,200",
        priceNumeric: 1200,
        currency: "USD",
        inclusions: [
          "Tandem jump from 13,000 ft",
          "Instructor handcam video",
          "Hotel pickup and drop in Pokhara",
          "Jump Certificate",
          "Insurance",
          "Two dedicated cameramen",
          "Edited highlight reel with music",
          "First slot of the day",
          "Multi angle and aerial footage",
        ],
      },
    ],
  },
  {
    id: "aff-course-pattaya",
    slug: "/destinations/pattaya/aff-course-pattaya",
    category: "course",
    title: "AFF Course",
    shortTitle: "AFF Course (Pattaya)",
    destination: "Pattaya",
    country: "Thailand",
    countryFlagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/th.svg",
    dropzone: "Pattaya, Thailand",
    duration: "8 days",
    altitude: "13,000 ft",
    difficulty: "Easy — Beginner student skydivers",
    startingPriceDisplay: "฿85,800",
    description:
      "Start your student skydiving journey with the Accelerated Freefall course in Pattaya, Thailand. Begin with ground training, then progress through AFF levels 1–7 with instructor-led jumps, briefings and feedback. Plan around 8 days and allow extra time for weather.",
    photoUrl: "https://v2studio.greedyadventures.com/api/public/media/d28150b3-a99f-48ba-986d-5d1def03691e",
    photoAlt: "A student skydiver in freefall with two instructors above the Pattaya coastline",
    galleryPhotos: [
      "https://v2studio.greedyadventures.com/api/public/media/d28150b3-a99f-48ba-986d-5d1def03691e",
      "https://v2studio.greedyadventures.com/api/public/media/0af04aab-32f9-4360-b566-27d0d5b5b0de",
      "https://v2studio.greedyadventures.com/api/public/media/19bd38bc-15f4-4c8c-8737-9356648b00a1",
      "https://v2studio.greedyadventures.com/api/public/media/24a48016-dd8d-4ee8-ae5f-1993ef4cf4e3",
    ],
    videoUrl: "https://greedyadventures.com/media/reels/thailand_student_1.mp4",
    videoPosterUrl: "https://greedyadventures.com/media/reels/thailand_student_1.jpg",
    included: [
      "Tandem jump: Introductory jump",
      "Ground school: Theory and practice",
      "AFF levels 1–7: Instructor-led jumps",
      "Instructor guidance: Briefings and feedback",
      "Equipment: Student gear rental",
      "Landing guidance: Radio assistance",
    ],
    notIncluded: [
      "A License progression: Training beyond AFF",
      "Stay & transport: Accommodation and transfers",
      "Flights & entry: Airfare and entry fees",
      "Food & expenses: Meals and personal spending",
      "Extra jumps & USPA: Repeats, membership and license fees",
      "Tunnel & extra days: Optional time and longer stays",
    ],
    highlights: [
      "It all starts on the ground",
      "Walking out to the plane",
      "Instructor-assisted jumps",
      "Flying your own body over the sea",
      "Flying your own canopy",
      "Every jump, debriefed on video",
    ],
    itinerary: [
      {
        step: "Stage 1",
        title: "Ground Training",
        detail: "Body position, emergency procedures, parachute control, aircraft exits, and radio guidance.",
      },
      {
        step: "Stage 2",
        title: "AFF Training Jumps",
        detail: "Work through AFF levels 1–7 with instructor briefings, training jumps and feedback.",
      },
      {
        step: "Stage 3",
        title: "AFF Completion & Next Steps",
        detail: "Review progression with instructors. AFF is the initial student path and is not an A License.",
      },
    ],
    faqs: [
      {
        question: "What is AFF?",
        answer:
          "AFF stands for Accelerated Freefall. The course introduces beginner students to ground training and instructor-led freefall progression through AFF levels 1–7.",
      },
      {
        question: "How long should I allow for the course?",
        answer:
          "Plan around 8 days and allow extra time for weather and individual progression. Confirm your reporting time and availability before travel.",
      },
      {
        question: "Does completing AFF give me an A License?",
        answer:
          "No. AFF is the initial student training path. Further jumps, skills, checks and instructor sign-offs are needed for the A License, and that full progression is not included in the AFF package.",
      },
      {
        question: "Are repeat jumps and extra training included?",
        answer:
          "Repeat and extra jumps, USPA membership and license fees, optional tunnel flying and the costs of a longer stay are excluded.",
      },
    ],
    tiers: [
      {
        id: "pattaya-aff",
        name: "AFF Course (7 Jumps)",
        description: "Accelerated freefall course option for beginner student skydivers.",
        priceDisplay: "฿85,800",
        priceNumeric: 85800,
        currency: "THB",
        inclusions: [
          "Introductory tandem jump",
          "On-site ground school",
          "AFF levels 1–7",
          "Instructor briefings and feedback",
          "Student equipment rental",
          "Radio-assisted landings",
        ],
      },
    ],
  },
  {
    id: "a-license-course-pattaya",
    slug: "/destinations/pattaya/a-license-course-pattaya",
    category: "course",
    title: "A License Course",
    shortTitle: "A License Course (Pattaya)",
    destination: "Pattaya",
    country: "Thailand",
    countryFlagUrl: "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/th.svg",
    dropzone: "Pattaya, Thailand",
    duration: "16 days",
    altitude: "13,000 ft",
    difficulty: "Moderate — 25 jumps toward USPA A License",
    startingPriceDisplay: "฿155,800",
    description:
      "Train toward your first skydiving license in Pattaya, Thailand. Start with ground training and instructor-led freefall training jumps, then work toward the required 25 jumps, canopy control, packing knowledge, exams and instructor sign-offs.",
    photoUrl: "https://v2studio.greedyadventures.com/api/public/media/f69dea6e-c0f4-4201-b63f-7c5e9cd6809d",
    photoAlt: "A solo student skydiver in freefall above the Pattaya coastline",
    galleryPhotos: [
      "https://v2studio.greedyadventures.com/api/public/media/f69dea6e-c0f4-4201-b63f-7c5e9cd6809d",
      "https://v2studio.greedyadventures.com/api/public/media/045b390a-9409-4f70-9941-20be4441a32e",
      "https://v2studio.greedyadventures.com/api/public/media/375f9391-3d65-48a6-9ef5-a635904de17e",
      "https://v2studio.greedyadventures.com/api/public/media/412d92fa-a120-45e2-99b7-e557c7c43bd5",
    ],
    videoUrl: "https://greedyadventures.com/media/reels/thailand_student_2.mp4",
    videoPosterUrl: "https://greedyadventures.com/media/reels/thailand_student_2.jpg",
    included: [
      "Tandem jump: Introductory jump",
      "Pre-jump instruction: Briefings and preparation",
      "Training jumps: Instructor-led freefall",
      "A License training: Skills and sign-offs",
      "Equipment: Student gear rental",
      "Packing & landings: Guidance and radio assistance",
    ],
    notIncluded: [
      "Stay & transport: Accommodation and transfers",
      "Flights & entry: Airfare and entry fees",
      "Food & expenses: Meals and personal spending",
      "USPA fees: Membership and license application",
      "Extra training: Repeat and additional jumps",
    ],
    highlights: [
      "It all starts on the ground",
      "Instructor-assisted jumps",
      "Nobody holding on. Just you.",
      "Flying your own canopy",
      "The parachute you packed yourself",
      "Theory and the written exam",
    ],
    itinerary: [
      {
        step: "Stage 1",
        title: "Ground Training",
        detail: "Body position, emergency procedures, parachute control, aircraft exits, and radio guidance.",
      },
      {
        step: "Stage 2",
        title: "Training Jumps",
        detail: "First real freefall training jumps with instructors, altitude awareness, and canopy practice.",
      },
      {
        step: "Stage 3",
        title: "Finish 25 Jumps",
        detail: "Solo jumps, coach jumps, packing knowledge, canopy control, exams and sign-offs.",
      },
      {
        step: "Stage 4",
        title: "Licensed Skydiver",
        detail: "Continue your progression as a licensed skydiver after completing all required skills, exams, and sign-offs.",
      },
    ],
    faqs: [
      {
        question: "What is an A License?",
        answer:
          "The A License is a beginner skydiving certification covering the required training, jumps, safety checks and basic skills needed to progress in the sport.",
      },
      {
        question: "How long should I allow for training?",
        answer:
          "Plan around 16 days and allow extra time for weather and individual progression. Confirm your start date and availability before booking.",
      },
      {
        question: "Are repeat jumps and extra training included?",
        answer:
          "Repeat and extra jumps, extended training costs, optional tunnel flying and the costs of a longer stay are excluded.",
      },
      {
        question: "Does completing 25 jumps automatically earn the license?",
        answer:
          "No. You must also complete the required skills, exams and instructor sign-offs. Progression depends on meeting the required standards.",
      },
    ],
    tiers: [
      {
        id: "pattaya-a-license",
        name: "A License Course (25 Jumps)",
        description: "Full A License course option for students working toward licensed solo skydiving.",
        priceDisplay: "฿155,800",
        priceNumeric: 155800,
        currency: "THB",
        inclusions: [
          "Tandem jump",
          "Ground School",
          "Instructor-led training jumps",
          "A License training progression",
          "Student equipment rental",
        ],
      },
    ],
  },
];

export function getPackageById(id: string): SkydivingPackage | undefined {
  return SKYDIVING_PACKAGES.find((p) => p.id === id);
}
