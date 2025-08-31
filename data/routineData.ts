import { RoutineDay, Activity } from '../types';

// Define recurring daily habits in one place for easy management.
export const dailyHabits: Activity[] = [
  { 
    title: "My 5 Daily Prayers", 
    icon: "fa-solid fa-kaaba", 
    color: "teal", 
    items: ["Fajr (morning prayer)", "Dhuhr (midday prayer)", "Asr (afternoon prayer)", "Maghrib (sunset prayer)", "Isha (night prayer)"] 
  },
  {
    title: "Healthy Teeth",
    icon: "fa-solid fa-tooth",
    color: "cyan",
    items: ["Brush teeth well in the morning", "Brush teeth well before bedtime"]
  },
  { 
    title: "Tidy Up Time!", 
    icon: "fa-solid fa-broom", 
    color: "lime", 
    items: ["Put all toys back in their place after playing", "Help clear the table after meals"] 
  },
  { 
    title: "Screen Time Fun", 
    icon: "fa-solid fa-tv", 
    color: "violet", 
    items: ["Watch a favorite show (1 hour max)"] 
  }
];

// --- NEW DYNAMIC MEAL PLAN OPTIONS ---
const breakfastOptions = [
  "Anda Paratha (flatbread with egg), with a side of plain yogurt.",
  "Oatmeal porridge made with milk, topped with honey, sliced bananas & almonds.",
  "Suji Halwa (semolina pudding) made with milk and a handful of mixed nuts.",
  "Weet-Bix with warm milk, fresh berries, and a sprinkle of pumpkin seeds.",
  "French toast with a drizzle of maple syrup and a side of fresh fruit salad.",
  "Fruity Lassi smoothie (mango or banana) with a side of buttered toast.",
  "Scrambled eggs with a pinch of cheese, served with a slice of wholemeal toast.",
  "Mini pancakes with yogurt, sliced strawberries, and a drizzle of honey."
];

const lunchOptions = [
  "Mild chicken karahi with soft naan bread or roti.",
  "Daal Chawal (lentils and rice) with a side of cucumber and yogurt salad.",
  "Mild Butter Chicken with rice and a small side of steamed carrots.",
  "Keema naan (flatbread with minced meat) with a side of refreshing raita.",
  "Mild chicken & vegetable skewers with a yogurt-mint dip.",
  "Lamb chops with roasted kumara (sweet potato) and peas.",
  "Shami kebab patties in a soft bun with lettuce and a mild sauce.",
  "Simple chicken and vegetable pasta with a light, creamy cheese sauce.",
  "Fish fingers with sweet potato fries and a side of steamed broccoli."
];

const dinnerOptions = [
  "Chicken Biryani (mildly spiced) with a simple cucumber raita.",
  "Shepherd's pie with a kumara topping and mixed vegetables on the side.",
  "Mild lentil and vegetable soup with a piece of warm naan for dipping.",
  "BBQ chicken wings with a corn on the cob and a fresh side salad.",
  "Mild fish curry with rice and steamed green beans.",
  "Lamb meatballs in a light tomato sauce with pasta or rice.",
  "Chicken noodle soup with plenty of vegetables for a comforting meal.",
  "A colourful Fruit Chaat (fruit salad) and a glass of warm milk for a lighter dinner."
];


// A list of adventure ideas for Saturdays to add variety.
const saturdayAdventures = [
  "Family Hike! Explore a local park or trail.",
  "Visit a petting zoo or a local farm.",
  "Go for a family bike ride on a safe path.",
  "Have a picnic at the beach or by a lake.",
  "Adventure to the library for special story time.",
  "Explore a new and exciting playground in town.",
  "Visit a children's museum or science center."
];

// Create 7 unique, themed workout routines for each day of the week, designed for parent-child interaction.
const exerciseRoutinesByDay: Activity[] = [
  // Monday: Dinosaur Day
  { 
    title: "Active Body: Dino Adventure (40 mins)", 
    icon: "fa-solid fa-person-running", 
    color: "orange", 
    items: [
      "Warm-up: Parent-saurus and child do gentle Dino Stretches (5 mins)",
      "T-Rex Tag! Parent chases the little dino (10 mins)",
      "Pterodactyl Wings: Flap arms and 'fly' around the room together (10 mins)",
      "Volcano Hops: Parent makes 'lava' pillows to jump over (10 mins)",
      "Cool-down: Hatch from an egg stretch together (5 mins)"
    ] 
  },
  // Tuesday: Superhero Training
  { 
    title: "Active Body: Superhero Training (40 mins)", 
    icon: "fa-solid fa-person-running", 
    color: "orange", 
    items: [
      "Warm-up: Copy parent's Superhero Power Poses (5 mins)",
      "Spider-Crawl Race! Race your parent across the floor (10 mins)",
      "Side-kick training! Practice partner stretches with your parent (10 mins)",
      "Captain America Shield Throws (toss a cushion back and forth) (10 mins)",
      "Cool-down: Deep breaths together to regain power (5 mins)"
    ] 
  },
  // Wednesday: Jungle Adventure
  { 
    title: "Active Body: Jungle Adventure (40 mins)", 
    icon: "fa-solid fa-person-running", 
    color: "orange", 
    items: [
      "Warm-up: Tall Giraffe Stretches (reach as high as your parent!) (5 mins)",
      "Monkey See, Monkey Do: Copy parent's silly jungle moves (15 mins)",
      "Snake Slither: Slither through an obstacle course parent builds with legs/pillows (15 mins)",
      "Cool-down: Quietly listen for jungle sounds together (5 mins)"
    ] 
  },
  // Thursday: Under the Sea
  { 
    title: "Active Body: Under the Sea (40 mins)", 
    icon: "fa-solid fa-person-running", 
    color: "orange", 
    items: [
      "Warm-up: Seaweed Swirls - follow parent's flowing arms (5 mins)",
      "Fishy Swims: Parent is a 'shark' that you have to swim away from! (15 mins)",
      "Crab Walk races together (10 mins)",
      "Cool-down: Make matching starfish shapes on the floor (10 mins)"
    ] 
  },
  // Friday: Jummah Calm & Focused
  { 
    title: "Active Body: Calm & Focused (40 mins)", 
    icon: "fa-solid fa-person-running", 
    color: "orange", 
    items: [
      "Warm-up: Gentle stretches and deep breathing with parent (10 mins)",
      "Follow the Leader (parent leads with slow, deliberate movements) (15 mins)",
      "Balance Beam walk along a line, holding parent's hand for support (10 mins)",
      "Cool-down: Child's Pose and quiet reflection together (5 mins)"
    ] 
  },
  // Saturday: Adventure Prep
  { 
    title: "Active Body: Adventure Prep (40 mins)", 
    icon: "fa-solid fa-person-running", 
    color: "orange", 
    items: [
      "Warm-up: Marching on the spot together (5 mins)",
      "Jumping Jacks! See who can do more in 30 seconds (10 mins)",
      "Explorer Lunges: Take turns with parent leading the way to find 'treasure' (10 mins)",
      "Build a pillow fort together to 'camp' in (10 mins)",
      "Cool-down: 'Look at the view' stretches, looking far away (5 mins)"
    ] 
  },
  // Sunday: Fun & Games
  { 
    title: "Active Body: Fun & Games (40 mins)", 
    icon: "fa-solid fa-person-running", 
    color: "orange", 
    items: [
      "Warm-up: Wiggle and Shake to a fun nasheed! (5 mins)",
      "Freeze Dance! Parent controls the music (15 mins)",
      "Balloon Taps: Work together with parent to keep the balloon from touching the floor (15 mins)",
      "Cool-down: Slow balloon breathing, pretending to inflate/deflate (5 mins)"
    ] 
  }
];

// This array contains templates for special, unique days.
const uniqueDayPlans: RoutineDay[] = [
  // Template for Jummah
  { 
    day: -1, // Using -1 as a template identifier, not a real day
    theme: "Jummah Mubarak!", 
    activities: [
      { 
        title: "Jummah Sunnahs", 
        icon: "fa-solid fa-mosque", 
        color: "teal", 
        items: [
          "Take a ghusl (shower/bath)", 
          "Cut nails",
          "Wear best, clean clothes",
          "Use attar (perfume)",
          "Go to the Masjid for Jummah prayer",
          "Read or listen to Surah Al-Kahf",
          "Send lots of Salawat on the Prophet (PBUH)"
        ] 
      },
      { title: "Healthy Habits", icon: "fa-solid fa-apple-whole", color: "lime", items: ["Breakfast: French toast with berries and maple syrup, or a fruity smoothie."] },
      { title: "Nourishing Lunch", icon: "fa-solid fa-utensils", color: "amber", items: ["Special Lunch: Chicken Biryani with raita (yogurt dip)."] },
      { title: "Play Power!", icon: "fa-solid fa-hands-helping", color: "violet", items: ["Help set the table for the special meal."] },
      { title: "Evening Wind-Down", icon: "fa-solid fa-moon", color: "rose", items: ["Dinner: Fruit Chaat (fruit salad) and a glass of Lassi.", "Quiet playtime", "Bedtime story", "Bedtime: 8:30 PM"] }
    ]
  },
  // Template for Saturday Adventures
  { 
    day: -1, // Template identifier
    theme: "Adventure Day!", 
    activities: [
      { title: "Explorer's Morning", icon: "fa-solid fa-sun", color: "amber", items: ["Say morning duas"] },
      { title: "Fuel Up!", icon: "fa-solid fa-apple-whole", color: "lime", items: ["Hearty Breakfast: Lamb sausages with hash browns and eggs, or pancakes.", "Pack water bottles and snacks for the adventure"] },
      { title: "Main Adventure", icon: "fa-solid fa-person-hiking", color: "teal", items: ["Family Adventure Time!"] },
      { title: "Nourishing Lunch", icon: "fa-solid fa-utensils", color: "violet", items: ["Enjoy a picnic! Sandwiches, fruit, and veggie sticks.", "Remember to clean up your spot"] },
      { title: "Relaxing Evening", icon: "fa-solid fa-moon", color: "rose", items: ["Dinner: Simple home-cooked meal like BBQ chicken wings.", "Share your favorite part of the day", "Bedtime: 8:30 PM"] }
    ]
  },
];

// Function to create a template for a standard weekday, now with dynamic meals
const createWeekday = (day: number): RoutineDay => ({
    day, 
    theme: `Learning is Fun Day ${day}`, 
    activities: [
      { title: "Morning Barakah", icon: "fa-solid fa-sun", color: "amber", items: ["Say morning duas"] },
      { title: "Healthy Habits", icon: "fa-solid fa-apple-whole", color: "lime", items: [`Breakfast: ${breakfastOptions[(day - 1) % breakfastOptions.length]}`, "Get dressed"] },
      { title: "Brain Boost", icon: "fa-solid fa-brain", color: "sky", items: ["Read Qaidah for 30 minutes", "English Workbook: Practice one page"] },
      { title: "Nourishing Lunch", icon: "fa-solid fa-utensils", color: "amber", items: [`Lunch: ${lunchOptions[(day - 1) % lunchOptions.length]}`] },
      { title: "Play Power!", icon: "fa-solid fa-puzzle-piece", color: "violet", items: ["Creative time: Coloring or Play-doh"] },
      { title: "Evening Wind-Down", icon: "fa-solid fa-moon", color: "rose", items: [`Dinner: ${dinnerOptions[(day - 1) % dinnerOptions.length]}`, "Salah with family", "Bedtime story", "Bedtime: 8:00 PM"] }
    ]
});

// Generate the full 30-day plan
const fullPlan: RoutineDay[] = [];

for (let i = 1; i <= 30; i++) {
  let dayPlan: RoutineDay;
  const dayOfWeek = (i - 1) % 7; // 0=Mon, 1=Tue, ..., 4=Fri, 5=Sat, 6=Sun

  // Check for special templates first
  if (dayOfWeek === 4) { // Friday
     const fridayTemplate = JSON.parse(JSON.stringify(uniqueDayPlans.find(d => d.theme === "Jummah Mubarak!")));
     fridayTemplate.day = i;
     dayPlan = fridayTemplate;
  } else if (dayOfWeek === 5) { // Saturday
     const saturdayTemplate = JSON.parse(JSON.stringify(uniqueDayPlans.find(d => d.theme === "Adventure Day!")));
     const adventureIndex = Math.floor((i - 1) / 7) % saturdayAdventures.length;
     const newAdventure = saturdayAdventures[adventureIndex];
     
     saturdayTemplate.day = i;
     const adventureActivity = saturdayTemplate.activities.find((a: Activity) => a.title === "Main Adventure");
     if (adventureActivity) {
         adventureActivity.items[0] = newAdventure;
     }
     dayPlan = saturdayTemplate;
  }
  else { // Weekdays (and Sunday, which will use the weekday template)
    dayPlan = createWeekday(i);
  }
  
  // Add the unique exercise routine for the current day of the week
  // We add it after "Brain Boost" for a good daily flow on weekdays.
  const brainBoostIndex = dayPlan.activities.findIndex(a => a.title === "Brain Boost");
  if (brainBoostIndex !== -1) {
    dayPlan.activities.splice(brainBoostIndex + 1, 0, exerciseRoutinesByDay[dayOfWeek]);
  } else {
    // If there's no Brain Boost (e.g., on weekends), add it after the morning activities.
    dayPlan.activities.splice(2, 0, exerciseRoutinesByDay[dayOfWeek]);
  }

  fullPlan.push(dayPlan);
}

export { fullPlan as routinePlan };
