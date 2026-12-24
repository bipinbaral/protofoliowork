export interface ProjectDetails {
  description?: string;
  services?: string[];
  tools?: string[];
  colorPalette?: { name: string; hex: string; }[];
  gallery?: string[];
  brandingImages?: string[];
  logoDesigns?: string[];
  externalLinks?: { label: string; url: string }[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  link?: string;
  year?: string;
  tags?: string[];
  isCollection?: boolean;
  details?: ProjectDetails;
  facebookReelUrl?: string;
  videoUrl?: string;
}

export interface CaseStudyData {
  companyBackground?: string;
  logoStory?: string;
  designChallenge?: string;
  designProcess?: {
    discovery?: string[];
    strategy?: string[];
    identityDesign?: string[];
  };
  colorPalette?: { name: string; hex: string; purpose?: string }[];
  typography?: { name: string; type: string; sample: string }[];
  logoVariations?: { id: string; image: string; type: string }[];
  brandMockups?: { title: string; image?: string }[];
  finalDeliverables?: string[];
}

export interface DetailedProject extends Project {
  caseStudy?: CaseStudyData;
  galleryImages?: string[];
  tools?: string[];
  deliverables?: string[];
}

export const collectionLogoDesign: DetailedProject[] = [
  {
    id: "pinak-interior",
    title: "Pinak Interior and Construction",
    category: "Construction Company",
    image: "/images/branding/pinak/pinaklogo-with-branding.jpg",
    link: "",
    year: "2020",
    tools: ["Illustrator"],
    galleryImages: [
      "/images/branding/pinak/pinaklogo-with-branding.jpg"
    ]
  },
  {
    id: "altiscale-lab",
    title: "Altiscale Lab",
    category: "Logo, Branding",
    image: "/images/branding/altiscalelab/logowithbranding.jpg",
    link: "",
    year: "2026",
    tools: ["Illustrator"],
    galleryImages: [
      "/images/branding/altiscalelab/logowithbranding.jpg"
    ]
  },
  {
    id: "lhotse-aus",
    title: "Lhotse Aus",
    category: "Logo, Branding",
    image: "/images/branding/lhotseaus/lhotselogowithbranding.jpg",
    link: "",
    year: "2026",
    tools: ["Illustrator"],
    galleryImages: [
      "/images/branding/lhotseaus/lhotselogowithbranding.jpg"
    ]
  }
];

export const collectionPosterDesigns: DetailedProject[] = [
  {
    id: "poster-sample-1",
    title: "Sample Poster Project 1",
    category: "Design",
    image: "/images/Posters.jpg",
    link: "",
    year: "2023",
    galleryImages: ["/images/Posters.jpg"]
  },
  {
    id: "poster-sample-2",
    title: "Sample Poster Project 2",
    category: "Design",
    image: "/images/Posters.jpg",
    link: "",
    year: "2023",
    galleryImages: ["/images/Posters.jpg"]
  },
  {
    id: "poster-sample-3",
    title: "Sample Poster Project 3",
    category: "Design",
    image: "/images/Posters.jpg",
    link: "",
    year: "2023",
    galleryImages: ["/images/Posters.jpg"]
  }
];

export const collectionPrintMedia: DetailedProject[] = [
  {
    id: "graphic-social-media",
    title: "Social Media & Packaging",
    category: "Social Media, Packaging",
    image: "/images/graphics-design/social-media/socialmedia4.png",
    link: "",
    year: "2024",
    tools: ["Illustrator", "Photoshop"],
    galleryImages: [
      "/images/graphics-design/social-media/socialmedia1.png",
      "/images/graphics-design/social-media/socialmedia2.jpg",
      "/images/graphics-design/social-media/socialmedia3.png",
      "/images/graphics-design/social-media/socialmedia5.jpg",
      "/images/graphics-design/social-media/socialmedia6.jpg",
      "/images/graphics-design/social-media/socialmedia7.png",
      "/images/graphics-design/social-media/socialmedia8.jpg"
    ]
  },
  {
    id: "graphic-print-media",
    title: "Print Media",
    category: "Flex, T-shirts, Packging, Bags, Brochure, Flyers, Posters, Letterhead",
    image: "/images/graphics-design/print-design/print3.jpg",
    link: "",
    year: "2024",
    tools: ["InDesign", "Illustrator", "Photoshop"],
    galleryImages: [
      "/images/graphics-design/print-design/print1.jpg",
      "/images/graphics-design/print-design/print4.jpg"
    ]
  },
  {
    id: "graphic-thumbnail",
    title: "Thumbnail Design",
    category: "Youtube Thumbnails",
    image: "/images/graphics-design/thumbnail/thumbnail02.jpg",
    link: "",
    year: "2024",
    tools: ["Photoshop"],
    galleryImages: [
      "/images/graphics-design/thumbnail/thumbnail02.jpg"
    ]
  }
];

export const collectionPathStudyInUSA: DetailedProject[] = [
  {
    id: "path-sample-1",
    title: "Sample Path Study Project 1",
    category: "Education",
    image: "/images/Path Study in USA.jpg",
    link: "",
    year: "2024",
    galleryImages: ["/images/Path Study in USA.jpg"]
  },
  {
    id: "path-sample-2",
    title: "Sample Path Study Project 2",
    category: "Education",
    image: "/images/Path Study in USA.jpg",
    link: "",
    year: "2024",
    galleryImages: ["/images/Path Study in USA.jpg"]
  },
  {
    id: "path-sample-3",
    title: "Sample Path Study Project 3",
    category: "Education",
    image: "/images/Path Study in USA.jpg",
    link: "",
    year: "2024",
    galleryImages: ["/images/Path Study in USA.jpg"]
  }
];

export const collectionUIUXDesign: DetailedProject[] = [
  {
    id: "uiux-packages",
    title: "Landing Page",
    category: "Hero Section, Cards, FAQs, Footer",
    image: "/images/uiux/first/cover image.jpg",
    link: "",
    year: "2023",
    tools: ["Figma", "Figma Make AI"],
    galleryImages: [
      "/images/uiux/first/Packages.jpg"
    ]
  },
  {
    id: "uiux-dashboard",
    title: "Dashboard Design",
    category: "Graphs, Chart, Summary, Listing",
    image: "/images/uiux/second/cover image.png",
    link: "",
    year: "2023",
    tools: ["Figma", "Figma Make AI"],
    galleryImages: [
      "/images/uiux/second/Dashboard.jpg"
    ]
  },
  {
    id: "uiux-sample-3",
    title: "Blog Content Page",
    category: "Blogs Section, Table of content, Comments, About Author",
    image: "/images/uiux/third/blogcontent.jpg",
    link: "",
    year: "2026",
    tools: ["Figma"],
    galleryImages: [
      "/images/uiux/third/blogcontent.jpg"
    ]
  },
  {
    id: "uiux-splito-app",
    title: "Splito - Expense Management App",
    category: "Mobile App, Overview, Activity, Insights, Settings",
    image: "/images/uiux/fourth/Cover 01.jpg",
    link: "",
    year: "2026",
    tools: ["Figma", "Mobile UI", "Prototyping"],
    galleryImages: [
      "/images/uiux/fourth/Overview 02.jpg",
      "/images/uiux/fourth/Activity 03.jpg",
      "/images/uiux/fourth/Insights 04.jpg",
      "/images/uiux/fourth/Setting 05.jpg"
    ]
  },
  {
    id: "uiux-splito-case-study",
    title: "Splito Product Design Case Study",
    category: "Complete UI/UX Case Study, Research & Wireframes",
    image: "/images/uiux/fifth/case-study-design-cover.webp",
    link: "",
    year: "2026",
    tools: ["Figma", "UX Research", "Case Study"],
    galleryImages: [
      "/images/uiux/fifth/case-study-design.webp"
    ]
  }
];

export const collectionProgramsInAus: DetailedProject[] = [
  {
    id: "aus-sample-1",
    title: "Sample AUS Program Project 1",
    category: "Education",
    image: "/images/Diploma Bachelor Masters AUS.jpg",
    link: "",
    year: "2022",
    galleryImages: ["/images/Diploma Bachelor Masters AUS.jpg"]
  },
  {
    id: "aus-sample-2",
    title: "Sample AUS Program Project 2",
    category: "Education",
    image: "/images/Diploma Bachelor Masters AUS.jpg",
    link: "",
    year: "2022",
    galleryImages: ["/images/Diploma Bachelor Masters AUS.jpg"]
  },
  {
    id: "aus-sample-3",
    title: "Sample AUS Program Project 3",
    category: "Education",
    image: "/images/Diploma Bachelor Masters AUS.jpg",
    link: "",
    year: "2022",
    galleryImages: ["/images/Diploma Bachelor Masters AUS.jpg"]
  }
];

export const collectionWebDesign: DetailedProject[] = [
  {
    id: "southern-pulse",
    title: "Southern Pulse",
    category: "Restaurant Website",
    image: "/images/webdevelopment/southern-pulse-cover.webp",
    link: "https://southernpulse.com.au/",
    year: "2026"
  },
  {
    id: "prerana-gyan-batika",
    title: "Prerana Gyan Batika",
    category: "Fullstack Development",
    image: "/images/webdevelopment/preranagyanbatika.png",
    link: "https://preranagyanbatika.vercel.app/",
    year: "2026",
    tools: ["Next.js", "TypeScript"]
  },
  {
    id: "altiscalelab",
    title: "Altiscale Lab",
    category: "Frontend Development",
    image: "/images/webdevelopment/altiscalelabs.png",
    link: "https://altiscalelabs.com/",
    year: "2026",
    tools: ["WordPress", "JavaScript", "PHP"]
  },
  {
    id: "chautariresort",
    title: "Chautari Resort",
    category: "Fullstack Development",
    image: "/images/webdevelopment/chautari resort.png",
    link: "https://chautari-psi.vercel.app/",
    year: "2026",
    tools: ["Next.js", "TypeScript", "Tailwind CSS"]
  }
];

export const collectionVideos: DetailedProject[] = [
  {
    id: "reel-fb-1",
    title: "Ai audio with caption",
    category: "Facebook Reel",
    image: "/images/videoediting.png",
    link: "https://www.facebook.com/reel/1320266946530657",
    facebookReelUrl: "https://www.facebook.com/reel/1320266946530657",
    year: "2026",
    tools: ["Video Editing"]
  },
  {
    id: "reel-fb-2",
    title: "Green screen with stock footages",
    category: "Facebook Reel",
    image: "/images/videoediting.png",
    link: "https://www.facebook.com/reel/1003153962532973",
    facebookReelUrl: "https://www.facebook.com/reel/1003153962532973",
    year: "2026",
    tools: ["Video Editing"]
  },
  {
    id: "reel-fb-3",
    title: "AI video generation",
    category: "Facebook Reel",
    image: "/images/videoediting.png",
    link: "https://www.facebook.com/reel/853401697707176",
    facebookReelUrl: "https://www.facebook.com/reel/853401697707176",
    year: "2026",
    tools: ["Video Editing"]
  },
  {
    id: "reel-fb-4",
    title: "Green screen footage",
    category: "Facebook Reel",
    image: "/images/videoediting.png",
    link: "https://www.facebook.com/reel/1077523584654138",
    facebookReelUrl: "https://www.facebook.com/reel/1077523584654138",
    year: "2026",
    tools: ["Video Editing"]
  },
  {
    id: "reel-fb-5",
    title: "Video transition",
    category: "Facebook Reel",
    image: "/images/videoediting.png",
    link: "https://www.facebook.com/reel/1313117007072167",
    facebookReelUrl: "https://www.facebook.com/reel/1313117007072167",
    year: "2024",
    tools: ["Video Editing"]
  }
];

export const collectionMotionDesign: DetailedProject[] = [
  {
    id: "motion-design-logo-animation",
    title: "Logo Animation",
    category: "Motion Design",
    image: "/images/motiongraphics.png",
    link: "/images/motiondesign/02logo-animation.mp4",
    videoUrl: "/images/motiondesign/02logo-animation.mp4",
    year: "2024",
    tools: ["After Effects", "Illustrator"]
  }
];

export const categoryCollections: Record<string, DetailedProject[]> = {
  "web-design": collectionWebDesign,
  "logo-design": collectionLogoDesign,
  "poster-designs": collectionPosterDesigns,
  "print-media": collectionPrintMedia,
  "path-study-in-usa": collectionPathStudyInUSA,
  "uiux-design": collectionUIUXDesign,
  "programs-in-aus": collectionProgramsInAus,
  "videos": collectionVideos,
  "motion-design": collectionMotionDesign,
};

export const recentWorks: Project[] = [
  {
    id: "recent-southern-pulse",
    title: "Southern Pulse - Restaurant Website",
    category: "Web Development",
    image: "/images/webdevelopment/southern-pulse-cover.webp",
    link: "https://southernpulse.com.au/",
    year: "2026",
    tags: ["Web", "Restaurant", "Website Design"],
    details: {
      description: "Website for Southern Pulse, a burger restaurant in Australia.",
      services: ["Web Design", "Web Development"],
    }
  },
  {
    id: "recent-splito",
    title: "Splito - Expense Management App",
    category: "UI/UX Design",
    image: "/images/recentwork/Cover 01.jpg",
    link: "/projects/uiux-design",
    year: "2026",
    tags: ["UI/UX", "Mobile App", "Figma"],
    details: {
      description: "AI-powered mobile expense management application with rich financial data visualization and intuitive navigation.",
      services: ["UI/UX Design", "Wireframing", "Prototyping"],
      tools: ["Figma", "Mobile UI"]
    }
  },
  {
    id: "recent-chautari",
    title: "Chautari Resort",
    category: "Web Development",
    image: "/images/recentwork/chautari resort.png",
    link: "https://chautari-psi.vercel.app/",
    year: "2026",
    tags: ["Fullstack", "Next.js", "Tailwind CSS"],
    details: {
      description: "Modern resort and hospitality platform featuring immersive visual showcase and seamless booking inquiries.",
      services: ["Web Development", "UI/UX Design", "Responsive Layout"],
      tools: ["Next.js", "TypeScript", "Tailwind CSS"]
    }
  },
  {
    id: "recent-graphics",
    title: "Graphic Design & Branding",
    category: "Graphics",
    image: "/images/recentwork/graphicss.png",
    link: "/projects/print-media",
    year: "2024",
    tags: ["Graphics", "Branding", "Print"],
    details: {
      description: "High-impact visual communication, marketing creatives, social media campaigns, and print branding.",
      services: ["Graphic Design", "Social Media Graphics", "Print Design"],
      tools: ["Photoshop", "Illustrator"]
    }
  },
  {
    id: "recent-uiux",
    title: "UI/UX Design Systems",
    category: "UI/UX",
    image: "/images/recentwork/uiuxx.png",
    link: "/projects/uiux-design",
    year: "2026",
    tags: ["UI/UX", "Web Design", "App Design"],
    details: {
      description: "User-centric digital experiences, wireframes, interaction design, and scalable design systems.",
      services: ["User Research", "Wireframing", "UI/UX Design"],
      tools: ["Figma", "Framer"]
    }
  },
  {
    id: "recent-webdev",
    title: "Web Development & Frontend",
    category: "Web Development",
    image: "/images/recentwork/webdevelopment.png",
    link: "/projects/web-design",
    year: "2026",
    tags: ["Web", "Fullstack", "React"],
    details: {
      description: "Performant, SEO-optimized modern web applications and responsive interactive websites.",
      services: ["Frontend Development", "Fullstack Development", "SEO"],
      tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"]
    }
  }
];

export const projects: Project[] = [
  {
    id: "logo-design",
    title: "Brand Identity",
    category: "Branding",
    image: "/images/Branding.png",
    link: "/projects/logo-design",
    year: "2023",
    tags: ["Logo"],
    isCollection: true,
    details: {
      description: "A comprehensive brand identity design focusing on modern aesthetics and timeless appeal.",
      services: ["Brand Strategy", "Logo Design", "Visual Identity"],
      tools: ["Illustrator", "Photoshop", "Figma"],
      colorPalette: [
        { name: "Primary", hex: "#1A1A1A" },
        { name: "Accent", hex: "#FF5733" },
        { name: "Neutral", hex: "#F4F4F4" }
      ],
      gallery: ["/images/branding/pinak/pinaklogo-with-branding.jpg", "/images/branding/altiscalelab/logowithbranding.jpg", "/images/branding/lhotseaus/lhotselogowithbranding.jpg"],
      brandingImages: ["/images/branding/pinak/pinaklogo-with-branding.jpg", "/images/branding/altiscalelab/logowithbranding.jpg", "/images/branding/lhotseaus/lhotselogowithbranding.jpg"],
      logoDesigns: ["/images/branding/pinak/pinaklogo-with-branding.jpg", "/images/branding/altiscalelab/logowithbranding.jpg", "/images/branding/lhotseaus/lhotselogowithbranding.jpg"],
    }
  },
  {
    id: "web-design",
    title: "Web",
    category: "Web Development",
    image: "/images/webdevelopment.png",
    link: "/projects/web-design",
    year: "2023",
    tags: ["Web", "Frontend"],
    isCollection: true,
    details: {
      description: "A sleek, high-performance web experience crafted for optimal user engagement and accessibility.",
      services: ["UI/UX Design", "Frontend Development", "Prototyping"],
      tools: ["Figma", "React", "Tailwind CSS"],
      gallery: ["/images/uiux.png", "/images/Path Study in USA.jpg"],
      brandingImages: ["/images/uiux.png"],
    }
  },
  {
    id: "print-media",
    title: "Graphic Design",
    category: "Graphics",
    image: "/images/graphicss.png",
    link: "/projects/print-media",
    year: "2024",
    tags: ["Posters", "Socaial Media"],
    isCollection: true,
    details: {
      description: "Bold and visually striking graphic design assets tailored for both print media and digital campaigns.",
      services: ["Print Design", "Social Media Graphics", "Illustration"],
      tools: ["Illustrator", "InDesign", "Photoshop"],
      gallery: ["/images/printmedia.jpg", "/images/Posters.jpg"],
      brandingImages: ["/images/printmedia.jpg"],
    }
  },
  {
    id: "videos",
    title: "Videos",
    category: "Video Editing",
    image: "/images/videoediting.png",
    link: "/projects/videos",
    year: "2024",
    tags: ["Video", "Ads", "Reels"],
    isCollection: true,
    details: {
      description: "Dynamic video editing and motion graphics designed to capture attention and tell compelling stories.",
      services: ["Video Editing", "Color Grading", "Sound Design"],
      tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
      gallery: ["/images/Path Study in USA.jpg", "/images/Diploma Bachelor Masters AUS.jpg"],
    }
  },
  {
    id: "uiux-design",
    title: "UI/UX Design",
    category: "UI/UX",
    image: "/images/uiuxx.png",
    link: "/projects/uiux-design",
    year: "2022",
    tags: ["UI/UX", "Web"],
    isCollection: true,
    details: {
      description: "Intuitive user interfaces built with a user-centric approach, balancing aesthetics with functionality.",
      services: ["User Research", "Wireframing", "UI Design"],
      tools: ["Figma", "Framer", "Sketch"],
      gallery: [
        "/images/uiux/first/cover image.jpg",
        "/images/uiux/second/cover image.png",
        "/images/uiux/third/blogcontent.jpg",
        "/images/uiux/fourth/Cover 01.jpg",
        "/images/uiux/fifth/case-study-design.webp"
      ],
    }
  },
  {
    id: "motion-design",
    title: "Motion Design",
    category: "Motion Design",
    image: "/images/motiongraphics.png",
    link: "/projects/motion-design",
    year: "2022",
    tags: ["Motion Design", "Animation"],
    isCollection: true,
    details: {
      description: "Fluid motion design that brings static assets to life, enhancing the overall brand experience.",
      services: ["2D Animation", "Motion Graphics", "Lottie Animations"],
      tools: ["After Effects", "Illustrator", "Cinema 4D"],
      gallery: ["/images/Diploma Bachelor Masters AUS.jpg", "/images/uiux.png"],
    }
  },
];

// Collections linked from the site's navigation. The others are reachable only
// by URL and hold sample content, so they are kept out of search results.
export const LISTED_COLLECTIONS = new Set(projects.map((p) => p.id));
