// All New ITC content lives here so the client can update it in one place.
// Items marked "TO CONFIRM" in the content brief are flagged below.

export const site = {
  name: "New ITC Training Center",
  legalName: "New ITC Professional Training Center",
  tagline: "Professional beauty training in Gongabu, Kathmandu",
  description:
    "Professional beauty training centre in Gongabu, Kathmandu, helping students build a career in the beauty industry with experienced trainers.",
  announcement: "Admission Open — FREE 1-Day Workshop included. Limited seats.",
  phones: {
    admissions: "9841045919",
    salon: "9713007154",
  },
  // TO CONFIRM: which number is on WhatsApp. Using the admissions line for now.
  whatsapp: "9779841045919",
  email: "newict77@gmail.com",
  address: {
    line1: "Binod Complex, 2nd Floor",
    line2: "Ganeshthan, Gongabu",
    city: "Kathmandu 44600, Nepal",
    landmark: "Near Gongabu Chowk",
  },
  // TO CONFIRM: exact Google Maps pin.
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Binod+Complex+Ganeshthan+Gongabu+Kathmandu",
  social: {
    facebook: "https://www.facebook.com/newitctrainingcenter",
    facebookReviews: "https://www.facebook.com/newitctrainingcenter/reviews",
    facebookReels: "https://www.facebook.com/newitctrainingcenter/reels_tab",
    instagram: "https://www.instagram.com/umanewitc",
    messenger: "https://m.me/newitctrainingcenter",
  },
} as const;

export const nav = [
  { label: "Courses", href: "#courses" },
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
];

export const menu = [
  { label: "Courses", href: "#courses" },
  { label: "Why New ITC", href: "#why" },
  { label: "Your Career", href: "#career" },
  { label: "Salon Services", href: "#services" },
  { label: "Student Reviews", href: "#reviews" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const courses = [
  "Full Beauty Class",
  "Advanced Beauty Training",
  "Ladies Hair Dressing",
  "Male Hair Dressing",
  "Master Makeup",
  "Master Nail & Nail Art",
  "Eye Lashes Extension",
  "Master Coloring Class",
  "Russian Hair Style Training",
];

export const enquiryCourses = [...courses, "Self Makeup Course"];

export const features = [
  {
    title: "Job Guarantee Support",
    body: "We stay with you after graduation, helping you take the step from classroom to salon chair.",
    icon: "badge",
  },
  {
    title: "Practical + Professional",
    body: "Theory and hands-on practice together, with live demonstrations on real models in a working salon.",
    icon: "hands",
  },
  {
    title: "Skilled Trainers",
    body: "Learn modern techniques step by step from experienced trainers who work in the industry every day.",
    icon: "spark",
  },
  {
    title: "Free 1-Day Workshop",
    body: "Every admission includes a free 1-day workshop, so you can feel the classroom before you begin.",
    icon: "flower",
  },
];

export const learningPath = [
  "Free 1-day workshop",
  "Theory classes",
  "Practice on real models",
  "Certificate of completion",
  "Job guarantee support",
];

export const careers = [
  "Salon Beautician",
  "Hair Stylist",
  "Makeup Artist",
  "Nail Technician",
  "Lash Technician",
  "Your Own Parlour",
];

export const reasons = [
  "Job Support",
  "Hands-on Training",
  "Certificate",
  "Expert Trainers",
  "Free Workshop",
];

export const salonServices = [
  "Keratin hair treatment",
  "Haircuts & blow-dry styling",
  "Hair colouring",
  "Makeup",
  "Nail services",
];

export const testimonials = [
  {
    quote:
      "Just finished my self makeup course and loved it — really professional teaching. Thank you Rashmi Mam.",
    name: "Sudha Shrestha",
    role: "Self Makeup Course",
  },
  {
    quote:
      "I took the self makeup class and found it excellent; now I feel confident. Good environment and positive vibes — 100% recommended.",
    name: "Sabina Ranabhat Khadgi",
    role: "Self Makeup Course",
  },
  {
    quote:
      "One of the best training centres if you really want to learn and continue your journey as a beautician.",
    name: "De Ke Sherpa",
    role: "Student",
  },
  {
    quote: "I first learned here too — both theory and practical are very good.",
    name: "Bhima Rm Snwr",
    role: "Former Student",
  },
  {
    quote: "Good training, very professional way of teaching.",
    name: "Sabina Khatri",
    role: "Student",
  },
  {
    quote: "I have been joining the nail class and it's going very well.",
    name: "Sushila Thapa",
    role: "Nail Class Student",
  },
  {
    quote: "Did my keratin service here — it was great.",
    name: "Sharmila KC Kusari",
    role: "Salon Client",
  },
  {
    quote: "Impressed with the friendly staff.",
    name: "Monica Lama",
    role: "Facebook Review",
  },
];

export const images = {
  logo: "/images/logo.png",
  certificates: "/images/certificates.webp",
  ringLight: "/images/team-ring-light.webp",
  classroom: "/images/fb-3.jpg",
  holiPair: "/images/fb-2.jpg",
  holiPairTwo: "/images/fb-4.jpg",
  holiFour: "/images/fb-5.jpg",
  holiThree: "/images/fb-6.jpg",
  teamTrio: "/images/fb-7.jpg",
  teamTrioTwo: "/images/fb-8.jpg",
  courseNails: "/images/course-nails.webp",
  courseHair: "/images/course-hair.webp",
  courseManicure: "/images/course-manicure.webp",
  salonServices: "/images/salon-services.webp",
};

export const gallery = [
  { src: images.certificates, alt: "Graduates holding their New ITC certificates" },
  { src: images.ringLight, alt: "Makeup looks by New ITC students under the ring light" },
  { src: images.classroom, alt: "Students celebrating Holi in the New ITC training salon" },
  { src: images.holiFour, alt: "New ITC team under the salon chandelier" },
  { src: images.holiPair, alt: "Trainers at the blue feature wall" },
  { src: images.teamTrio, alt: "New ITC team on Holi" },
  { src: images.holiThree, alt: "Trainers celebrating Holi together" },
  { src: images.holiPairTwo, alt: "Students at the New ITC salon" },
];

export const telHref = (n: string) => `tel:+977${n}`;
export const formatPhone = (n: string) => `${n.slice(0, 3)}.${n.slice(3, 6)}.${n.slice(6)}`;
