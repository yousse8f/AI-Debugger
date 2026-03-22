import { Exercise } from '@/lib/exercises-data';

/**
 * Calculate calories burned based on sets and reps
 * Formula: Calories = MET × Weight (kg) × Duration (hours)
 */
export function calculateCaloriesFromSetsReps(
  exercise: Exercise,
  sets: number,
  reps: number | undefined,
  weightKg: number
): number {
  let totalHours: number;
  
  if (reps && reps > 0) {
    // If reps are provided: total_seconds = sets × reps × 3
    const totalSeconds = sets * reps * 3;
    totalHours = totalSeconds / 3600; // Convert to hours
  } else {
    // If reps are NOT provided: assume 1 set = 45 seconds (0.75 minutes)
    const totalMinutes = sets * 0.75;
    totalHours = totalMinutes / 60; // Convert to hours
  }
  
  return Math.round(exercise.met * weightKg * totalHours);
}

/**
 * Calculate calories burned for custom exercise based on sets and reps
 */
export function calculateCustomExerciseCaloriesFromSetsReps(
  met: number,
  sets: number,
  reps: number | undefined,
  weightKg: number
): number {
  let totalHours: number;
  
  if (reps && reps > 0) {
    // If reps are provided: total_seconds = sets × reps × 3
    const totalSeconds = sets * reps * 3;
    totalHours = totalSeconds / 3600; // Convert to hours
  } else {
    // If reps are NOT provided: assume 1 set = 45 seconds (0.75 minutes)
    const totalMinutes = sets * 0.75;
    totalHours = totalMinutes / 60; // Convert to hours
  }
  
  return Math.round(met * weightKg * totalHours);
}

/**
 * Calculate calories burned based on duration (legacy function for backward compatibility)
 */
export function calculateCaloriesBurned(
  exercise: Exercise,
  durationMinutes: number,
  weightKg: number
): number {
  const durationHours = durationMinutes / 60;
  return Math.round(exercise.met * weightKg * durationHours);
}

/**
 * Calculate calories burned for custom exercise based on duration
 */
export function calculateCustomExerciseCalories(
  met: number,
  durationMinutes: number,
  weightKg: number
): number {
  const durationHours = durationMinutes / 60;
  return Math.round(met * weightKg * durationHours);
}

/**
 * Get default MET value for custom exercises
 */
export function getDefaultMETValue(exerciseType: string): number {
  const metValues: Record<string, number> = {
    'custom': 4.0,
    'cardio': 8.0,
    'strength': 5.5,
    'flexibility': 2.5,
    'bodyweight': 6.0
  };
  
  return metValues[exerciseType] || 4.0;
}

/**
 * Estimate workout intensity based on calories and total work
 */
export function getWorkoutIntensity(
  calories: number,
  sets: number,
  reps?: number
): {
  level: 'very-low' | 'low' | 'moderate' | 'high' | 'very-high';
  description: string;
  caloriesPerMinute: number;
} {
  let totalMinutes: number;
  
  if (reps && reps > 0) {
    const totalSeconds = sets * reps * 3;
    totalMinutes = totalSeconds / 60;
  } else {
    totalMinutes = sets * 0.75;
  }
  
  const caloriesPerMinute = calories / totalMinutes;
  
  if (caloriesPerMinute >= 12) {
    return {
      level: 'very-high',
      description: 'Very High Intensity',
      caloriesPerMinute
    };
  } else if (caloriesPerMinute >= 9) {
    return {
      level: 'high',
      description: 'High Intensity',
      caloriesPerMinute
    };
  } else if (caloriesPerMinute >= 6) {
    return {
      level: 'moderate',
      description: 'Moderate Intensity',
      caloriesPerMinute
    };
  } else if (caloriesPerMinute >= 3) {
    return {
      level: 'low',
      description: 'Low Intensity',
      caloriesPerMinute
    };
  } else {
    return {
      level: 'very-low',
      description: 'Very Low Intensity',
      caloriesPerMinute
    };
  }
}

/**
 * Convert weight from lbs to kg
 */
export function lbsToKg(lbs: number): number {
  return Math.round(lbs * 0.453592 * 10) / 10;
}

/**
 * Convert weight from kg to lbs
 */
export function kgToLbs(kg: number): number {
  return Math.round(kg * 2.20462 * 10) / 10;
}

/**
 * Get estimated duration in minutes based on sets and reps
 */
export function getEstimatedDuration(sets: number, reps?: number): number {
  if (reps && reps > 0) {
    const totalSeconds = sets * reps * 3;
    return Math.round(totalSeconds / 60 * 10) / 10;
  } else {
    return Math.round(sets * 0.75 * 10) / 10;
  }
}
