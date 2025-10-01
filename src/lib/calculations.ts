export interface UserData {
  age: number;
  gender: 'male' | 'female' | 'other';
  weight: number;
  height: number;
  activity_level: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
}

export interface NutritionResults {
  daily_calories: number;
  protein_grams: number;
  carbs_grams: number;
  fats_grams: number;
  fiber_grams: number;
  water_liters: number;
  bmr: number;
  bmi: number;
}

const ACTIVITY_MULTIPLIERS = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

export function calculateNutrition(userData: UserData): NutritionResults {
  const { age, gender, weight, height, activity_level } = userData;

  let bmr: number;
  if (gender === 'male') {
    bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
  } else {
    bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
  }

  const daily_calories = Math.round(bmr * ACTIVITY_MULTIPLIERS[activity_level]);

  const protein_grams = Math.round(weight * 2.0);

  const fats_grams = Math.round((daily_calories * 0.25) / 9);

  const protein_calories = protein_grams * 4;
  const fat_calories = fats_grams * 9;
  const carb_calories = daily_calories - protein_calories - fat_calories;
  const carbs_grams = Math.round(carb_calories / 4);

  const fiber_grams = Math.round(daily_calories / 1000 * 14);

  const water_liters = Math.round((weight * 0.033) * 10) / 10;

  const heightInMeters = height / 100;
  const bmi = Math.round((weight / (heightInMeters * heightInMeters)) * 10) / 10;

  return {
    daily_calories,
    protein_grams,
    carbs_grams,
    fats_grams,
    fiber_grams,
    water_liters,
    bmr: Math.round(bmr),
    bmi,
  };
}

export function getHealthTips(userData: UserData, results: NutritionResults): string[] {
  const tips: string[] = [];
  const { bmi } = results;
  const { activity_level } = userData;

  if (bmi < 18.5) {
    tips.push('Your BMI indicates you are underweight. Focus on nutrient-dense foods and consider increasing calorie intake gradually.');
  } else if (bmi >= 18.5 && bmi < 25) {
    tips.push('Your BMI is in the healthy range. Maintain your current lifestyle with balanced nutrition and regular exercise.');
  } else if (bmi >= 25 && bmi < 30) {
    tips.push('Your BMI indicates you are overweight. Consider a slight calorie deficit combined with regular exercise.');
  } else {
    tips.push('Your BMI indicates obesity. Consult with a healthcare professional for a personalized weight management plan.');
  }

  tips.push('Aim to eat 5-6 smaller meals throughout the day to maintain steady energy levels and metabolism.');

  tips.push('Prioritize whole foods: lean proteins, complex carbohydrates, healthy fats, and plenty of vegetables.');

  if (activity_level === 'sedentary' || activity_level === 'light') {
    tips.push('Consider increasing your physical activity level. Start with 30 minutes of moderate exercise daily.');
  }

  tips.push('Stay hydrated by drinking water consistently throughout the day, especially before and after workouts.');

  tips.push('Get 7-9 hours of quality sleep each night for optimal recovery and metabolic health.');

  return tips;
}

export function getWorkoutSchedule(userData: UserData): Array<{title: string; description: string}> {
  const { activity_level } = userData;

  const schedules = {
    sedentary: [
      {
        title: 'Start with Walking',
        description: 'Begin with 20-30 minutes of brisk walking 3-4 times per week. This builds your cardiovascular base.'
      },
      {
        title: 'Add Bodyweight Exercises',
        description: 'Incorporate push-ups, squats, and planks 2-3 times per week. Start with 2 sets of 10 reps each.'
      },
      {
        title: 'Gradually Increase Intensity',
        description: 'After 2-3 weeks, increase duration to 45 minutes and add light jogging intervals.'
      }
    ],
    light: [
      {
        title: 'Cardio 3-4x Per Week',
        description: 'Engage in 30-45 minutes of moderate cardio like jogging, cycling, or swimming.'
      },
      {
        title: 'Strength Training 2-3x Per Week',
        description: 'Focus on compound movements: squats, deadlifts, bench press, rows. 3 sets of 8-12 reps.'
      },
      {
        title: 'Active Recovery Days',
        description: 'Include yoga, stretching, or light walking on rest days to promote recovery.'
      }
    ],
    moderate: [
      {
        title: 'Balanced Training Split',
        description: 'Alternate between cardio and strength training. 4-5 workouts per week, 45-60 minutes each.'
      },
      {
        title: 'Progressive Overload',
        description: 'Gradually increase weights or intensity every 1-2 weeks to continue making gains.'
      },
      {
        title: 'Include HIIT Sessions',
        description: 'Add 1-2 High-Intensity Interval Training sessions per week for improved conditioning.'
      }
    ],
    active: [
      {
        title: 'Advanced Training Split',
        description: 'Follow a 5-6 day split: Push/Pull/Legs or Upper/Lower. 60-75 minutes per session.'
      },
      {
        title: 'Periodization',
        description: 'Cycle between strength, hypertrophy, and endurance phases every 4-6 weeks.'
      },
      {
        title: 'Sport-Specific Training',
        description: 'Include activities specific to your sport or fitness goals alongside general training.'
      }
    ],
    very_active: [
      {
        title: 'Elite Training Protocol',
        description: 'Train 6-7 days per week with dedicated sessions for strength, power, and conditioning.'
      },
      {
        title: 'Recovery is Critical',
        description: 'Prioritize sleep, nutrition, and active recovery. Consider massage and mobility work.'
      },
      {
        title: 'Performance Tracking',
        description: 'Monitor all metrics: strength, endurance, body composition. Adjust based on data.'
      }
    ]
  };

  return schedules[activity_level];
}

export function getNutrientTimingGuide(): Array<{title: string; time: string; description: string}> {
  return [
    {
      title: 'Morning (6-8 AM)',
      time: 'Breakfast',
      description: 'Start with complex carbs and protein. Focus on 25-30% of daily calories. Include whole grains, eggs, and fruits.'
    },
    {
      title: 'Mid-Morning (10-11 AM)',
      time: 'Snack',
      description: 'Light protein snack with healthy fats. Greek yogurt, nuts, or a protein shake. About 10-15% of daily calories.'
    },
    {
      title: 'Afternoon (12-2 PM)',
      time: 'Lunch',
      description: 'Balanced meal with lean protein, complex carbs, and vegetables. This should be 30-35% of daily calories.'
    },
    {
      title: 'Pre-Workout (2-3 hours before)',
      time: 'Pre-Workout Meal',
      description: 'Moderate carbs with lean protein. Avoid heavy fats. Examples: chicken with rice, oatmeal with protein.'
    },
    {
      title: 'Post-Workout (Within 30-60 min)',
      time: 'Post-Workout',
      description: 'Quick-absorbing protein and simple carbs. Protein shake with banana or chocolate milk are excellent choices.'
    },
    {
      title: 'Evening (6-8 PM)',
      time: 'Dinner',
      description: 'Protein-rich meal with vegetables and moderate carbs. About 25-30% of daily calories.'
    },
    {
      title: 'Before Bed (Optional)',
      time: 'Evening Snack',
      description: 'If needed, have slow-digesting protein like casein or cottage cheese. Keep it light, around 5-10% of calories.'
    }
  ];
}

export function getLifestyleTips(): string[] {
  return [
    'Meal prep on Sundays to ensure you stick to your nutrition plan throughout the week.',
    'Track your food intake using apps or a journal for the first few weeks to build awareness.',
    'Avoid processed foods and sugary drinks. Opt for whole, natural foods whenever possible.',
    'Listen to your body. Adjust calories and macros if you feel constantly tired or overly hungry.',
    'Be consistent. Results come from sustained effort over months, not days.',
    'Manage stress through meditation, deep breathing, or activities you enjoy.',
    'Limit alcohol consumption as it interferes with recovery and adds empty calories.',
    'Consider supplements only after establishing a solid diet foundation. Consult a professional.',
    'Take progress photos and measurements monthly alongside tracking weight.',
    'Join a community or find an accountability partner to stay motivated.'
  ];
}
