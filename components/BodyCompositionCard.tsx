'use client';

import { User } from '@/types';
import { calculateCaloriesWithBodyComposition, calculateCalories, getBodyCompositionInsights } from '@/lib/calculations';
import { Activity, Target, TrendingUp, Info, Zap, Award } from 'lucide-react';

interface BodyCompositionCardProps {
  user: User | null;
}

export default function BodyCompositionCard({ user }: BodyCompositionCardProps) {
  if (!user) return null;

  let calculationResult;
  let insights;

  // Debug: Log user data to check what we have
  console.log('BodyCompositionCard - User data:', {
    weight: user.weight,
    body_fat_percentage: user.body_fat_percentage,
    muscle_mass_percentage: user.muscle_mass_percentage,
    activity_level: user.activity_level,
    goal: user.goal
  });

  if (user.body_fat_percentage && user.weight) {
    // Use body composition calculation if body fat is available
    calculationResult = calculateCaloriesWithBodyComposition(
      user.weight,
      user.body_fat_percentage,
      user.activity_level,
      user.goal,
      user.muscle_mass_percentage
    );
    
    console.log('BodyCompositionCard - Calculation result:', calculationResult);
    
    insights = getBodyCompositionInsights(
      user.weight,
      user.body_fat_percentage,
      (calculationResult as any).leanMass || 0
    );
    
    console.log('BodyCompositionCard - Insights:', insights);
  } else {
    // Fallback to basic calculation
    calculationResult = calculateCalories(user);
    console.log('BodyCompositionCard - Using standard calculation:', calculationResult);
  }

  const isBodyCompositionMethod = calculationResult.method === 'katch-mcardle';
  
  console.log('BodyCompositionCard - Is body composition method:', isBodyCompositionMethod);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 flex items-center">
          <Activity className="w-5 h-5 mr-2 text-blue-600" />
          Metabolic Analysis
        </h2>
        <div className="flex items-center space-x-2">
          <div className={`px-2 py-1 rounded-full text-xs font-medium ${
            isBodyCompositionMethod 
              ? 'bg-green-100 text-green-700' 
              : 'bg-blue-100 text-blue-700'
          }`}>
            {isBodyCompositionMethod ? 'Body Composition' : 'Standard Formula'}
          </div>
        </div>
      </div>

      <div className="space-y-3 sm:space-y-4">
        {/* Lean Mass (only for body composition method) */}
        {isBodyCompositionMethod && 'leanMass' in calculationResult && (
          <div className="p-3 sm:p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center">
                <Award className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mr-2" />
                <span className="text-xs sm:text-sm font-medium text-green-700">Lean Body Mass</span>
              </div>
              <div className="text-lg sm:text-xl font-bold text-green-800">
                {calculationResult.leanMass} kg
              </div>
            </div>
            <div className="text-xs text-green-600">
              {((calculationResult.leanMass / user.weight) * 100).toFixed(1)}% of total weight
            </div>
          </div>
        )}

        {/* BMR */}
        <div className="p-3 sm:p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mr-2" />
              <span className="text-xs sm:text-sm font-medium text-blue-700">Basal Metabolic Rate</span>
            </div>
            <div className="text-lg sm:text-xl font-bold text-blue-800">
              {calculationResult.bmr}
            </div>
          </div>
          <div className="text-xs text-blue-600">
            Calories burned at complete rest
          </div>
        </div>

        {/* TDEE */}
        <div className="p-3 sm:p-4 bg-purple-50 rounded-lg border border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 mr-2" />
              <span className="text-xs sm:text-sm font-medium text-purple-700">Total Daily Energy Expenditure</span>
            </div>
            <div className="text-lg sm:text-xl font-bold text-purple-800">
              {calculationResult.tdee}
            </div>
          </div>
          <div className="text-xs text-purple-600">
            Including activity level: {user.activity_level.replace('_', ' ')}
          </div>
        </div>

        {/* Target Calories */}
        <div className="p-3 sm:p-4 bg-orange-50 rounded-lg border border-orange-200">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <Target className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600 mr-2" />
              <span className="text-xs sm:text-sm font-medium text-orange-700">Daily Calorie Target</span>
            </div>
            <div className="text-lg sm:text-xl font-bold text-orange-800">
              {calculationResult.targetCalories}
            </div>
          </div>
          <div className="text-xs text-orange-600">
            Goal: {user.goal} 
            {user.goal === 'lose' && ` (${calculationResult.tdee - calculationResult.targetCalories} deficit)`}
            {user.goal === 'gain' && ` (${calculationResult.targetCalories - calculationResult.tdee} surplus)`}
          </div>
        </div>

        {/* Body Composition Insights */}
        {insights && (
          <div className="p-3 sm:p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center mb-3 sm:mb-4">
              <Info className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 mr-2" />
              <span className="text-sm sm:text-base font-medium text-gray-700">Body Composition Analysis</span>
            </div>
            
            <div className="mb-3 sm:mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs sm:text-sm font-medium text-gray-700">Category</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  insights.category === 'Athletic' ? 'bg-green-100 text-green-700' :
                  insights.category === 'Fitness' ? 'bg-blue-100 text-blue-700' :
                  insights.category === 'Average' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {insights.category}
                </span>
              </div>
              <p className="text-xs text-gray-600 sm:text-sm">{insights.description}</p>
            </div>

            {insights.recommendations.length > 0 && (
              <div>
                <h4 className="text-xs sm:text-sm font-medium text-gray-700 mb-2">Recommendations</h4>
                <ul className="space-y-1">
                  {insights.recommendations.map((rec, index) => (
                    <li key={index} className="text-xs text-gray-600 sm:text-sm flex items-start">
                      <span className="text-blue-500 mr-2">•</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Method Info */}
        <div className="text-xs text-gray-500 flex items-center">
          <Info className="w-3 h-3 mr-1" />
          {isBodyCompositionMethod 
            ? 'Using Katch-McArdle formula based on lean body mass (most accurate)'
            : 'Using Mifflin-St Jeor formula (add body fat for higher accuracy)'
          }
        </div>
      </div>
    </div>
  );
}
