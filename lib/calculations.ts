import { User } from '@/types';

/**
 * Calculate Lean Body Mass from weight and body fat percentage
 * Lean Mass = Weight × (1 - BodyFat% / 100)
 */
export function calculateLeanBodyMass(weight: number, bodyFatPercentage: number): number {
  if (!weight || !bodyFatPercentage || bodyFatPercentage < 0 || bodyFatPercentage > 100) {
    return 0;
  }
  
  const leanMass = weight * (1 - bodyFatPercentage / 100);
  return Math.round(leanMass * 10) / 10; // Round to 1 decimal place
}

/**
 * Calculate BMR using Katch-McArdle Formula (most accurate for body composition)
 * BMR = 370 + (21.6 × lean mass in kg)
 * This formula is based on lean body mass and is more accurate than formulas based on total weight
 */
export function calculateBMRWithBodyComposition(
  weight: number, 
  bodyFatPercentage: number,
  muscleMassPercentage?: number
): number {
  const leanMass = calculateLeanBodyMass(weight, bodyFatPercentage);
  
  if (leanMass === 0) {
    return 0;
  }
  
  // Katch-McArdle Formula
  const bmr = 370 + (21.6 * leanMass);
  
  // If muscle mass percentage is provided, we can add a small adjustment
  // Higher muscle mass slightly increases metabolic rate
  if (muscleMassPercentage && muscleMassPercentage > 0) {
    // Add 1-2% BMR bonus for every 5% above average muscle mass
    const averageMuscleMass = weight > 70 ? 40 : 35; // Rough average
    const muscleBonus = Math.max(0, muscleMassPercentage - averageMuscleMass) / 5 * 0.015;
    return Math.round(bmr * (1 + muscleBonus));
  }
  
  return Math.round(bmr);
}

/**
 * Calculate BMR using Mifflin-St Jeor Equation (fallback when body fat not available)
 * BMR = 10W + 6.25H - 5A + s
 * W = weight (kg), H = height (cm), A = age, s = +5 (male) / -161 (female)
 */
export function calculateBMR(user: Pick<User, 'gender' | 'age' | 'weight' | 'height'>): number {
  if (!user.gender || !user.age || !user.weight || !user.height) {
    return 0;
  }

  const { gender, age, weight, height } = user;
  
  // Mifflin-St Jeor Formula
  const s = gender === 'male' ? 5 : -161;
  const bmr = 10 * weight + 6.25 * height - 5 * age + s;
  
  return Math.round(bmr);
}

/**
 * Activity multipliers for accurate TDEE calculation
 * These are realistic multipliers based on scientific research
 */
export function getActivityMultiplier(activityLevel: User['activity_level']): number {
  const activityMap: Record<string, number> = {
    sedentary: 1.2,      // Little or no exercise, desk job
    light: 1.375,        // Light exercise/sports 1-3 days/week
    moderate: 1.55,      // Moderate exercise/sports 3-5 days/week
    active: 1.725,       // Hard exercise/sports 6-7 days a week
    very_active: 1.9     // Very hard exercise/sports & physical job
  };

  return activityMap[activityLevel || 'sedentary'] || 1.2;
}

/**
 * Calculate Total Daily Energy Expenditure (TDEE)
 * TDEE = BMR × Activity Level
 */
export function calculateTDEE(bmr: number, activityLevel: User['activity_level']): number {
  const multiplier = getActivityMultiplier(activityLevel);
  const tdee = bmr * multiplier;
  
  return Math.round(tdee);
}

/**
 * Calculate daily calorie target based on user goal
 * 
 * Goals:
 * - lose: TDEE - 400 (moderate deficit for sustainable weight loss)
 * - gain: TDEE + 400 (moderate surplus for muscle gain)
 * - maintain: TDEE (maintain current weight)
 */
export function calculateDailyCalorieTarget(tdee: number, goal: User['goal']): number {
  let targetCalories = tdee;

  switch (goal) {
    case 'lose':
      targetCalories = tdee - 400; // 400 calorie deficit (~0.8lb per week)
      break;
    case 'gain':
      targetCalories = tdee + 400; // 400 calorie surplus (~0.5lb muscle per week)
      break;
    case 'maintain':
    default:
      targetCalories = tdee; // Maintain current weight
      break;
  }

  // Ensure minimum safe calories
  const minimumCalories = 1200; // Minimum safe daily intake
  return Math.max(targetCalories, minimumCalories);
}

/**
 * Complete calorie calculation with body composition (most accurate method)
 * Returns lean mass, BMR, TDEE, and target calories
 */
export function calculateCaloriesWithBodyComposition(
  weight: number,
  bodyFatPercentage: number,
  activityLevel: User['activity_level'],
  goal: User['goal'],
  muscleMassPercentage?: number
): {
  leanMass: number;
  bmr: number;
  tdee: number;
  targetCalories: number;
  method: 'katch-mcardle';
} {
  const leanMass = calculateLeanBodyMass(weight, bodyFatPercentage);
  const bmr = calculateBMRWithBodyComposition(weight, bodyFatPercentage, muscleMassPercentage);
  const tdee = calculateTDEE(bmr, activityLevel);
  const targetCalories = calculateDailyCalorieTarget(tdee, goal);

  return {
    leanMass: Math.round(leanMass * 10) / 10,
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    targetCalories: Math.round(targetCalories),
    method: 'katch-mcardle'
  };
}

/**
 * Complete calorie calculation (fallback method when body fat not available)
 * Returns BMR, TDEE, and target calories
 */
export function calculateCalories(user: Pick<User, 'gender' | 'age' | 'weight' | 'height' | 'activity_level' | 'goal'>): {
  bmr: number;
  tdee: number;
  targetCalories: number;
  method: 'mifflin-st-jeor';
} {
  const bmr = calculateBMR(user);
  const tdee = calculateTDEE(bmr, user.activity_level);
  const targetCalories = calculateDailyCalorieTarget(tdee, user.goal);

  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    targetCalories: Math.round(targetCalories),
    method: 'mifflin-st-jeor'
  };
}

/**
 * Get body composition insights and recommendations
 */
export function getBodyCompositionInsights(
  weight: number,
  bodyFatPercentage: number,
  leanMass: number
): {
  category: string;
  description: string;
  recommendations: string[];
} {
  let category = '';
  let description = '';
  const recommendations: string[] = [];

  // Determine body fat category
  if (bodyFatPercentage < 6) {
    category = 'Essential Fat';
    description = 'Very low body fat - essential for basic functioning';
    recommendations.push('This level is typically for elite athletes');
    recommendations.push('Consult a healthcare professional for guidance');
  } else if (bodyFatPercentage < 14) {
    category = 'Athletic';
    description = 'Excellent body composition - typical of athletes';
    recommendations.push('Maintain current nutrition and training');
    recommendations.push('Focus on performance goals');
  } else if (bodyFatPercentage < 18) {
    category = 'Fitness';
    description = 'Good body composition - healthy and fit';
    recommendations.push('Continue balanced exercise routine');
    recommendations.push('Maintain healthy diet');
  } else if (bodyFatPercentage < 25) {
    category = 'Average';
    description = 'Average body composition - room for improvement';
    recommendations.push('Consider increasing physical activity');
    recommendations.push('Focus on balanced nutrition');
  } else {
    category = 'Above Average';
    description = 'Higher body fat - focus on health improvements';
    recommendations.push('Start with moderate exercise program');
    recommendations.push('Focus on nutrition education');
    recommendations.push('Consider professional guidance');
  }

  // Add lean mass insights
  const leanMassPercentage = (leanMass / weight) * 100;
  if (leanMassPercentage > 85) {
    recommendations.push('Excellent muscle mass - focus on maintenance');
  } else if (leanMassPercentage < 75) {
    recommendations.push('Consider resistance training to build muscle');
  }

  return { category, description, recommendations };
}
