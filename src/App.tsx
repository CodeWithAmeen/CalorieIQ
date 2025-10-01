import { useState } from 'react';
import { Activity, TrendingUp } from 'lucide-react';
import { UserInputForm } from './components/UserInputForm';
import { NutritionResults } from './components/NutritionResults';
import { HealthTips } from './components/HealthTips';
import { WorkoutGuide } from './components/WorkoutGuide';
import { NutrientTiming } from './components/NutrientTiming';
import { LifestyleTips } from './components/LifestyleTips';
import { FoodAnalyzer } from './components/FoodAnalyzer';
import { supabase } from './lib/supabase';
import {
  UserData,
  NutritionResults as NutritionData,
  calculateNutrition,
  getHealthTips,
  getWorkoutSchedule,
  getNutrientTimingGuide,
  getLifestyleTips,
} from './lib/calculations';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [nutritionResults, setNutritionResults] = useState<NutritionData | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [activeTab, setActiveTab] = useState<'calculator' | 'analyzer'>('calculator');

  const handleFormSubmit = async (data: UserData) => {
    setIsLoading(true);

    try {
      const results = calculateNutrition(data);

      const { data: profileData, error: profileError } = await supabase
        .from('user_profiles')
        .insert({
          age: data.age,
          gender: data.gender,
          weight: data.weight,
          height: data.height,
          activity_level: data.activity_level,
        })
        .select()
        .maybeSingle();

      if (profileError) {
        console.error('Error saving profile:', profileError);
      }

      if (profileData) {
        const { error: calcError } = await supabase
          .from('nutrition_calculations')
          .insert({
            profile_id: profileData.id,
            daily_calories: results.daily_calories,
            protein_grams: results.protein_grams,
            carbs_grams: results.carbs_grams,
            fats_grams: results.fats_grams,
            fiber_grams: results.fiber_grams,
            water_liters: results.water_liters,
          });

        if (calcError) {
          console.error('Error saving calculation:', calcError);
        }
      }

      setNutritionResults(results);
      setUserData(data);

      setTimeout(() => {
        const resultsElement = document.getElementById('results-section');
        if (resultsElement) {
          resultsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } catch (error) {
      console.error('Calculation error:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetCalculator = () => {
    setNutritionResults(null);
    setUserData(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-charcoal">
      <header className="bg-gradient-to-r from-charcoal to-gray-900 border-b border-gray-800 sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-cyan/20 p-2 rounded-xl">
                <Activity className="w-8 h-8 text-cyan" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-offwhite">CalorieIQ</h1>
                <p className="text-gray-400 text-sm">Your Personal Nutrition & Fitness Companion</p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-2 bg-gray-800 p-1 rounded-lg">
              <TrendingUp className="w-5 h-5 text-cyan" />
              <span className="text-offwhite text-sm font-medium">Professional Edition</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex gap-4 border-b border-gray-700">
            <button
              onClick={() => setActiveTab('calculator')}
              className={`px-6 py-3 font-semibold transition-colors relative ${
                activeTab === 'calculator'
                  ? 'text-cyan'
                  : 'text-gray-400 hover:text-offwhite'
              }`}
            >
              Nutrition Calculator
              {activeTab === 'calculator' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan"></div>
              )}
            </button>
            <button
              onClick={() => setActiveTab('analyzer')}
              className={`px-6 py-3 font-semibold transition-colors relative ${
                activeTab === 'analyzer'
                  ? 'text-cyan'
                  : 'text-gray-400 hover:text-offwhite'
              }`}
            >
              Food Analyzer
              {activeTab === 'analyzer' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan"></div>
              )}
            </button>
          </div>
        </div>

        {activeTab === 'calculator' ? (
          <>
            <section className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-2xl p-6 md:p-8 mb-8 shadow-xl">
              <div className="mb-6">
                <h2 className="text-2xl md:text-3xl font-bold text-offwhite mb-2">
                  Calculate Your Daily Nutrition
                </h2>
                <p className="text-gray-400">
                  Enter your details below to receive a personalized nutrition plan tailored to your goals
                </p>
              </div>

              <UserInputForm onSubmit={handleFormSubmit} isLoading={isLoading} />
            </section>

            {nutritionResults && userData && (
              <div id="results-section" className="space-y-8 animate-fade-in">
                <section>
                  <NutritionResults results={nutritionResults} />
                </section>

                <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <HealthTips tips={getHealthTips(userData, nutritionResults)} />
                  <WorkoutGuide schedule={getWorkoutSchedule(userData)} />
                </section>

                <section>
                  <NutrientTiming guide={getNutrientTimingGuide()} />
                </section>

                <section>
                  <LifestyleTips tips={getLifestyleTips()} />
                </section>

                <section className="flex justify-center">
                  <button
                    onClick={resetCalculator}
                    className="px-8 py-4 bg-gradient-to-r from-cyan to-blue-500 hover:from-cyan/90 hover:to-blue-500/90 text-charcoal font-semibold rounded-lg transition-all transform hover:scale-105 shadow-lg"
                  >
                    Calculate New Plan
                  </button>
                </section>
              </div>
            )}
          </>
        ) : (
          <section>
            <FoodAnalyzer />
          </section>
        )}
      </main>

      <footer className="bg-gray-900 border-t border-gray-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-gray-400 text-sm">
              CalorieIQ - Professional Nutrition & Fitness Platform
            </p>
            <p className="text-gray-500 text-xs mt-2">
              Always seek professional guidance before starting any diet or exercise plan. – Muhammad Ameen
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
