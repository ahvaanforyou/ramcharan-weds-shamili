import type { StaticImageData } from "next/image";
import bridePortrait from "../../public/images/bride.jpeg";
import couplePortrait from "../../public/images/gallery-1.jpeg";
import secondCouplePortrait from "../../public/images/gallery-2.jpeg";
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
    iso: string;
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
    couple: couplePortrait,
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
    iso: "2026-11-13T04:04:00+05:30",
    dateFormatted: "Friday, November 13, 2026",
    dayFormatted: "Friday",
    muhurthamTime: "4:04 AM",
    muhurthamTelugu: "శుభ ముహూర్తం : ఉదయం 4:04 నిమిషములకు",
    teluguTithi: "",
    timezone: "Asia/Kolkata",
  },
  events: [
    {
      id: "event-dinner",
      title: "Dinner",
      teluguTitle: "విందు",
      date: "12 November 2026",
      time: "7:00 PM",
      venue: "CMR Function Hall",
      address: "Venkojipalem, Visakhapatnam, Andhra Pradesh",
      googleMapsUrl: "https://share.google/hqMh944DY5CgXatfD",
      icon: "kalash",
    },
    {
      id: "event-muhurtham",
      title: "Muhurtham",
      teluguTitle: "శుభ ముహూర్తం",
      date: "13 November 2026",
      time: "4:04 AM",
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
      src: couplePortrait,
      caption: "Ram Charan and Shamili – Wedding Photograph 1.",
      category: "traditional",
      aspect: "portrait",
    },
    {
      id: "photo-2",
      src: secondCouplePortrait,
      caption: "Ram Charan and Shamili – Wedding Photograph 2.",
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
