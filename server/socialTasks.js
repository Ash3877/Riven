// Sosyal görevlerin içerikleri. Bu dosyada sadece veri var, kod yok.
// Bilgiler uydurulmaz: her görev resmi bir kaynağa dayanır ve kaynak görevin altında gösterilir.
// key hiç değiştirilmez, çünkü veritabanında (social_completions.task_key) bu tutulur.

const READY = "Ready.gov (FEMA)";

// Haftalık afet görevleri. Her pazartesi sıradaki görev gelir, liste bitince başa döner.
export const WEEKLY_TASKS = [
  {
    key: "assembly-area",
    title: "Find your nearest emergency assembly area",
    description: "Look up the safe gathering areas closest to your home and walk the route once.",
    sourceName: "e-Devlet: AFAD Emergency Assembly Area Lookup",
    sourceUrl: "https://www.turkiye.gov.tr/afet-ve-acil-durum-yonetimi-acil-toplanma-alani-sorgulama",
  },
  {
    key: "emergency-kit",
    title: "Build an emergency supply kit",
    description: "Gather water, non-perishable food, a flashlight, a radio and a first aid kit for several days.",
    sourceName: READY,
    sourceUrl: "https://www.ready.gov/kit",
  },
  {
    key: "family-plan",
    title: "Make a family emergency plan",
    description: "Agree with your household on how you will get alerts, where you will shelter and how you will contact each other.",
    sourceName: READY,
    sourceUrl: "https://www.ready.gov/plan",
  },
  {
    key: "drop-cover-hold",
    title: "Practice Drop, Cover, Hold On",
    description: "Drop to your hands and knees, cover your head and neck, and hold on until the shaking stops.",
    sourceName: READY,
    sourceUrl: "https://www.ready.gov/earthquakes",
  },
  {
    key: "secure-furniture",
    title: "Secure heavy furniture at home",
    description: "Find tall or heavy items like bookcases that could fall in an earthquake and fix them to the wall.",
    sourceName: READY,
    sourceUrl: "https://www.ready.gov/earthquakes",
  },
  {
    key: "fire-escape",
    title: "Plan two ways out of every room",
    description: "Make a home fire escape plan with two exits from each room and practice it with your household.",
    sourceName: READY,
    sourceUrl: "https://www.ready.gov/home-fires",
  },
  {
    key: "smoke-alarm",
    title: "Check your smoke alarms",
    description: "Make sure there is a working smoke alarm on every level of your home and test its battery.",
    sourceName: READY,
    sourceUrl: "https://www.ready.gov/home-fires",
  },
  {
    key: "shut-off-utilities",
    title: "Learn how to shut off gas, water and electricity",
    description: "Find the main gas valve, water valve and electrical panel at home and learn how to turn them off.",
    sourceName: READY,
    sourceUrl: "https://www.ready.gov/safety-skills",
  },
  {
    key: "fire-extinguisher",
    title: "Find your fire extinguisher",
    description: "Check where the fire extinguisher is at home, school or work, and make sure it is up to date.",
    sourceName: READY,
    sourceUrl: "https://www.ready.gov/safety-skills",
  },
  {
    key: "first-aid",
    title: "Learn about first aid and CPR courses",
    description: "Find a first aid and CPR class you could join and learn what it teaches.",
    sourceName: READY,
    sourceUrl: "https://www.ready.gov/safety-skills",
  },
  {
    key: "important-documents",
    title: "Protect your important documents",
    description: "Make secure digital copies of your ID and other important records and keep them in a safe place.",
    sourceName: READY,
    sourceUrl: "https://www.ready.gov/financial-preparedness",
  },
  {
    key: "emergency-alerts",
    title: "Check emergency alerts on your phone",
    description: "Open your phone settings and make sure emergency alerts are turned on.",
    sourceName: READY,
    sourceUrl: "https://www.ready.gov/alerts",
  },
  {
    key: "flood-safety",
    title: "Learn how to stay safe in a flood",
    description: "Learn why you should never walk, swim or drive through flood water and where you would shelter.",
    sourceName: READY,
    sourceUrl: "https://www.ready.gov/floods",
  },
  {
    key: "power-outage",
    title: "Prepare for a power outage",
    description: "Learn how to keep food safe and why generators and gas stoves must never be used to heat indoors.",
    sourceName: READY,
    sourceUrl: "https://www.ready.gov/power-outages",
  },
  {
    key: "extreme-heat",
    title: "Learn the signs of heat illness",
    description: "Learn how heat illness looks, find cool places nearby and check on older neighbors in hot weather.",
    sourceName: READY,
    sourceUrl: "https://www.ready.gov/heat",
  },
  {
    key: "pets",
    title: "Include your pets in your plan",
    description: "Prepare food, water, medicine and a carrier for your pet, and make sure it can be identified.",
    sourceName: READY,
    sourceUrl: "https://www.ready.gov/pets",
  },
  {
    key: "landslides",
    title: "Learn the warning signs of a landslide",
    description: "Learn signs like new cracks, sticking doors and leaning trees, and what to do if a slide starts.",
    sourceName: READY,
    sourceUrl: "https://www.ready.gov/landslides-debris-flow",
  },
  {
    key: "tsunamis",
    title: "Learn what to do in a tsunami",
    description: "Learn why you should move to high ground right after a strong earthquake near the coast.",
    sourceName: READY,
    sourceUrl: "https://www.ready.gov/tsunamis",
  },
  {
    key: "wildfires",
    title: "Learn how to prepare for wildfires",
    description: "Learn how to keep the area around a home clear and what to do when smoke reaches your area.",
    sourceName: READY,
    sourceUrl: "https://www.ready.gov/wildfires",
  },
  {
    key: "water-safety",
    title: "Learn how drowning can be prevented",
    description: "Learn the simple steps that protect children and adults around water.",
    sourceName: "World Health Organization",
    sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/drowning",
  },
  {
    key: "get-involved",
    title: "Find a way to help your community",
    description: "Learn how you can volunteer, donate to recognized relief organizations or join a response team.",
    sourceName: READY,
    sourceUrl: "https://www.ready.gov/volunteer",
  },
];

// Farkındalık günleri: her yıl aynı tarihte. Bugün sayfasında sadece o gün bilgi kartı olarak görünür.
// month 1-12, day 1-31. Tarihler resmi sayfalardan kontrol edildi.
export const AWARENESS_DAYS = [
  {
    key: "world-water-day",
    month: 3,
    day: 22,
    title: "World Water Day",
    description: "A day about the global water crisis and access to safe drinking water and sanitation for everyone.",
    sourceName: "United Nations",
    sourceUrl: "https://www.un.org/en/observances/water-day",
  },
  {
    key: "mine-awareness-day",
    month: 4,
    day: 4,
    title: "International Day for Mine Awareness",
    description: "A day to raise awareness of landmines and support mine action around the world.",
    sourceName: "United Nations",
    sourceUrl: "https://www.un.org/en/observances/mine-awareness-day",
  },
  {
    key: "world-environment-day",
    month: 6,
    day: 5,
    title: "World Environment Day",
    description: "The United Nations' main day for encouraging awareness and action to protect the environment.",
    sourceName: "United Nations",
    sourceUrl: "https://www.un.org/en/observances/environment-day",
  },
  {
    key: "world-mental-health-day",
    month: 10,
    day: 10,
    title: "World Mental Health Day",
    description: "A day to raise awareness of mental health issues and support for mental health worldwide.",
    sourceName: "World Health Organization",
    sourceUrl: "https://www.who.int/campaigns/world-mental-health-day",
  },
  {
    key: "disaster-risk-reduction-day",
    month: 10,
    day: 13,
    title: "International Day for Disaster Risk Reduction",
    description: "A day that promotes a culture of risk awareness and celebrates how communities reduce their exposure to disasters.",
    sourceName: "United Nations",
    sourceUrl: "https://www.un.org/en/observances/disaster-reduction-day",
  },
  {
    key: "persons-with-disabilities-day",
    month: 12,
    day: 3,
    title: "International Day of Persons with Disabilities",
    description: "A day for the rights of persons with disabilities and their full and equal participation in society.",
    sourceName: "United Nations",
    sourceUrl: "https://www.un.org/en/observances/day-of-persons-with-disabilities",
  },
];

// Ekstra görevler: isteğe bağlı küçük sosyal sorumluluk görevleri. Her gün sırayla 2 tanesi gelir.
const ACT_NOW = "United Nations ActNow";
const ACT_NOW_URL = "https://www.un.org/en/actnow/ten-actions";

export const EXTRA_TASKS = [
  {
    key: "walk-or-bike",
    title: "Walk, bike or take public transport today",
    description: "Leave the car for one trip. It cuts emissions and is good for your health.",
    sourceName: ACT_NOW,
    sourceUrl: ACT_NOW_URL,
  },
  {
    key: "save-energy",
    title: "Save energy at home",
    description: "Turn off lights and devices you are not using, and turn the heating or cooling down a little.",
    sourceName: ACT_NOW,
    sourceUrl: ACT_NOW_URL,
  },
  {
    key: "eat-vegetables",
    title: "Have a vegetable-based meal",
    description: "Eating more vegetables and fewer animal products lowers your environmental impact.",
    sourceName: ACT_NOW,
    sourceUrl: ACT_NOW_URL,
  },
  {
    key: "less-food-waste",
    title: "Throw away less food",
    description: "Buy only what you need, use your leftovers and plan your meals.",
    sourceName: ACT_NOW,
    sourceUrl: ACT_NOW_URL,
  },
  {
    key: "repair-reuse",
    title: "Repair or reuse something",
    description: "Fix or reuse an item instead of buying a new one, and recycle what you can.",
    sourceName: ACT_NOW,
    sourceUrl: ACT_NOW_URL,
  },
  {
    key: "clean-up",
    title: "Clean up your surroundings",
    description: "Pick up litter in your street, park or campus.",
    sourceName: ACT_NOW,
    sourceUrl: ACT_NOW_URL,
  },
  {
    key: "speak-up",
    title: "Talk to a friend about a cause you care about",
    description: "Sharing what you learned encourages others to act too.",
    sourceName: ACT_NOW,
    sourceUrl: ACT_NOW_URL,
  },
  {
    key: "move-more",
    title: "Be physically active today",
    description: "Any amount of physical activity is better than none. Take a walk or use the stairs.",
    sourceName: "World Health Organization",
    sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/physical-activity",
  },
  {
    key: "blood-donation",
    title: "Find out where you can donate blood",
    description: "Safe blood saves lives, and it depends on voluntary donors.",
    sourceName: "World Health Organization",
    sourceUrl: "https://www.who.int/campaigns/world-blood-donor-day",
  },
  {
    key: "volunteer",
    title: "Look for a local volunteering opportunity",
    description: "Find a group in your area that helps people before, during or after emergencies.",
    sourceName: READY,
    sourceUrl: "https://www.ready.gov/volunteer",
  },
];
