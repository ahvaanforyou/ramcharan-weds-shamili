import type { StaticImageData } from "next/image";
import bridePortrait from "../../public/images/bride.jpeg";
import galleryPhoto1 from "../../public/images/gallery-1.jpeg";
import galleryPhoto2 from "../../public/images/gallery-2.jpeg";
import galleryPhoto3 from "../../public/images/gallery-3.jpeg";
import galleryPhoto4 from "../../public/images/gallery-4.jpeg";
import galleryPhoto5 from "../../public/images/gallery-5.jpeg";
import galleryPhoto6 from "../../public/images/gallery-6.jpeg";
import galleryPhoto7 from "../../public/images/gallery-7.jpeg";
import galleryPhoto8 from "../../public/images/gallery-8.jpeg";
import galleryPhoto9 from "../../public/images/gallery-9.jpeg";
import galleryPhoto10 from "../../public/images/gallery-10.jpeg";
import ganeshaEmblem from "../../public/images/ganesha-emblem.png";
import groomPortrait from "../../public/images/groom.jpeg";

export interface CouplePerson {
  name: string;
  teluguName: string;
  role: string;
  parents: string;
  grandparents?: string;
  description?: string;
  image: StaticImageData;
  instagram?: string;
}

export interface WeddingEvent {
  id: string;
  title: string;
  teluguTitle?: string;
  date: string;
  time: string;
  venue: string;
  address?: string;
  description?: string;
  dressCode?: string;
  isMainEvent?: boolean;
  googleMapsUrl?: string;
  icon: "kalash" | "mehendi" | "mandapam" | "reception";
}

export interface GalleryPhoto {
  id: string;
  src: StaticImageData;
  caption: string;
  category: "all" | "traditional" | "pre-wedding" | "candid";
  aspect: "portrait" | "landscape" | "square";
}

export interface WeddingConfig {
  couple: {
    groom: CouplePerson;
    bride: CouplePerson;
  };
  shlokas: {
    sanskritGanesha: string;
    teluguGanesha: string;
    blessingTelugu?: string;
    blessingEnglish?: string;
  };
  weddingDateTime: {
    // Event datetime for calendar links; the countdown has a separate target.
    iso: string;
    countdownTargetIso: string;
    dateFormatted: string;
    dayFormatted: string;
    muhurthamTime: string;
    muhurthamTelugu: string;
    teluguTithi: string;
    timezone: string;
  };
  events: WeddingEvent[];
  socialPreviewMessage: string;
  images: {
    couple: StaticImageData;
    ganeshaEmblem: StaticImageData;
  };
  venue: {
    name: string;
    teluguName?: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    landmarks?: string;
    googleMapsUrl?: string;
    googleMapsEmbedUrl?: string;
    parkingNotes?: string;
    showMapEmbed: boolean;
  };
  gallery: GalleryPhoto[];
  rsvp: {
    enabled: boolean;
    deadline?: string;
    maxGuests: number;
    contactPhone?: string;
    contactEmail?: string;
  };
  audio: {
    enabled: boolean;
    title?: string;
    subtitle?: string;
    src: string;
  };
}

export const weddingConfig: WeddingConfig = {
  images: {
    couple: galleryPhoto1,
    ganeshaEmblem,
  },
  couple: {
    groom: {
      name: "Ram Charan",
      teluguName: "రామ్ చరణ్",
      role: "Meet the Groom",
      parents: "Sri Korada Ramesh Babu and Smt. Lalitha",
      image: groomPortrait,
    },
    bride: {
      name: "Shamili",
      teluguName: "షామిలి",
      role: "Meet the Bride",
      parents: "Sri Kapuganti Bhaskar Rao and Smt. Sarvalakshmi",
      image: bridePortrait,
    },
  },
  shlokas: {
    sanskritGanesha: "॥ श्री गणेशाय नमः ॥",
    teluguGanesha: "॥ శ్రీ గణేశాయ నమః ॥",
    blessingTelugu: "కళ్యాణ వైభోగమే",
    blessingEnglish:
      "With the loving blessings of our elders and the divine grace of Sri Venkateswara Swamy, we invite you to share our joy as we begin our sacred journey of togetherness.",
  },
  weddingDateTime: {
    iso: "2026-12-12T04:04:00+05:30",
    countdownTargetIso: "2026-12-13T04:04:00+05:30",
    dateFormatted: "12th December 2026",
    dayFormatted: "Saturday",
    muhurthamTime: "4:04 AM",
    muhurthamTelugu: "తెల్లవారితే ఆదివారం",
    teluguTithi: "",
    timezone: "Asia/Kolkata",
  },
  events: [
    {
      id: "event-haldi",
      title: "Haldi",
      teluguTitle: "పసుపు వేడుక",
      date: "12 November 2026",
      time: "11:00 AM",
      venue: "CMR Function Hall",
      address: "Venkojipalem, Visakhapatnam, Andhra Pradesh",
      googleMapsUrl: "https://share.google/hqMh944DY5CgXatfD",
      icon: "kalash",
    },
    {
      id: "event-reception",
      title: "Reception",
      teluguTitle: "రిసెప్షన్",
      date: "12 November 2026",
      time: "7:00 PM",
      venue: "CMR Function Hall",
      address: "Venkojipalem, Visakhapatnam, Andhra Pradesh",
      googleMapsUrl: "https://share.google/hqMh944DY5CgXatfD",
      icon: "reception",
    },
    {
      id: "event-muhurtham",
      title: "Muhurtham",
      teluguTitle: "శుభ ముహూర్తం",
      date: "12th December 2026",
      time: "4:04 AM (\u0C24\u0C46\u0C32\u0C4D\u0C32\u0C35\u0C3E\u0C30\u0C3F\u0C24\u0C47 \u0C06\u0C26\u0C3F\u0C35\u0C3E\u0C30\u0C02)",
      venue: "CMR Function Hall",
      address: "Venkojipalem, Visakhapatnam, Andhra Pradesh",
      isMainEvent: true,
      googleMapsUrl: "https://share.google/hqMh944DY5CgXatfD",
      icon: "mandapam",
    },
  ],
  socialPreviewMessage:
    "With blessings from our families, join us to celebrate our wedding.",
  venue: {
    name: "CMR Function Hall",
    address: "Venkojipalem, Visakhapatnam, Andhra Pradesh",
    city: "Visakhapatnam",
    state: "Andhra Pradesh",
    pincode: "",
    googleMapsUrl: "https://share.google/hqMh944DY5CgXatfD",
    googleMapsEmbedUrl: "https://www.google.com/maps?q=CMR+Function+Hall%2C+Venkojipalem%2C+Visakhapatnam%2C+Andhra+Pradesh&output=embed",
    showMapEmbed: true,
  },
  gallery: [
    {
      id: "photo-1",
      src: galleryPhoto1,
      caption: "Ram Charan and Shamili – Wedding Photograph 1.",
      category: "traditional",
      aspect: "portrait",
    },
    {
      id: "photo-2",
      src: galleryPhoto2,
      caption: "Ram Charan and Shamili – Wedding Photograph 2.",
      category: "traditional",
      aspect: "portrait",
    },
    {
      id: "photo-3",
      src: galleryPhoto3,
      caption: "Ram Charan and Shamili - Wedding Photograph 3.",
      category: "traditional",
      aspect: "portrait",
    },
    {
      id: "photo-4",
      src: galleryPhoto4,
      caption: "Ram Charan and Shamili - Wedding Photograph 4.",
      category: "traditional",
      aspect: "portrait",
    },
    {
      id: "photo-5",
      src: galleryPhoto5,
      caption: "Ram Charan and Shamili - Wedding Photograph 5.",
      category: "traditional",
      aspect: "portrait",
    },
    {
      id: "photo-6",
      src: galleryPhoto6,
      caption: "Ram Charan and Shamili - Wedding Photograph 6.",
      category: "traditional",
      aspect: "portrait",
    },
    {
      id: "photo-7",
      src: galleryPhoto7,
      caption: "Ram Charan and Shamili - Wedding Photograph 7.",
      category: "traditional",
      aspect: "portrait",
    },
    {
      id: "photo-8",
      src: galleryPhoto8,
      caption: "Ram Charan and Shamili - Wedding Photograph 8.",
      category: "traditional",
      aspect: "portrait",
    },
    {
      id: "photo-9",
      src: galleryPhoto9,
      caption: "Ram Charan and Shamili - Wedding Photograph 9.",
      category: "traditional",
      aspect: "portrait",
    },
    {
      id: "photo-10",
      src: galleryPhoto10,
      caption: "Ram Charan and Shamili - Wedding Photograph 10.",
      category: "traditional",
      aspect: "portrait",
    },
  ],
  rsvp: {
    enabled: true,
    maxGuests: 6,
  },
  audio: {
    enabled: true,
    title: "Mangala Vaadhyam",
    subtitle: "Nadaswaram & Thavil Traditional Wedding Harmony",
    src: "/audio/seetha-kalyana.mp3",
  },
};
