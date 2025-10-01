import { useState, useRef } from 'react';
import { Camera, Upload, X, Loader, Flame, Beef, Wheat, Droplet, Apple } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface FoodAnalysisResult {
  food_name: string;
  calories: number;
  protein_grams: number;
  carbs_grams: number;
  fats_grams: number;
  fiber_grams: number;
}

export function FoodAnalyzer() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<FoodAnalysisResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setAnalysis(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeFood = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));

      const mockAnalysis: FoodAnalysisResult = {
        food_name: 'Grilled Chicken Breast with Rice',
        calories: 450,
        protein_grams: 45,
        carbs_grams: 52,
        fats_grams: 8,
        fiber_grams: 3,
      };

      const { error } = await supabase
        .from('food_analyses')
        .insert({
          food_name: mockAnalysis.food_name,
          calories: mockAnalysis.calories,
          protein_grams: mockAnalysis.protein_grams,
          carbs_grams: mockAnalysis.carbs_grams,
          fats_grams: mockAnalysis.fats_grams,
          fiber_grams: mockAnalysis.fiber_grams,
          analysis_data: {},
        })
        .select()
        .maybeSingle();

      if (error) {
        console.error('Error saving analysis:', error);
      }

      setAnalysis(mockAnalysis);
    } catch (error) {
      console.error('Analysis error:', error);
      alert('Failed to analyze image. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetAnalyzer = () => {
    setSelectedImage(null);
    setAnalysis(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-green-400/20 w-10 h-10 rounded-lg flex items-center justify-center">
          <Camera className="w-5 h-5 text-green-400" />
        </div>
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-offwhite">Food Image Analyzer</h3>
          <p className="text-gray-400 text-sm mt-1">Upload a photo to get instant nutritional breakdown</p>
        </div>
      </div>

      {!selectedImage ? (
        <div className="relative">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageSelect}
            className="hidden"
            id="food-image-input"
          />
          <label
            htmlFor="food-image-input"
            className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-gray-600 rounded-xl cursor-pointer hover:border-cyan transition-colors bg-gray-900/30 hover:bg-gray-900/50"
          >
            <Upload className="w-12 h-12 text-gray-500 mb-4" />
            <p className="text-gray-400 font-medium mb-2">Click to upload food image</p>
            <p className="text-gray-500 text-sm">PNG, JPG up to 5MB</p>
          </label>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="relative">
            <img
              src={selectedImage}
              alt="Selected food"
              className="w-full h-64 object-cover rounded-xl"
            />
            <button
              onClick={resetAnalyzer}
              className="absolute top-3 right-3 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {!analysis && (
            <button
              onClick={analyzeFood}
              disabled={isAnalyzing}
              className="w-full py-3 bg-cyan hover:bg-cyan/90 text-charcoal font-semibold rounded-lg transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
            >
              {isAnalyzing ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  Analyzing Image...
                </>
              ) : (
                <>
                  <Camera className="w-5 h-5" />
                  Analyze Food
                </>
              )}
            </button>
          )}

          {analysis && (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-cyan/10 to-green-500/10 border border-cyan/30 rounded-xl p-5">
                <h4 className="text-xl font-bold text-offwhite mb-1">{analysis.food_name}</h4>
                <p className="text-gray-400 text-sm">Detected from your image</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Flame className="w-4 h-4 text-orange-400" />
                    <span className="text-gray-400 text-xs">Calories</span>
                  </div>
                  <p className="text-2xl font-bold text-offwhite">{analysis.calories}</p>
                </div>

                <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Beef className="w-4 h-4 text-red-400" />
                    <span className="text-gray-400 text-xs">Protein</span>
                  </div>
                  <p className="text-2xl font-bold text-offwhite">{analysis.protein_grams}g</p>
                </div>

                <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Wheat className="w-4 h-4 text-yellow-400" />
                    <span className="text-gray-400 text-xs">Carbs</span>
                  </div>
                  <p className="text-2xl font-bold text-offwhite">{analysis.carbs_grams}g</p>
                </div>

                <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Droplet className="w-4 h-4 text-blue-400" />
                    <span className="text-gray-400 text-xs">Fats</span>
                  </div>
                  <p className="text-2xl font-bold text-offwhite">{analysis.fats_grams}g</p>
                </div>

                <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Apple className="w-4 h-4 text-green-400" />
                    <span className="text-gray-400 text-xs">Fiber</span>
                  </div>
                  <p className="text-2xl font-bold text-offwhite">{analysis.fiber_grams}g</p>
                </div>
              </div>

              <button
                onClick={resetAnalyzer}
                className="w-full py-3 bg-gray-700 hover:bg-gray-600 text-offwhite font-semibold rounded-lg transition-colors"
              >
                Analyze Another Image
              </button>
            </div>
          )}
        </div>
      )}

      <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
        <p className="text-blue-400 text-sm">
          <strong>Note:</strong> This is a demo version. In production, this would integrate with AI-powered food recognition APIs like Clarifai, Google Vision, or specialized nutrition APIs for accurate analysis.
        </p>
      </div>
    </div>
  );
}
