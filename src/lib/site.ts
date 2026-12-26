import config from "../../seo-pages.json";

export const { origin, industrialBatch, platforms } = config;
export const industrialPath = "/trainings/industrial-training-" + industrialBatch.toLowerCase().replace(" ", "-");
export const legacyTrainingPaths = [
  "/trainings/industrial-training-november-2026",
  "/trainings/industrial-training-november-2027",
];
export const intakeMessage = `The next batch starts in ${industrialBatch}. Ask about the joining date, fees and available places.`;
export const shiftOrigin = "https://shift.melmaatech.in";
export const trainingYear = industrialBatch.split(" ")[1];

/** Verified business identity and contact details shared across UI and structured data. */
export const business = {
  name: "Melmaa Tech",
  groupName: "Melmaa Group",
  url: origin + "/",
  locale: "en_IN",
  language: "en-IN",
  description:
    "Melmaa Tech provides custom software, web and mobile app development, enterprise solutions, digital marketing, logo design, and practical IT training in Eluru, Andhra Pradesh.",
  logo: origin + "/assets/MelmaatechLogo.PNG",
  defaultSocialImage: origin + "/assets/melmaa-social.png",
  email: "support@melmaa.com",
  phone: "+91 7997280049",
  phoneE164: "+91-7997280049",
  phoneHref: "tel:+917997280049",
  secondaryPhone: "+91 9640591713",
  secondaryPhoneHref: "tel:+919640591713",
  whatsappUrl: "https://wa.me/message/OOSBDBV3X7ZNM1",
  mapsUrl: "https://maps.app.goo.gl/9GxTZC8V6DE4WKvM6",
  bookingLink: "melmaatech/30min",
  address: {
    streetAddress: "3D-5-1/6, Western Street, Near LBC School",
    district: "West Godavari",
    addressLocality: "Eluru",
    addressRegion: "Andhra Pradesh",
    postalCode: "534001",
    addressCountry: "IN",
    countryName: "India",
  },
  addressLine: "3D-5-1/6, Western Street, Near LBC School, Eluru, West Godavari, Andhra Pradesh 534001, India",
  hours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], label: "Monday - Friday", display: "9:00 AM - 6:00 PM", opens: "09:00", closes: "18:00" },
    { days: ["Saturday"], label: "Saturday", display: "10:00 AM - 4:00 PM", opens: "10:00", closes: "16:00" },
    { days: ["Sunday"], label: "Sunday", display: "Closed", opens: null, closes: null },
  ],
  founder: {
    name: "Shaik Charuk",
    jobTitle: "Founder & CEO, Melmaa Group",
    sameAs: [
      "https://linkedin.com/in/shaik-charuk-637376146",
      "https://twitter.com/shaikcharuk",
      "https://www.facebook.com/shaikcharuk",
      "https://www.instagram.com/shaikcharuk",
    ],
  },
  sameAs: [
    "https://in.linkedin.com/company/melmaa-tech",
    "https://www.instagram.com/melmaatech",
  ],
  servicesSummary: [
    "Custom Software Development",
    "Website Development",
    "Mobile App Development",
    "Enterprise Software Development",
    "Digital Marketing",
    "Logo Design",
    "IT Training & Industrial Training",
  ],
} as const;

export const organizationId = origin + "/#organization";
export const websiteId = origin + "/#website";
export const localBusinessId = origin + "/#localbusiness";

export const organizationSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": organizationId,
  name: business.name,
  url: business.url,
  logo: {
    "@type": "ImageObject",
    url: business.logo,
    width: 2310,
    height: 1600,
  },
  description: business.description,
  email: business.email,
  telephone: business.phoneE164,
  founder: {
    "@type": "Person",
    name: business.founder.name,
    jobTitle: business.founder.jobTitle,
    sameAs: business.founder.sameAs,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.streetAddress,
    addressLocality: business.address.addressLocality,
    addressRegion: business.address.addressRegion,
    postalCode: business.address.postalCode,
    addressCountry: business.address.addressCountry,
  },
  areaServed: [
    { "@type": "City", name: "Eluru" },
    { "@type": "State", name: "Andhra Pradesh" },
    { "@type": "Country", name: "India" },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: business.phoneE164,
      contactType: "customer service",
      email: business.email,
      areaServed: "IN",
      availableLanguage: ["English", "Telugu"],
    },
  ],
  knowsAbout: business.servicesSummary,
  sameAs: business.sameAs,
};

export const websiteSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": websiteId,
  name: business.name,
  url: business.url,
  inLanguage: business.language,
  publisher: { "@id": organizationId },
};

const localBusinessSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": localBusinessId,
  name: business.name,
  url: business.url,
  image: business.defaultSocialImage,
  logo: business.logo,
  description: business.description,
  telephone: business.phoneE164,
  email: business.email,
  parentOrganization: { "@id": organizationId },
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.streetAddress,
    addressLocality: business.address.addressLocality,
    addressRegion: business.address.addressRegion,
    postalCode: business.address.postalCode,
    addressCountry: business.address.addressCountry,
  },
  hasMap: business.mapsUrl,
  openingHoursSpecification: business.hours
    .filter((entry): entry is typeof entry & { opens: string; closes: string } => entry.opens !== null && entry.closes !== null)
    .map(entry => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: entry.days,
      opens: entry.opens,
      closes: entry.closes,
    })),
  areaServed: [
    { "@type": "City", name: "Eluru" },
    { "@type": "State", name: "Andhra Pradesh" },
    { "@type": "Country", name: "India" },
  ],
  sameAs: business.sameAs,
};

function breadcrumb(...items: [string, string][]) {
  return {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"], ...items].map(([name, path], index) => ({
      "@type": "ListItem", position: index + 1, name, item: origin + path,
    })),
  };
}

function webPage(path: string, name: string, description: string, type = "WebPage", extra: Record<string, unknown> = {}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": origin + path + "#webpage",
    url: origin + path,
    name,
    description,
    inLanguage: business.language,
    isPartOf: { "@id": websiteId },
    about: { "@id": organizationId },
    ...extra,
  };
}

const courseName = "Industrial Training for Diploma Students – " + industrialBatch;
const course = {
  "@context": "https://schema.org", "@type": "Course",
  "@id": origin + industrialPath + "#course",
  name: courseName,
  description: "Six months of Full Stack Java, databases, web development and AI tools with practical projects and career preparation for diploma students.",
  url: origin + industrialPath,
  inLanguage: business.language,
  provider: { "@type": "Organization", "@id": organizationId, name: business.name, url: business.url },
  audience: { "@type": "EducationalAudience", educationalRole: "Diploma student" },
  teaches: ["Core Java", "Advanced Java", "Java Frameworks", "MySQL", "Oracle", "Supabase", "HTML", "CSS", "JavaScript", "AI Tools", "Git", "GitHub"],
  educationalCredentialAwarded: "Certificate of Completion",
  timeRequired: "P6M",
  hasCourseInstance: {
    "@type": "CourseInstance", name: industrialBatch + " batch",
    courseMode: ["online", "onsite"], duration: "P6M",
    location: {
      "@type": "Place",
      name: "Melmaa Tech, Eluru, Andhra Pradesh, India",
      address: {
        "@type": "PostalAddress",
        streetAddress: business.address.streetAddress,
        addressLocality: business.address.addressLocality,
        addressRegion: business.address.addressRegion,
        postalCode: business.address.postalCode,
        addressCountry: business.address.addressCountry,
      },
    },
  },
};

export type Page = {
  path: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  schemas: Record<string, unknown>[];
};

const shared = { image: business.defaultSocialImage, imageAlt: "Melmaa Tech software development and training" };
const trainingImage = { image: origin + "/assets/training-social.png", imageAlt: courseName + " | Full Stack Java with AI" };

const homeTitle = "Software Development & IT Training in Eluru | Melmaa Tech";
const homeDesc = "Build custom websites, mobile apps and business software with Melmaa Tech in Eluru. Explore IT training, internships and platforms for colleges.";
const careersTitle = "Career Opportunities at Melmaa Tech | Careers";
const careersDesc = "View current role listings and career information from Melmaa Tech in Eluru, Andhra Pradesh. Contact the team to confirm openings and application details.";
const contactTitle = "Contact Melmaa Tech | Eluru, Andhra Pradesh";
const contactDesc = "Contact Melmaa Tech in Eluru, Andhra Pradesh about software projects, training and campus platforms. Call +91 7997280049 or email support@melmaa.com.";
const platformsTitle = "Education Platforms for Students & Colleges | Melmaa Tech";
const platformsDesc = "Explore Sadhana for coding, ECET for AP and TS mock tests, Attendra for attendance and ATS Pilot for resumes. Tools for educational institutions and training.";
const trainingsTitle = `IT Training & Internships in Eluru ${trainingYear} | Melmaa Tech`;
const trainingsDesc = `Explore IT courses, internships and placement training in Eluru. See the ${industrialBatch} Full Stack Java with AI industrial training batch for diploma students.`;
const industrialTitle = `Diploma Industrial Training ${industrialBatch} | Java & AI | Melmaa Tech`;
const industrialDesc = `Explore the ${industrialBatch} industrial training batch for diploma students in Eluru and online. Learn Full Stack Java with AI in six months. Enquire about fees.`;

export const pages: Page[] = [
  {
    ...shared,
    path: "/",
    title: homeTitle,
    description: homeDesc,
    schemas: [webPage("/", homeTitle, homeDesc)],
  },
  {
    ...shared,
    path: "/careers",
    title: careersTitle,
    description: careersDesc,
    schemas: [
      webPage("/careers", careersTitle, careersDesc, "CollectionPage"),
      breadcrumb(["Careers", "/careers"]),
    ],
  },
  {
    ...shared,
    path: "/contact",
    title: contactTitle,
    description: contactDesc,
    schemas: [
      webPage("/contact", contactTitle, contactDesc, "ContactPage", { mainEntity: { "@id": localBusinessId } }),
      localBusinessSchema,
      breadcrumb(["Contact", "/contact"]),
    ],
  },
  {
    path: "/platforms",
    title: platformsTitle,
    description: platformsDesc,
    image: origin + "/assets/platforms-social.png",
    imageAlt: "Sadhana, ECET, Attendra and ATS Pilot by Melmaa Tech",
    schemas: [
      webPage("/platforms", platformsTitle, platformsDesc, "CollectionPage"),
      breadcrumb(["Our Platforms", "/platforms"]),
      {
        "@context": "https://schema.org", "@type": "ItemList", name: "Our Platforms",
        itemListElement: platforms.map(({ name, description, url }, index) => ({
          "@type": "ListItem", position: index + 1,
          item: {
            "@type": "WebApplication",
            name,
            description,
            url,
            applicationCategory: "EducationalApplication",
            operatingSystem: "Any",
            provider: { "@id": organizationId },
          },
        })),
      },
    ],
  },
  {
    ...trainingImage,
    path: "/trainings",
    title: trainingsTitle,
    description: trainingsDesc,
    schemas: [
      webPage("/trainings", trainingsTitle, trainingsDesc, "CollectionPage"),
      breadcrumb(["Trainings", "/trainings"]),
    ],
  },
  {
    ...trainingImage,
    path: industrialPath,
    title: industrialTitle,
    description: industrialDesc,
    schemas: [
      webPage(industrialPath, industrialTitle, industrialDesc, "WebPage", { mainEntity: { "@id": origin + industrialPath + "#course" } }),
      course,
      breadcrumb(["Trainings", "/trainings"], ["Industrial Training", industrialPath]),
    ],
  },
];

export const schemaIds: Record<string, string> = {
  Organization: "organization-schema",
  WebSite: "website-schema",
  WebPage: "webpage-schema",
  CollectionPage: "webpage-schema",
  ContactPage: "webpage-schema",
  ProfessionalService: "localbusiness-schema",
  Course: "course-schema",
  BreadcrumbList: "breadcrumb-schema",
  ItemList: "platform-list-schema",
};
