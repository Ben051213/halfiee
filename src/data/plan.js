export const plan = [
  {
    id: 0,
    phase: "Phase 0: The Kickstart",
    goal: "Test gear and wake up legs",
    dates: "Nov 20 - Nov 23",
    days: [
      {
        day: "Thursday",
        date: "Nov 20",
        activity: "20 min walk/run",
        type: "Easy",
        completed: false,
        structure: {
          warmup: "5 min brisk walk",
          main: "Run 2 mins, Walk 1 min (Repeat for 20 mins)",
          cooldown: "5 min walk"
        },
        tips: "Just get moving. Don't worry about pace."
      },
      {
        day: "Friday",
        date: "Nov 21",
        activity: "Rest & Stretch",
        type: "Rest",
        completed: false,
        structure: {
          main: "20 mins full body stretching or yoga"
        },
        tips: "Focus on hips and calves."
      },
      {
        day: "Saturday",
        date: "Nov 22",
        activity: "30 min easy jog",
        type: "Easy",
        completed: false,
        structure: {
          warmup: "5 min walk",
          main: "30 mins @ 5:45 - 6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Keep it conversational. If you can't talk, you're going too fast."
      },
      {
        day: "Sunday",
        date: "Nov 23",
        activity: "Rest",
        type: "Rest",
        completed: false,
        structure: { main: "Rest day" },
        tips: "Recover for Week 1."
      },
    ]
  },
  {
    id: 1,
    phase: "Phase 1: Base Re-building",
    goal: "Consistency. Stick to Easy pace (5:45-6:15 /km).",
    dates: "Week 1",
    days: [
      { day: "Monday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Recovery is speed." },
      {
        day: "Tuesday",
        activity: "5 km Easy",
        type: "Easy",
        structure: {
          warmup: "5 min walk",
          main: "5 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "DO NOT GO FASTER. Discipline is key."
      },
      { day: "Wednesday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Let your body adapt." },
      {
        day: "Thursday",
        activity: "5 km Easy",
        type: "Easy",
        structure: {
          warmup: "5 min walk",
          main: "5 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Smooth and controlled."
      },
      {
        day: "Friday",
        activity: "Rest/Cross",
        type: "Cross",
        structure: {
          main: "15 mins Core & Squats"
        },
        tips: "Crucial for injury prevention."
      },
      {
        day: "Saturday",
        activity: "8 km Easy",
        type: "Long",
        structure: {
          warmup: "10 min walk/jog",
          main: "8 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Long run. Enjoy the distance."
      },
      { day: "Sunday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Full recovery day." },
    ]
  },
  {
    id: 2,
    phase: "Phase 1: Base Re-building",
    dates: "Week 2",
    days: [
      { day: "Monday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Listen to your body." },
      {
        day: "Tuesday",
        activity: "5 km Easy",
        type: "Easy",
        structure: {
          warmup: "5 min walk",
          main: "5 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Keep the discipline."
      },
      { day: "Wednesday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Sleep is your best recovery tool." },
      {
        day: "Thursday",
        activity: "6 km Easy",
        type: "Easy",
        structure: {
          warmup: "5 min walk",
          main: "6 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Slightly longer today."
      },
      {
        day: "Friday",
        activity: "Rest/Cross",
        type: "Cross",
        structure: {
          main: "15 mins Core & Squats"
        },
        tips: "Build that stability."
      },
      {
        day: "Saturday",
        activity: "9 km Easy",
        type: "Long",
        structure: {
          warmup: "10 min walk/jog",
          main: "9 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Don't rush the end."
      },
      { day: "Sunday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Prepare for next week." },
    ]
  },
  {
    id: 3,
    phase: "Phase 1: Base Re-building",
    dates: "Week 3",
    days: [
      { day: "Monday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Fresh legs for the week." },
      {
        day: "Tuesday",
        activity: "6 km Easy",
        type: "Easy",
        structure: {
          warmup: "5 min walk",
          main: "6 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Stay relaxed."
      },
      { day: "Wednesday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Mid-week reset." },
      {
        day: "Thursday",
        activity: "6 km Easy",
        type: "Easy",
        structure: {
          warmup: "5 min walk",
          main: "6 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Focus on form."
      },
      {
        day: "Friday",
        activity: "Rest/Cross",
        type: "Cross",
        structure: {
          main: "15 mins Core & Squats"
        },
        tips: "Don't skip this."
      },
      {
        day: "Saturday",
        activity: "10 km Easy",
        type: "Long",
        structure: {
          warmup: "10 min walk/jog",
          main: "10 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Double digits!"
      },
      { day: "Sunday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Well earned rest." },
    ]
  },
  {
    id: 4,
    phase: "Phase 1: Base Re-building",
    dates: "Week 4",
    days: [
      { day: "Monday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Last week of base building." },
      {
        day: "Tuesday",
        activity: "6 km Easy",
        type: "Easy",
        structure: {
          warmup: "5 min walk",
          main: "6 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Easy does it."
      },
      { day: "Wednesday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Recharge." },
      {
        day: "Thursday",
        activity: "5 km Easy",
        type: "Easy",
        structure: {
          warmup: "5 min walk",
          main: "5 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Tapering slightly for the weekend."
      },
      {
        day: "Friday",
        activity: "Rest/Cross",
        type: "Cross",
        structure: {
          main: "15 mins Core & Squats"
        },
        tips: "Keep the core strong."
      },
      {
        day: "Saturday",
        activity: "12 km Easy",
        type: "Long",
        structure: {
          warmup: "10 min walk/jog",
          main: "12 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Longest run yet."
      },
      { day: "Sunday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Phase 1 complete!" },
    ]
  },
  {
    id: 5,
    phase: "Phase 2: Strength & Endurance",
    goal: "Introduce intensity. Start using Level A paces.",
    dates: "Week 5",
    days: [
      { day: "Monday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Get ready for speed work." },
      {
        day: "Tuesday",
        activity: "6 km Fartlek",
        type: "Speed",
        structure: {
          warmup: "1.5 km Easy",
          main: "3 km Fartlek (Fast: 4:15 /km, Slow: Easy)",
          cooldown: "1.5 km Easy"
        },
        tips: "Mix it up. Have fun with the speed."
      },
      { day: "Wednesday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Recover from the speed." },
      {
        day: "Thursday",
        activity: "5 km Easy",
        type: "Easy",
        structure: {
          warmup: "5 min walk",
          main: "5 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Recovery run."
      },
      {
        day: "Friday",
        activity: "Rest",
        type: "Rest",
        structure: {
          main: "15 mins Core & Squats"
        },
        tips: "Consistency."
      },
      {
        day: "Saturday",
        activity: "13 km Easy",
        type: "Long",
        structure: {
          warmup: "10 min walk/jog",
          main: "13 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Build endurance."
      },
      { day: "Sunday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Rest up." },
    ]
  },
  {
    id: 6,
    phase: "Phase 2: Strength & Endurance",
    dates: "Week 6",
    days: [
      { day: "Monday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Tempo week." },
      {
        day: "Tuesday",
        activity: "7 km Tempo",
        type: "Tempo",
        structure: {
          warmup: "2 km Easy",
          main: "3 km @ 4:50 /km (Tempo)",
          cooldown: "2 km Easy"
        },
        tips: "Uncomfortable but controlled."
      },
      { day: "Wednesday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Easy day tomorrow." },
      {
        day: "Thursday",
        activity: "6 km Easy",
        type: "Easy",
        structure: {
          warmup: "5 min walk",
          main: "6 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Flush out the legs."
      },
      {
        day: "Friday",
        activity: "Rest",
        type: "Rest",
        structure: {
          main: "15 mins Core & Squats"
        },
        tips: "Stay strong."
      },
      {
        day: "Saturday",
        activity: "14 km Easy",
        type: "Long",
        structure: {
          warmup: "10 min walk/jog",
          main: "14 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Stay consistent."
      },
      { day: "Sunday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Good work." },
    ]
  },
  {
    id: 7,
    phase: "Phase 2: Strength & Endurance",
    dates: "Week 7",
    days: [
      { day: "Monday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Hill week." },
      {
        day: "Tuesday",
        activity: "7 km Hills",
        type: "Hills",
        structure: {
          warmup: "2 km Easy",
          main: "3 km Hills (Up: Hard, Down: Very Slow Jog)",
          cooldown: "2 km Easy"
        },
        tips: "Drive with your knees."
      },
      { day: "Wednesday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Hills make you stronger." },
      {
        day: "Thursday",
        activity: "6 km Easy",
        type: "Easy",
        structure: {
          warmup: "5 min walk",
          main: "6 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Recovery."
      },
      {
        day: "Friday",
        activity: "Rest",
        type: "Rest",
        structure: {
          main: "15 mins Core & Squats"
        },
        tips: "Core stability."
      },
      {
        day: "Saturday",
        activity: "15 km Easy",
        type: "Long",
        structure: {
          warmup: "10 min walk/jog",
          main: "15 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Getting closer to race distance."
      },
      { day: "Sunday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Rest well." },
    ]
  },
  {
    id: 8,
    phase: "Phase 2: Strength & Endurance",
    dates: "Week 8",
    days: [
      { day: "Monday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Tempo week." },
      {
        day: "Tuesday",
        activity: "8 km Tempo",
        type: "Tempo",
        structure: {
          warmup: "2 km Easy",
          main: "4 km @ 4:50 /km (Tempo)",
          cooldown: "2 km Easy"
        },
        tips: "Hold that pace."
      },
      { day: "Wednesday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Recover." },
      {
        day: "Thursday",
        activity: "5 km Easy",
        type: "Easy",
        structure: {
          warmup: "5 min walk",
          main: "5 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Easy."
      },
      {
        day: "Friday",
        activity: "Rest",
        type: "Rest",
        structure: {
          main: "15 mins Core & Squats"
        },
        tips: "Don't slack."
      },
      {
        day: "Saturday",
        activity: "12 km Cutback",
        type: "Long",
        structure: {
          warmup: "10 min walk/jog",
          main: "12 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Slightly shorter long run to recover."
      },
      { day: "Sunday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "End of Phase 2." },
    ]
  },
  {
    id: 9,
    phase: "Phase 3: Peak & Sharpen",
    goal: "Max volume and race specificity.",
    dates: "Week 9",
    days: [
      { day: "Monday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Interval week." },
      {
        day: "Tuesday",
        activity: "8 km Speed",
        type: "Speed",
        structure: {
          warmup: "2 km Easy",
          main: "4 x 1km @ 4:15 /km (2 min rest)",
          cooldown: "2 km Easy"
        },
        tips: "Hard breathing. Push it."
      },
      { day: "Wednesday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "That was tough. Recover." },
      {
        day: "Thursday",
        activity: "7 km Easy",
        type: "Easy",
        structure: {
          warmup: "5 min walk",
          main: "7 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Keep it slow."
      },
      {
        day: "Friday",
        activity: "Rest",
        type: "Rest",
        structure: {
          main: "15 mins Core & Squats"
        },
        tips: "Last few strength sessions."
      },
      {
        day: "Saturday",
        activity: "16 km Easy",
        type: "Long",
        structure: {
          warmup: "10 min walk/jog",
          main: "16 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Big mileage day."
      },
      { day: "Sunday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Eat and sleep." },
    ]
  },
  {
    id: 10,
    phase: "Phase 3: Peak & Sharpen",
    dates: "Week 10",
    days: [
      { day: "Monday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Peak week." },
      {
        day: "Tuesday",
        activity: "8 km Tempo",
        type: "Tempo",
        structure: {
          warmup: "1.5 km Easy",
          main: "5 km @ 4:50 /km (Race Pace Practice)",
          cooldown: "1.5 km Easy"
        },
        tips: "Race pace practice."
      },
      { day: "Wednesday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Easy days are key." },
      {
        day: "Thursday",
        activity: "7 km Easy",
        type: "Easy",
        structure: {
          warmup: "5 min walk",
          main: "7 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Save energy for Saturday."
      },
      {
        day: "Friday",
        activity: "Rest",
        type: "Rest",
        structure: {
          main: "15 mins Core & Squats"
        },
        tips: "Stay loose."
      },
      {
        day: "Saturday",
        activity: "18 km Peak",
        type: "Long",
        structure: {
          warmup: "Warm up well",
          main: "10k Easy (5:45-6:15) + 8k @ 4:58 /km (Race Pace)",
          cooldown: "Cool down jog"
        },
        tips: "Most important run. Simulate race day."
      },
      { day: "Sunday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "You did it. Now we taper." },
    ]
  },
  {
    id: 11,
    phase: "Phase 3: Peak & Sharpen",
    dates: "Week 11",
    days: [
      { day: "Monday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Taper begins." },
      {
        day: "Tuesday",
        activity: "7 km Speed",
        type: "Speed",
        structure: {
          warmup: "2 km Easy",
          main: "5 x 800m @ 4:15 /km (2 min rest)",
          cooldown: "2 km Easy"
        },
        tips: "Sharpen the legs."
      },
      { day: "Wednesday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Recover." },
      {
        day: "Thursday",
        activity: "5 km Easy",
        type: "Easy",
        structure: {
          warmup: "5 min walk",
          main: "5 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Short and sweet."
      },
      {
        day: "Friday",
        activity: "Rest",
        type: "Rest",
        structure: {
          main: "15 mins Core & Squats"
        },
        tips: "Last strength session."
      },
      {
        day: "Saturday",
        activity: "12 km Taper",
        type: "Long",
        structure: {
          warmup: "10 min walk/jog",
          main: "12 km @ 5:45-6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Don't do more."
      },
      { day: "Sunday", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "One week to go." },
    ]
  },
  {
    id: 12,
    phase: "Phase 4: Race Week",
    goal: "Fresh legs.",
    dates: "Week 12 (Race Week)",
    days: [
      {
        day: "Monday",
        date: "Feb 9",
        activity: "Rest",
        type: "Rest",
        structure: { main: "Stretching / Foam Rolling" },
        tips: "Relax."
      },
      {
        day: "Tuesday",
        date: "Feb 10",
        activity: "5 km Easy",
        type: "Easy",
        structure: {
          warmup: "5 min walk",
          main: "5 km @ 5:45 - 6:15 /km",
          cooldown: "5 min walk"
        },
        tips: "Keep it slow. Shakeout."
      },
      { day: "Wednesday", date: "Feb 11", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Hydrate well." },
      {
        day: "Thursday",
        date: "Feb 12",
        activity: "4 km w/ Strides",
        type: "Speed",
        structure: {
          warmup: "2 km Easy",
          main: "4 x 20 sec accelerations",
          cooldown: "1 km Easy"
        },
        tips: "Wake up the fast twitch."
      },
      { day: "Friday", date: "Feb 13", activity: "Rest", type: "Rest", structure: { main: "Rest" }, tips: "Carb load. Pasta time." },
      {
        day: "Saturday",
        date: "Feb 14",
        activity: "2 km Shakeout",
        type: "Easy",
        structure: {
          main: "2 km @ 6:15 /km (Very slow jog)"
        },
        tips: "Just moving the legs."
      },
      {
        day: "Sunday",
        date: "Feb 15",
        activity: "RACE DAY",
        type: "Race",
        structure: {
          warmup: "Warm up well",
          main: "21.1 km @ 4:58 /km (Avg)",
          cooldown: "Celebrate!"
        },
        tips: "TRUST YOUR TRAINING."
      },
    ]
  }
];
