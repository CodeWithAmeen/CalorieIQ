import { useState } from 'react';
import { User, Scale, Ruler, Activity } from 'lucide-react';
import { UserData } from '../lib/calculations';

interface UserInputFormProps {
  onSubmit: (data: UserData) => void;
  isLoading: boolean;
}

// Allow temporary empty string values while typing
type FormData = {
  age: number | string;
  gender: string;
  weight: number | string;
  height: number | string;
  activity_level: string;
};

export function UserInputForm({ onSubmit, isLoading }: UserInputFormProps) {
  const [formData, setFormData] = useState<FormData>({
    age: 25,
    gender: 'male',
    weight: 70,
    height: 170,
    activity_level: 'moderate',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof UserData, string>>>({});

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof UserData, string>> = {};

    const age = Number(formData.age);
    const weight = Number(formData.weight);
    const height = Number(formData.height);

    if (isNaN(age) || age < 10 || age > 120) {
      newErrors.age = 'Age must be between 10 and 120';
    }

    if (isNaN(weight) || weight < 20 || weight > 300) {
      newErrors.weight = 'Weight must be between 20 and 300 kg';
    }

    if (isNaN(height) || height < 100 || height > 250) {
      newErrors.height = 'Height must be between 100 and 250 cm';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        age: Number(formData.age),
        gender: formData.gender,
        weight: Number(formData.weight),
        height: Number(formData.height),
        activity_level: formData.activity_level,
      });
    }
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value === '' ? '' : value,
    }));

    if (errors[field as keyof UserData]) {
      setErrors(prev => ({
        ...prev,
        [field as keyof UserData]: undefined,
      }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Age */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-offwhite mb-2">
            <User className="w-4 h-4 text-cyan" />
            Age (years)
          </label>
          <input
            type="number"
            value={formData.age}
            onChange={(e) => handleChange('age', e.target.value)}
            className={`w-full px-4 py-3 bg-gray-800 border ${
              errors.age ? 'border-red-500' : 'border-gray-700'
            } rounded-lg text-offwhite focus:outline-none focus:border-cyan transition-colors`}
            placeholder="25"
          />
          {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age}</p>}
        </div>

        {/* Gender */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-offwhite mb-2">
            <User className="w-4 h-4 text-cyan" />
            Gender
          </label>
          <select
            value={formData.gender}
            onChange={(e) => handleChange('gender', e.target.value)}
            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-offwhite focus:outline-none focus:border-cyan transition-colors"
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Weight */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-offwhite mb-2">
            <Scale className="w-4 h-4 text-cyan" />
            Weight (kg)
          </label>
          <input
            type="number"
            value={formData.weight}
            onChange={(e) => handleChange('weight', e.target.value)}
            step="0.1"
            className={`w-full px-4 py-3 bg-gray-800 border ${
              errors.weight ? 'border-red-500' : 'border-gray-700'
            } rounded-lg text-offwhite focus:outline-none focus:border-cyan transition-colors`}
            placeholder="70"
          />
          {errors.weight && <p className="text-red-500 text-sm mt-1">{errors.weight}</p>}
        </div>

        {/* Height */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-offwhite mb-2">
            <Ruler className="w-4 h-4 text-cyan" />
            Height (cm)
          </label>
          <input
            type="number"
            value={formData.height}
            onChange={(e) => handleChange('height', e.target.value)}
            step="0.1"
            className={`w-full px-4 py-3 bg-gray-800 border ${
              errors.height ? 'border-red-500' : 'border-gray-700'
            } rounded-lg text-offwhite focus:outline-none focus:border-cyan transition-colors`}
            placeholder="170"
          />
          {errors.height && <p className="text-red-500 text-sm mt-1">{errors.height}</p>}
        </div>
      </div>

      {/* Activity */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-offwhite mb-2">
          <Activity className="w-4 h-4 text-cyan" />
          Activity Level
        </label>
        <select
          value={formData.activity_level}
          onChange={(e) => handleChange('activity_level', e.target.value)}
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-offwhite focus:outline-none focus:border-cyan transition-colors"
        >
          <option value="sedentary">Sedentary (little or no exercise)</option>
          <option value="light">Light (exercise 1-3 days/week)</option>
          <option value="moderate">Moderate (exercise 3-5 days/week)</option>
          <option value="active">Active (exercise 6-7 days/week)</option>
          <option value="very_active">Very Active (intense exercise daily)</option>
        </select>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-4 bg-cyan hover:bg-cyan/90 text-charcoal font-semibold rounded-lg transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
      >
        {isLoading ? 'Calculating...' : 'Calculate My Nutrition Plan'}
      </button>
    </form>
  );
}
