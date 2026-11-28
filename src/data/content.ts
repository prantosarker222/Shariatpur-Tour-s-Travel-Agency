export type Lang = 'en' | 'bn';

export type ServiceId = 'air-ticket' | 'visa' | 'holiday' | 'tour' | 'hotel';

export interface AgencyContact {
  name: string;
  taglinePrimary: string;
  taglineSecondary: string;
  taglineCommitment: string;
  phoneDisplay: string;
  phoneIntl: string;
  phoneAlt: string;
  whatsappDigits: string;
  emailPrimary: string;
  emailSecondary: string;
  facebookShareUrl: string;
  facebookCanonicalUrl: string;
  address: string;
  addressShort: string;
  mapsUrl: string;
}

export const AGENCY_CONTACT: AgencyContact = {
  name: "Shariatpur Tour's & Travel Agency",
  taglinePrimary: 'Your Trusted Travel Partner',
  taglineSecondary: 'Travel More... Live Better...',
  taglineCommitment: 'Your contentment is our priority',
  phoneDisplay: '01789-999910',
  phoneIntl: '+880 1789-999910',
  phoneAlt: '+880 9611-081754',
  whatsappDigits: '8801789999910',
  emailPrimary: 'shariatpurtravelagency@gmail.com',
  emailSecondary: 'mdshahin9999910@gmail.com',
  facebookShareUrl: 'https://www.facebook.com/share/1DJEoZCvXZ/',
  facebookCanonicalUrl:
    'https://www.facebook.com/people/Shariatpur-Tours-Travel-Agency/61555843877776/',
  address:
    'DC Court Corner, With Police box, Bandhan Plaza 1st Floor, Sadar Road, Shariatpur-8000',
  addressShort: 'Bandhan Plaza 1st Floor, Sadar Road, Shariatpur-8000',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Bandhan+Plaza+DC+Court+Corner+Sadar+Road+Shariatpur+8000+Bangladesh',
};

export interface ServiceItem {
  id: ServiceId;
  number: string;
  deskTab: 'air-ticket' | 'visa' | 'holiday' | 'hotel';
  image: string;
  imageAlt: string;
  en: {
    title: string;
    subtitle: string;
    description: string;
    points: string[];
    cta: string;
  };
  bn: {
    title: string;
    subtitle: string;
    description: string;
    points: string[];
    cta: string;
  };
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'air-ticket',
    number: '01',
    deskTab: 'air-ticket',
    image: './images/hero-aviation.jpg',
    imageAlt: 'Commercial passenger jetliner ascending above twilight clouds',
    en: {
      title: 'Air Ticket Booking',
      subtitle: 'Domestic & Global Routes',
      description:
        'Fast route comparison and confirmed e-ticketing for international and domestic flights with clear fare, baggage, and transit details.',
      points: [
        'One-way, return, and multi-city itinerary options',
        'Schedule changes, reissue guidance, and baggage verification',
        'Direct booking confirmation via WhatsApp or our Shariatpur desk',
      ],
      cta: 'Request Air Fare',
    },
    bn: {
      title: 'এয়ার টিকিট বুকিং',
      subtitle: 'দেশীয় ও আন্তর্জাতিক ফ্লাইট',
      description:
        'স্বচ্ছ ভাড়া, ব্যাগেজ ও ট্রানজিট তথ্যসহ দ্রুত রুট যাচাই ও কনফার্মড ই-টিকিট সেবা।',
      points: [
        'ওয়ান-ওয়ে, রিটার্ন ও মাল্টি-সিটি ফ্লাইট বুকিং সুবিধা',
        'তারিখ পরিবর্তন, রি-ইস্যু ও ব্যাগেজ সংক্রান্ত সহায়তা',
        'হোয়াটসঅ্যাপ বা শরীয়তপুর অফিস থেকে সরাসরি টিকিট কনফার্মেশন',
      ],
      cta: 'টিকিটের মূল্য জানুন',
    },
  },
  {
    id: 'visa',
    number: '02',
    deskTab: 'visa',
    image: './images/service-visa.jpg',
    imageAlt: 'Passport cover, crisp documents, and brass pen prepared on travel desk',
    en: {
      title: 'Visa Assistance',
      subtitle: 'Visa Processing for Any Country',
      description:
        'End-to-end document review, form preparation, and appointment coordination tailored to each country’s current embassy checklist.',
      points: [
        'Tourist, family visit, business, student, and work visa file prep',
        'Careful verification of bank, invitation, and travel insurance records',
        'Step-by-step guidance from document check to passport collection',
      ],
      cta: 'Check Visa Requirements',
    },
    bn: {
      title: 'ভিসা প্রসেসিং সহায়তা',
      subtitle: 'যেকোনো দেশের জন্য ভিসা প্রসেসিং',
      description:
        'প্রতিটি দেশের দূতাবাসের সর্বশেষ নিয়ম অনুযায়ী ডকুমেন্ট যাচাই, ফরম পূরণ ও অ্যাপয়েন্টমেন্ট সমন্বয়।',
      points: [
        'ট্যুরিস্ট, ভিজিট, বিজনেস, স্টুডেন্ট ও ওয়ার্ক ভিসা ফাইল প্রস্তুতি',
        'ব্যাংক স্টেটমেন্ট, ইনভাইটেশন ও ট্রাভেল ডকুমেন্ট সূক্ষ্মভাবে যাচাই',
        'ফাইল জমা থেকে পাসপোর্ট সংগ্রহ পর্যন্ত ধাপে ধাপে নির্দেশনা',
      ],
      cta: 'ভিসা তথ্য জানুন',
    },
  },
  {
    id: 'holiday',
    number: '03',
    deskTab: 'holiday',
    image: './images/service-holiday.jpg',
    imageAlt: 'Golden sunset reflection along coastal shoreline',
    en: {
      title: 'Holiday Packages',
      subtitle: 'Family, Couple & Seasonal Escapes',
      description:
        'Enjoy the holidays without worrying — complete flight, stay, and airport transfer itineraries designed around your dates and budget.',
      points: [
        'Custom family getaways and honeymoon retreats',
        'Balanced pacing across Cox’s Bazar, Thailand, Malaysia, Maldives & UAE',
        'Clear day-by-day itinerary before you confirm',
      ],
      cta: 'Plan Holiday Package',
    },
    bn: {
      title: 'হলিডে প্যাকেজ',
      subtitle: 'পরিবার, দম্পতি ও মৌসুমি ভ্রমণ',
      description:
        'ভ্রমণের সব দুশ্চিন্তা আমাদের হাতে ছেড়ে নিশ্চিন্তে ছুটি কাটান—ফ্লাইট, হোটেল ও ট্রান্সফারসহ সম্পূর্ণ পরিকল্পনা।',
      points: [
        'পরিবার ও কাপলদের জন্য কাস্টম হলিডে প্যাকেজ',
        'কক্সবাজার, থাইল্যান্ড, মালয়েশিয়া, মালদ্বীপ ও দুবাই ভ্রমণ পরিকল্পনা',
        'বুকিংয়ের আগেই দিনের হিসাব অনুযায়ী পরিষ্কার ভ্রমণসূচি',
      ],
      cta: 'হলিডে প্ল্যান করুন',
    },
  },
  {
    id: 'tour',
    number: '04',
    deskTab: 'holiday',
    image: './images/dest-paris.jpg',
    imageAlt: 'Paris Eiffel Tower illuminated at dusk along the River Seine',
    en: {
      title: 'Tour Packages',
      subtitle: 'Guided Group & Custom Tours',
      description:
        'Explore iconic cities and cultural landmarks with coordinated sightseeing, verified transport, and local support throughout your trip.',
      points: [
        'International city circuits across Middle East, Asia, Europe & beyond',
        'Group departures and private family tour options',
        'Dedicated phone support before departure and while abroad',
      ],
      cta: 'Explore Tour Options',
    },
    bn: {
      title: 'ট্যুর প্যাকেজ',
      subtitle: 'গ্রুপ ও কাস্টমাইজড গাইডেড ট্যুর',
      description:
        'সমন্বিত সাইটসিয়িং, নির্ভরযোগ্য পরিবহন ও সার্বক্ষণিক সহায়তার মাধ্যমে বিশ্বজুড়ে বিখ্যাত শহর ও দর্শনীয় স্থান ভ্রমণ।',
      points: [
        'মধ্যপ্রাচ্য, এশিয়া, ইউরোপ ও অন্যান্য গন্তব্যে ট্যুর প্ল্যান',
        'গ্রুপ ট্যুর এবং প্রাইভেট ফ্যামিলি ট্যুর ব্যবস্থা',
        'যাত্রার আগে ও ভ্রমণকালে ফোনে নিরবচ্ছিন্ন সহায়তা',
      ],
      cta: 'ট্যুর প্যাকেজ দেখুন',
    },
  },
  {
    id: 'hotel',
    number: '05',
    deskTab: 'hotel',
    image: './images/dest-dubai.jpg',
    imageAlt: 'Dubai skyline and Burj Khalifa rising above golden morning mist',
    en: {
      title: 'Hotel Booking',
      subtitle: 'Verified Stays Worldwide',
      description:
        'Clean, well-located hotels and serviced stays matched to your flight arrival times, neighborhood preferences, and travel purpose.',
      points: [
        'City-center hotels near transit, shopping, and business districts',
        'Confirmed booking vouchers valid for visa submissions',
        'Options from comfortable 3-star stays to luxury 5-star properties',
      ],
      cta: 'Book Hotel Stay',
    },
    bn: {
      title: 'হোটেল বুকিং',
      subtitle: 'বিশ্বজুড়ে যাচাইকৃত আবাসন',
      description:
        'আপনার ফ্লাইট সময়সূচি, পছন্দের এলাকা ও বাজেটের সাথে মানানসই পরিচ্ছন্ন ও নিরাপদ হোটেল রিজার্ভেশন।',
      points: [
        'শহরের প্রাণকেন্দ্র ও যাতায়াত সুবিধাজনক এলাকায় হোটেল নির্বাচন',
        'ভিসা আবেদনের জন্য উপযোগী কনফার্মড বুকিং ভাউচার',
        'সাশ্রয়ী থ্রি-স্টার থেকে লাক্সারি ফাইভ-স্টার হোটেল সুবিধা',
      ],
      cta: 'হোটেল বুক করুন',
    },
  },
];

export type DestinationRegion = 'all' | 'middle-east' | 'europe-uk' | 'asia-pacific';

export interface DestinationItem {
  id: string;
  region: Exclude<DestinationRegion, 'all'>;
  image: string;
  en: {
    city: string;
    country: string;
    scope: string;
    note: string;
  };
  bn: {
    city: string;
    country: string;
    scope: string;
    note: string;
  };
}

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'dubai',
    region: 'middle-east',
    image: './images/dest-dubai.jpg',
    en: {
      city: 'Dubai & Abu Dhabi',
      country: 'United Arab Emirates',
      scope: 'Air Tickets · Tourist & Visit Visas · Hotels',
      note: 'Direct & transit flights from Dhaka with coordinated hotel and city tour arrangements.',
    },
    bn: {
      city: 'দুবাই ও আবুধাবি',
      country: 'সংযুক্ত আরব আমিরাত',
      scope: 'এয়ার টিকিট · ভিজিট ভিসা · হোটেল',
      note: 'ঢাকা থেকে সরাসরি ও ট্রানজিট ফ্লাইটসহ হোটেল ও সিটি ট্যুর সমন্বয়।',
    },
  },
  {
    id: 'paris',
    region: 'europe-uk',
    image: './images/dest-paris.jpg',
    en: {
      city: 'Paris & Schengen',
      country: 'France & Europe',
      scope: 'Schengen Visa File · Flight Itinerary · Stays',
      note: 'Structured Schengen documentation checklists, flight reservations, and European holiday planning.',
    },
    bn: {
      city: 'প্যারিস ও শেনজেন',
      country: 'ফ্রান্স ও ইউরোপ',
      scope: 'শেনজেন ভিসা ফাইল · ফ্লাইট · হোটেল',
      note: 'শেনজেন ভিসা ডকুমেন্টেশন, ফ্লাইট বুকিং ও ইউরোপীয় ভ্রমণ পরিকল্পনা।',
    },
  },
  {
    id: 'sydney',
    region: 'asia-pacific',
    image: './images/dest-sydney.jpg',
    en: {
      city: 'Sydney & Melbourne',
      country: 'Australia',
      scope: 'Air Tickets · Visitor & Student File Support',
      note: 'Long-haul routing with flexible baggage fares and visitor or family travel assistance.',
    },
    bn: {
      city: 'সিডনি ও মেলবোর্ন',
      country: 'অস্ট্রেলিয়া',
      scope: 'এয়ার টিকিট · ভিজিটর ও স্টুডেন্ট ফাইল সহায়তা',
      note: 'সুবিধাজনক ব্যাগেজ ও ফ্লেক্সিবল রুটসহ অস্ট্রেলিয়া ভ্রমণ ও ভিসা গাইডলাইন।',
    },
  },
  {
    id: 'coxs-bazar',
    region: 'asia-pacific',
    image: './images/service-holiday.jpg',
    en: {
      city: "Cox's Bazar & Beyond",
      country: 'Bangladesh & Asia',
      scope: 'Domestic Air · Holiday Resorts · Group Tours',
      note: 'Domestic escapes alongside Bangkok, Kuala Lumpur, Singapore, and Saudi Arabia routes.',
    },
    bn: {
      city: 'কক্সবাজার ও এশিয়া',
      country: 'বাংলাদেশ ও এশিয়া',
      scope: 'দেশীয় ফ্লাইট · রিসোর্ট · গ্রুপ ট্যুর',
      note: 'দেশের ভেতরে ছুটি কাটানোসহ ব্যাংকক, কুয়ালালামপুর, সিঙ্গাপুর ও সৌদি আরব রুট।',
    },
  },
];

export const TRANSLATIONS = {
  en: {
    nav: {
      services: 'Services',
      desk: 'Booking Desk',
      destinations: 'Destinations',
      visit: 'Visit Office',
      callNow: '01789-999910',
    },
    hero: {
      eyebrow: "SHARIATPUR TOUR'S & TRAVEL AGENCY — SHARIATPUR-8000",
      headlinePrefix: 'Air Tickets & Visa Processing for ',
      headlineItalic: 'Any Country.',
      body: 'Your trusted travel partner at Bandhan Plaza, Sadar Road. Confirmed flights, transparent visa assistance, hotels, and curated holiday packages.',
      ctaPrimary: 'Book via WhatsApp',
      ctaSecondary: 'Request a Quote',
      motto: 'Travel More... Live Better...',
      locationTag: 'DC Court Corner, Shariatpur-8000',
    },
    services: {
      eyebrow: '01 / WHAT WE HANDLE',
      title: 'Five essentials of global travel, coordinated under one roof.',
      subtitle:
        'Your contentment is our priority — enjoy your journey without worrying about tickets, paperwork, or stays.',
    },
    desk: {
      eyebrow: '02 / ONLINE BOOKING DESK',
      title: 'Prepare your trip request in thirty seconds.',
      subtitle:
        'Configure your route, visa country, or package below and send it straight to our desk via WhatsApp or Email.',
      tabs: {
        'air-ticket': 'Air Ticket',
        visa: 'Visa Processing',
        holiday: 'Holiday / Tour',
        hotel: 'Hotel Booking',
      },
      sendWhatsapp: 'Send Request via WhatsApp',
      sendEmail: 'Send via Email',
      copyBrief: 'Copy Summary',
      copied: 'Copied to Clipboard',
      livePreviewLabel: 'Live Dispatch Brief',
      directNote:
        'Messages open directly with our Shariatpur desk (+880 1789-999910) for real-time fare & checklist confirmation.',
    },
    destinations: {
      eyebrow: '03 / GLOBAL HORIZONS',
      title: 'Explore the world with us.',
      subtitle:
        'From Middle East business and family visits to European capitals and Asia-Pacific holidays.',
      filters: {
        all: 'All Corridors',
        'middle-east': 'Middle East',
        'europe-uk': 'Europe & UK',
        'asia-pacific': 'Asia-Pacific & Local',
      },
      planAction: 'Inquire This Route',
      processEyebrow: 'HOW OUR DESK WORKS',
      steps: [
        {
          num: '01',
          title: 'Share Your Route or Country',
          desc: 'Tell us your destination, travel dates, or visa category via WhatsApp, call, or in person.',
        },
        {
          num: '02',
          title: 'Fare & Document Check',
          desc: 'We verify airline schedules, baggage rules, hotel availability, or country-specific visa checklists.',
        },
        {
          num: '03',
          title: 'Confirmed Itinerary',
          desc: 'Receive clear e-tickets, hotel vouchers, or organized visa submission support ready for departure.',
        },
      ],
    },
    visit: {
      eyebrow: '04 / VISIT OUR SHARIATPUR DESK',
      title: 'Prefer to discuss your passport or itinerary in person?',
      subtitle:
        'Meet our team directly at Bandhan Plaza on Sadar Road, or reach us anytime on our verified hotline and WhatsApp.',
      officeLabel: 'Shariatpur Head Office',
      copyAddress: 'Copy Address',
      copiedAddress: 'Address Copied',
      openMaps: 'Get Directions',
      hotlineLabel: 'Primary Hotline & WhatsApp',
      altLineLabel: 'Booking Desk Line',
      emailLabel: 'Official Email',
      socialLabel: 'Official Facebook Page',
      followFb: 'Visit Facebook Page',
    },
    footer: {
      commitment:
        'We are committed to providing a travel agency that can meet your needs during every stage of the trip.',
      rights: "Shariatpur Tour's & Travel Agency",
      credit: 'Website crafted by Bistar Digital Agency',
    },
  },
  bn: {
    nav: {
      services: 'সেবাসমূহ',
      desk: 'বুকিং ডেস্ক',
      destinations: 'গন্তব্য',
      visit: 'অফিস ঠিকানা',
      callNow: '০১৭৮৯-৯৯৯৯১০',
    },
    hero: {
      eyebrow: 'শরীয়তপুর ট্যুরস অ্যান্ড ট্রাভেল এজেন্সি — শরীয়তপুর-৮০০০',
      headlinePrefix: 'যেকোনো দেশের এয়ার টিকিট ও ',
      headlineItalic: 'ভিসা প্রসেসিং।',
      body: 'বন্ধন প্লাজা, সদর রোডে আপনার বিশ্বস্ত ভ্রমণ সঙ্গী। কনফার্মড ফ্লাইট, নির্ভরযোগ্য ভিসা সহায়তা, হোটেল ও হলিডে প্যাকেজ।',
      ctaPrimary: 'হোয়াটসঅ্যাপে বুক করুন',
      ctaSecondary: 'ভাড়া ও তথ্য জানুন',
      motto: 'Travel More... Live Better...',
      locationTag: 'ডিসি কোর্ট কর্নার, শরীয়তপুর-৮০০০',
    },
    services: {
      eyebrow: '০১ / আমাদের মূল সেবাসমূহ',
      title: 'নিরাপদ ভ্রমণের পাঁচটি নির্ভরযোগ্য সেবা, একই ছাদের নিচে।',
      subtitle:
        'আপনার সন্তুষ্টিই আমাদের অগ্রাধিকার — টিকিট, কাগজপত্র কিংবা হোটেল নিয়ে কোনো দুশ্চিন্তা নয়।',
    },
    desk: {
      eyebrow: '০২ / অনলাইন বুকিং ডেস্ক',
      title: 'মাত্র ৩০ সেকেন্ডে আপনার ভ্রমণ অনুরোধ তৈরি করুন।',
      subtitle:
        'আপনার গন্তব্য, ভিসার দেশ বা প্যাকেজ নির্বাচন করে সরাসরি হোয়াটসঅ্যাপ বা ইমেইলে পাঠান।',
      tabs: {
        'air-ticket': 'এয়ার টিকিট',
        visa: 'ভিসা প্রসেসিং',
        holiday: 'হলিডে / ট্যুর',
        hotel: 'হোটেল বুকিং',
      },
      sendWhatsapp: 'হোয়াটসঅ্যাপে অনুরোধ পাঠান',
      sendEmail: 'ইমেইলে পাঠান',
      copyBrief: 'তথ্য কপি করুন',
      copied: 'কপি হয়েছে',
      livePreviewLabel: 'লাইভ বুকিং সারসংক্ষেপ',
      directNote:
        'তথ্যগুলো সরাসরি আমাদের শরীয়তপুর ডেস্ক (+880 1789-999910)-এ যাবে এবং দ্রুত ভাড়া ও চেকলিস্ট জানানো হবে।',
    },
    destinations: {
      eyebrow: '০৩ / বিশ্বজুড়ে গন্তব্য',
      title: 'আমাদের সাথে ঘুরে দেখুন বিশ্ব।',
      subtitle:
        'মধ্যপ্রাচ্য ও এশিয়া থেকে শুরু করে ইউরোপ ও অস্ট্রেলিয়া—প্রতিটি রুটে সমন্বিত ফ্লাইট ও ভিসা সহায়তা।',
      filters: {
        all: 'সকল গন্তব্য',
        'middle-east': 'মধ্যপ্রাচ্য',
        'europe-uk': 'ইউরোপ ও যুক্তরাজ্য',
        'asia-pacific': 'এশিয়া ও বাংলাদেশ',
      },
      planAction: 'এই গন্তব্যে বুক করুন',
      processEyebrow: 'আমাদের কাজের ধাপ',
      steps: [
        {
          num: '০১',
          title: 'গন্তব্য বা দেশের তথ্য দিন',
          desc: 'হোয়াটসঅ্যাপ, ফোন অথবা অফিসে এসে আপনার গন্তব্য, তারিখ বা ভিসার ধরন জানান।',
        },
        {
          num: '০২',
          title: 'ভাড়া ও কাগজপত্র যাচাই',
          desc: 'আমরা এয়ারলাইন শিডিউল, ব্যাগেজ নিয়ম, হোটেল বা দূতাবাসের ভিসা চেকলিস্ট যাচাই করি।',
        },
        {
          num: '০৩',
          title: 'কনফার্মড টিকিট ও সহায়তা',
          desc: 'যাত্রার জন্য প্রস্তুত ই-টিকিট, হোটেল ভাউচার অথবা গুছানো ভিসা ফাইল বুঝে নিন।',
        },
      ],
    },
    visit: {
      eyebrow: '০৪ / শরীয়তপুর অফিসে যোগাযোগ',
      title: 'সরাসরি অফিসে বসে পাসপোর্ট বা ভ্রমণ পরিকল্পনা করতে চান?',
      subtitle:
        'সদর রোডের বন্ধন প্লাজায় আমাদের ডেস্কে আসুন অথবা সরাসরি হটলাইন ও হোয়াটসঅ্যাপে যোগাযোগ করুন।',
      officeLabel: 'শরীয়তপুর প্রধান অফিস',
      copyAddress: 'ঠিকানা কপি করুন',
      copiedAddress: 'ঠিকানা কপি হয়েছে',
      openMaps: 'গুগল ম্যাপে দেখুন',
      hotlineLabel: 'হটলাইন ও হোয়াটসঅ্যাপ',
      altLineLabel: 'বুকিং ডেস্ক নম্বর',
      emailLabel: 'অফিশিয়াল ইমেইল',
      socialLabel: 'অফিশিয়াল ফেসবুক পেজ',
      followFb: 'ফেসবুক পেজ দেখুন',
    },
    footer: {
      commitment:
        'আপনার ভ্রমণের প্রতিটি ধাপে নির্ভরযোগ্য ও আন্তরিক সেবা দিতে আমরা প্রতিশ্রুতিবদ্ধ।',
      rights: "Shariatpur Tour's & Travel Agency",
      credit: 'ওয়েবসাইট নির্মাণে: বিস্তার ডিজিটাল এজেন্সি',
    },
  },
} as const;
