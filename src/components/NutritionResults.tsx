import { Flame, Beef, Wheat, Droplet, Apple, Heart } from 'lucide-react';
import { NutritionResults as NutritionData } from '../lib/calculations';

interface NutritionResultsProps {
  results: NutritionData;
}

export function NutritionResults({ results }: NutritionResultsProps) {
  const nutrients = [
    {
      icon: Flame,
      label: 'Daily Calories',
      value: results.daily_calories,
      unit: 'kcal',
      color: 'text-orange-400',
      bgColor: 'bg-orange-400/10',
    },
    {
      icon: Beef,
      label: 'Protein',
      value: results.protein_grams,
      unit: 'g',
      color: 'text-red-400',
      bgColor: 'bg-red-400/10',
    },
    {
      icon: Wheat,
      label: 'Carbohydrates',
      value: results.carbs_grams,
      unit: 'g',
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-400/10',
    },
    {
      icon: Droplet,
      label: 'Fats',
      value: results.fats_grams,
      unit: 'g',
      color: 'text-blue-400',
      bgColor: 'bg-blue-400/10',
    },
    {
      icon: Apple,
      label: 'Fiber',
      value: results.fiber_grams,
      unit: 'g',
      color: 'text-green-400',
      bgColor: 'bg-green-400/10',
    },
    {
      icon: Droplet,
      label: 'Water',
      value: results.water_liters,
      unit: 'L',
      color: 'text-cyan',
      bgColor: 'bg-cyan/10',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center pb-4 border-b border-gray-700">
        <h2 className="text-3xl font-bold text-offwhite mb-2">Your Personalized Nutrition Plan</h2>
        <p className="text-gray-400">Daily nutritional requirements based on your profile</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {nutrients.map((nutrient, index) => (
          <div
            key={index}
            className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 hover:border-cyan transition-all hover:scale-[1.02]"
          >
            <div className={`${nutrient.bgColor} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
              <nutrient.icon className={`w-6 h-6 ${nutrient.color}`} />
            </div>
            <h3 className="text-gray-400 text-sm font-medium mb-1">{nutrient.label}</h3>
            <p className="text-3xl font-bold text-offwhite">
              {nutrient.value}
              <span className="text-lg text-gray-400 ml-1">{nutrient.unit}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-cyan/10 to-blue-500/10 border border-cyan/30 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="bg-cyan/20 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
            <Heart className="w-6 h-6 text-cyan" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-offwhite mb-2">Your Health Metrics</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-400 text-sm">Basal Metabolic Rate</p>
                <p className="text-2xl font-bold text-offwhite">{results.bmr} <span className="text-sm text-gray-400">kcal</span></p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">Body Mass Index</p>
                <p className="text-2xl font-bold text-offwhite">{results.bmi} <span className="text-sm text-gray-400">kg/m²</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
