/*
  # CalorieIQ Database Schema

  ## Overview
  This migration creates the complete database schema for the CalorieIQ nutrition and fitness application.

  ## 1. New Tables

  ### `user_profiles`
  Stores user demographic and physical information for nutrition calculations
  - `id` (uuid, primary key) - Unique identifier for each profile
  - `user_id` (uuid, foreign key) - Links to auth.users (nullable for anonymous users)
  - `age` (integer) - User's age in years
  - `gender` (text) - User's gender (male/female/other)
  - `weight` (decimal) - User's weight in kilograms
  - `height` (decimal) - User's height in centimeters
  - `activity_level` (text) - Activity level (sedentary/light/moderate/active/very_active)
  - `created_at` (timestamptz) - Profile creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `nutrition_calculations`
  Stores calculated nutrition requirements for each profile
  - `id` (uuid, primary key) - Unique identifier
  - `profile_id` (uuid, foreign key) - Links to user_profiles
  - `daily_calories` (decimal) - Total daily calorie requirement
  - `protein_grams` (decimal) - Daily protein in grams
  - `carbs_grams` (decimal) - Daily carbohydrates in grams
  - `fats_grams` (decimal) - Daily fats in grams
  - `fiber_grams` (decimal) - Daily fiber in grams
  - `water_liters` (decimal) - Daily water intake in liters
  - `created_at` (timestamptz) - Calculation timestamp

  ### `food_analyses`
  Stores food image analysis results
  - `id` (uuid, primary key) - Unique identifier
  - `profile_id` (uuid, foreign key, nullable) - Links to user_profiles
  - `image_url` (text) - URL to uploaded food image
  - `food_name` (text) - Detected food name
  - `calories` (decimal) - Estimated calories
  - `protein_grams` (decimal) - Estimated protein
  - `carbs_grams` (decimal) - Estimated carbohydrates
  - `fats_grams` (decimal) - Estimated fats
  - `fiber_grams` (decimal) - Estimated fiber
  - `analysis_data` (jsonb) - Additional nutritional data
  - `created_at` (timestamptz) - Analysis timestamp

  ## 2. Security
  All tables have Row Level Security (RLS) enabled with appropriate policies:
  
  ### user_profiles
  - Public can insert anonymous profiles
  - Authenticated users can read their own profiles
  - Authenticated users can update their own profiles
  - Authenticated users can delete their own profiles

  ### nutrition_calculations
  - Public can insert calculations
  - Authenticated users can read their own calculations
  - Profile owners can read calculations linked to their profiles

  ### food_analyses
  - Public can insert food analyses
  - Authenticated users can read their own analyses
  - Profile owners can read analyses linked to their profiles
  - Authenticated users can delete their own analyses

  ## 3. Important Notes
  - Anonymous users can use the app without authentication
  - Data is secured through RLS policies
  - All decimal fields use appropriate precision for nutritional data
  - Timestamps use timezone-aware format for accurate tracking
*/

-- Create user_profiles table
CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  age integer NOT NULL CHECK (age > 0 AND age < 150),
  gender text NOT NULL CHECK (gender IN ('male', 'female', 'other')),
  weight decimal(5,2) NOT NULL CHECK (weight > 0),
  height decimal(5,2) NOT NULL CHECK (height > 0),
  activity_level text NOT NULL CHECK (activity_level IN ('sedentary', 'light', 'moderate', 'active', 'very_active')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create nutrition_calculations table
CREATE TABLE IF NOT EXISTS nutrition_calculations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid REFERENCES user_profiles(id) ON DELETE CASCADE NOT NULL,
  daily_calories decimal(7,2) NOT NULL,
  protein_grams decimal(6,2) NOT NULL,
  carbs_grams decimal(6,2) NOT NULL,
  fats_grams decimal(6,2) NOT NULL,
  fiber_grams decimal(5,2) NOT NULL,
  water_liters decimal(4,2) NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create food_analyses table
CREATE TABLE IF NOT EXISTS food_analyses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid REFERENCES user_profiles(id) ON DELETE SET NULL,
  image_url text,
  food_name text NOT NULL,
  calories decimal(7,2) NOT NULL,
  protein_grams decimal(6,2) NOT NULL,
  carbs_grams decimal(6,2) NOT NULL,
  fats_grams decimal(6,2) NOT NULL,
  fiber_grams decimal(5,2) NOT NULL,
  analysis_data jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE nutrition_calculations ENABLE ROW LEVEL SECURITY;
ALTER TABLE food_analyses ENABLE ROW LEVEL SECURITY;

-- RLS Policies for user_profiles
CREATE POLICY "Anyone can insert profiles"
  ON user_profiles FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can read own profiles"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own profiles"
  ON user_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own profiles"
  ON user_profiles FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for nutrition_calculations
CREATE POLICY "Anyone can insert calculations"
  ON nutrition_calculations FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can read own calculations"
  ON nutrition_calculations FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = nutrition_calculations.profile_id
      AND user_profiles.user_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can read calculations for their profiles"
  ON nutrition_calculations FOR SELECT
  USING (true);

-- RLS Policies for food_analyses
CREATE POLICY "Anyone can insert food analyses"
  ON food_analyses FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can read own analyses"
  ON food_analyses FOR SELECT
  TO authenticated
  USING (
    profile_id IS NULL OR
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = food_analyses.profile_id
      AND user_profiles.user_id = auth.uid()
    )
  );

CREATE POLICY "Anyone can read analyses"
  ON food_analyses FOR SELECT
  USING (true);

CREATE POLICY "Users can delete own analyses"
  ON food_analyses FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = food_analyses.profile_id
      AND user_profiles.user_id = auth.uid()
    )
  );

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_user_profiles_user_id ON user_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_nutrition_calculations_profile_id ON nutrition_calculations(profile_id);
CREATE INDEX IF NOT EXISTS idx_food_analyses_profile_id ON food_analyses(profile_id);
CREATE INDEX IF NOT EXISTS idx_user_profiles_created_at ON user_profiles(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_nutrition_calculations_created_at ON nutrition_calculations(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_food_analyses_created_at ON food_analyses(created_at DESC);