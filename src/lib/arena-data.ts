export const business = {
  name: "Arena Zone Fitness Club",
  phoneDisplay: "+91 92505 05090",
  phoneHref: "tel:+919250505090",
  address: "Gharbhare Road, Near Rao Kasal Public School, Block E, Kasna, Greater Noida, Uttar Pradesh 201312",
  shortAddress: "Kasna, Greater Noida",
  rating: 4.9,
  reviews: 63,
  tagline: "Train Strong. Live Strong.",
  instagram: "https://www.instagram.com/fitnesswithsumit__/",
  youtube: "https://youtube.com/@sumitsharma3967",
  management: "https://www.instagram.com/yashxrathi1_/",
  directions: "https://www.google.com/maps/dir/?api=1&destination=Gharbhare%20Road%2C%20Near%20Rao%20Kasal%20Public%20School%2C%20Block%20E%2C%20Kasna%2C%20Greater%20Noida%2C%20Uttar%20Pradesh%20201312",
  mapEmbed: "https://www.google.com/maps?q=Gharbhare%20Road%2C%20Near%20Rao%20Kasal%20Public%20School%2C%20Block%20E%2C%20Kasna%2C%20Greater%20Noida%2C%20Uttar%20Pradesh%20201312&output=embed",
  whatsapp: "https://wa.me/919250505090?text=Hi%20Arena%20Zone%20Fitness%20Club%2C%20I%20would%20like%20to%20know%20more%20about%20membership%20and%20training.",
} as const;

export const navItems = [
  ["Home", "home"], ["About", "about"], ["Trainer", "trainer"],
  ["Facilities", "facilities"], ["Training", "training"], ["Membership", "membership"],
  ["Reviews", "reviews"], ["Gallery", "facilities"], ["Contact", "contact"],
] as const;

export const benefits = [
  { icon: "Dumbbell", title: "Quality Equipment", text: "Train with quality equipment designed to support effective workouts." },
  { icon: "UserRoundCheck", title: "Expert Guidance", text: "Get support from knowledgeable and approachable trainers." },
  { icon: "ChartNoAxesCombined", title: "Technique First", text: "Focus on proper form, safe movement and sustainable progress." },
  { icon: "Users", title: "Supportive Environment", text: "A friendly atmosphere that makes training more enjoyable." },
  { icon: "Expand", title: "Spacious Area", text: "Enough room for a comfortable and effective workout." },
  { icon: "Snowflake", title: "Air-Conditioned", text: "A comfortable training environment throughout your session." },
] as const;

export const plans = [
  { name: "Basic", description: "A great start for your fitness journey.", features: ["Access to gym floor", "Quality equipment", "Supportive environment"], popular: false },
  { name: "Standard", description: "Perfect for consistent progress.", features: ["Access to gym floor", "Guidance from trainers", "Air-conditioned facility", "Spacious workout area"], popular: false },
  { name: "Premium", description: "For those who want more from their fitness.", features: ["Access to gym floor", "Trainer support", "Flexible workout options", "Priority assistance"], popular: true },
  { name: "Custom Plan", description: "Tell us your goals and we'll help you choose the right plan.", features: ["Personalized guidance", "Flexible options", "Support for your goals"], popular: false },
] as const;

export const training = [
  { title: "Strength Training", description: "Build strength with focused resistance work.", image: "equipment" },
  { title: "Personal Training", description: "Focused guidance for your individual goals.", image: "hero" },
  { title: "Functional Training", description: "Develop practical strength and conditioning.", image: "training" },
  { title: "Weight Training", description: "Progress through structured free-weight work.", image: "equipment" },
  { title: "Fitness & Conditioning", description: "Train movement, stamina and consistency.", image: "training" },
] as const;

export const reviews = [
  { name: "Sunil Sharma", text: "This gym is fantastic, largely thanks to the expertise and approachability of the coach. His deep knowledge of fitness and careful attention to technique make every workout better." },
  { name: "Ragini Batta", text: "The gym stands out for its knowledgeable and attentive coach, who prioritizes technique, safety, and personal progress. He is approachable and supportive." },
  { name: "Thakur Rajeev", text: "Abundant space for workout and extremely fine and premium gym equipment. Gym instructors and trainers are well behaved." },
] as const;
