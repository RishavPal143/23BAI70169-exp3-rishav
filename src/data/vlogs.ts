export interface Vlog {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  thumbnail: string;
}

export const vlogs: Vlog[] = [
  {
    id: "1",
    title: "Exploring the Streets of Tokyo",
    description: "Join me on a walking tour through the vibrant neighborhoods of Tokyo.",
    fullDescription: "From the neon-lit alleys of Shinjuku to the peaceful temples of Asakusa, this vlog captures the incredible contrast that makes Tokyo one of the most fascinating cities in the world. We explore hidden ramen shops, visit the famous Shibuya crossing, and discover quiet gardens tucked between skyscrapers.",
    thumbnail: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&h=400&fit=crop",
  },
  {
    id: "2",
    title: "Homemade Pasta from Scratch",
    description: "Learn how to make authentic Italian pasta with just a few ingredients.",
    fullDescription: "In this cooking vlog, I walk you through the entire process of making fresh pasta at home — from mixing the dough to rolling it out and cutting it into perfect fettuccine. We also prepare a classic tomato basil sauce that pairs beautifully. No fancy equipment needed, just your hands and a rolling pin!",
    thumbnail: "https://images.unsplash.com/photo-1556761223-4c4282c73f77?w=600&h=400&fit=crop",
  },
  {
    id: "3",
    title: "Building My Dream PC Setup",
    description: "A complete walkthrough of my new gaming and productivity workstation.",
    fullDescription: "After months of research and saving up, I finally built my dream PC setup. This vlog covers everything from unboxing components to cable management, monitor calibration, and the final desk arrangement. Whether you're into gaming or creative work, there's something here for you.",
    thumbnail: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=600&h=400&fit=crop",
  },
  {
    id: "4",
    title: "Sunrise Hike at Grand Canyon",
    description: "Catching the first light over one of nature's greatest wonders.",
    fullDescription: "We started the hike at 4 AM to reach the rim just in time for sunrise, and it was absolutely worth it. The colors shifting across the canyon walls are something no photo can truly capture. This vlog documents the full trail, gear recommendations, and tips for planning your own Grand Canyon adventure.",
    thumbnail: "https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=600&h=400&fit=crop",
  },
  {
    id: "5",
    title: "A Day in My Life as a Freelancer",
    description: "What a typical workday looks like when you work for yourself.",
    fullDescription: "Freelancing sounds glamorous, but the reality is a mix of discipline, creativity, and a lot of coffee. In this vlog, I share my morning routine, how I manage client projects, tips for staying productive at home, and how I wind down after a long day of work.",
    thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop",
  },
  {
    id: "6",
    title: "Street Food Tour in Bangkok",
    description: "Tasting the best street food the Thai capital has to offer.",
    fullDescription: "Bangkok's street food scene is legendary, and in this vlog we dive deep into the flavors of Chinatown and Khao San Road. From crispy pad thai and mango sticky rice to grilled satay and fresh coconut ice cream — every bite is an explosion of flavor. Come hungry!",
    thumbnail: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop",
  },
];
