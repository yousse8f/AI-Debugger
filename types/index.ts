export interface User {
  id: string;
  email: string;
  name?: string;
  gender: 'male' | 'female';
  age: number;
  weight: number; // kg
  height: number; // cm
  activity_level: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  goal: 'lose' | 'maintain' | 'gain';
  body_fat_percentage?: number; // Optional body fat percentage
  muscle_mass_percentage?: number; // Optional muscle mass percentage
  created_at: string;
}

export interface Meal {
  id: string;
  user_id: string;
  name: string;
  calories: number;
  protein?: number;
  date: string;
  created_at: string;
}

export interface Workout {
  id: string;
  user_id: string;
  type: string;
  category?: string;
  duration: number;
  calories_burned: number;
  date: string;
  created_at: string;
  sets?: number;
  reps?: number;
  met?: number;
  custom_calories?: boolean;
}

export interface DailyStats {
  consumed: number;
  burned: number;
  net: number;
  tdee: number;
  remaining: number;
}
