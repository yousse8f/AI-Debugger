export interface Exercise {
  id: string;
  name: string;
  category: 'strength' | 'cardio' | 'bodyweight' | 'flexibility';
  metValue?: number; // Metabolic equivalent for calorie calculation
  icon?: string;
}

export const EXERCISES: Exercise[] = [
  // Strength Exercises
  {
    id: 'bench-press',
    name: 'Bench Press',
    category: 'strength',
    metValue: 6.0,
    icon: '🏋️'
  },
  {
    id: 'squats',
    name: 'Squats',
    category: 'strength',
    metValue: 5.0,
    icon: '🦵'
  },
  {
    id: 'deadlifts',
    name: 'Deadlifts',
    category: 'strength',
    metValue: 6.0,
    icon: '💪'
  },
  {
    id: 'overhead-press',
    name: 'Overhead Press',
    category: 'strength',
    metValue: 4.0,
    icon: '🏋️'
  },
  {
    id: 'bicep-curls',
    name: 'Bicep Curls',
    category: 'strength',
    metValue: 3.0,
    icon: '💪'
  },
  {
    id: 'tricep-dips',
    name: 'Tricep Dips',
    category: 'strength',
    metValue: 5.0,
    icon: '💪'
  },
  {
    id: 'pull-ups',
    name: 'Pull-ups',
    category: 'bodyweight',
    metValue: 8.0,
    icon: '🎯'
  },
  {
    id: 'push-ups',
    name: 'Push-ups',
    category: 'bodyweight',
    metValue: 6.0,
    icon: '💪'
  },
  {
    id: 'lunges',
    name: 'Lunges',
    category: 'bodyweight',
    metValue: 5.0,
    icon: '🦵'
  },
  {
    id: 'plank',
    name: 'Plank',
    category: 'bodyweight',
    metValue: 4.0,
    icon: '🧘'
  },
  // Cardio Exercises
  {
    id: 'running',
    name: 'Running',
    category: 'cardio',
    metValue: 11.0,
    icon: '🏃'
  },
  {
    id: 'walking',
    name: 'Walking',
    category: 'cardio',
    metValue: 3.5,
    icon: '🚶'
  },
  {
    id: 'cycling',
    name: 'Cycling',
    category: 'cardio',
    metValue: 8.0,
    icon: '🚴'
  },
  {
    id: 'jump-rope',
    name: 'Jump Rope',
    category: 'cardio',
    metValue: 11.0,
    icon: '🪢'
  },
  {
    id: 'swimming',
    name: 'Swimming',
    category: 'cardio',
    metValue: 10.0,
    icon: '🏊'
  },
  {
    id: 'rowing',
    name: 'Rowing',
    category: 'cardio',
    metValue: 7.0,
    icon: '🚣'
  },
  {
    id: 'hiit',
    name: 'HIIT Workout',
    category: 'cardio',
    metValue: 12.0,
    icon: '🔥'
  },
  // Flexibility
  {
    id: 'yoga',
    name: 'Yoga',
    category: 'flexibility',
    metValue: 3.0,
    icon: '🧘'
  },
  {
    id: 'stretching',
    name: 'Stretching',
    category: 'flexibility',
    metValue: 2.5,
    icon: '🤸'
  }
];

export const EXERCISE_CATEGORIES = [
  { id: 'strength', name: 'Strength', icon: '🏋️', color: 'bg-red-500' },
  { id: 'cardio', name: 'Cardio', icon: '🏃', color: 'bg-blue-500' },
  { id: 'bodyweight', name: 'Bodyweight', icon: '💪', color: 'bg-green-500' },
  { id: 'flexibility', name: 'Flexibility', icon: '🧘', color: 'bg-purple-500' }
];

export const POPULAR_EXERCISES = [
  'running',
  'push-ups',
  'squats',
  'bench-press',
  'walking',
  'cycling',
  'pull-ups',
  'deadlifts'
];

// Calculate calories burned using MET formula
export function calculateCaloriesBurned(
  exercise: Exercise,
  durationMinutes: number,
  userWeight?: number // in kg
): number {
  if (!exercise.metValue || !userWeight) return 0;
  
  // MET formula: Calories = MET × Weight (kg) × Time (hours)
  const durationHours = durationMinutes / 60;
  return Math.round(exercise.metValue * userWeight * durationHours);
}

export function getExerciseById(id: string): Exercise | undefined {
  return EXERCISES.find(ex => ex.id === id);
}

export function getExercisesByCategory(category: string): Exercise[] {
  return EXERCISES.filter(ex => ex.category === category);
}
